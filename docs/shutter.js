
(() => {
  "use strict";
  const copy = shutterCopy[document.documentElement.lang];
  const root = document.querySelector("#shutter-lesson");
  const tasks = [
    { speeds:[1000,30], velocity:1320, answer:0 },
    { speeds:[250,15], velocity:920, answer:1 }
  ];
  const sourceLinks = [
    ["https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-shutter-speed", copy.nikon],
    ["https://www.fujifilm-x.com/en-gb/learning-centre/blurring-motion-with-long-shutter-speeds/", copy.fuji]
  ];

  const time = denominator => "1/" + denominator + " " + copy.seconds;
  const field = (name, legend, options) => '<fieldset><legend>' + legend + '</legend>' + options.map((text,index) =>
    '<label class="option"><input type="radio" name="' + name + '" value="' + index + '">' + text + '</label>'
  ).join("") + '</fieldset>';

  function comparison(task, index) {
    return '<section class="comparison" id="comparison-' + index + '" hidden aria-labelledby="comparison-title-' + index + '">' +
      '<h3 id="comparison-title-' + index + '">' + copy.comparison + '</h3><p class="simulation-note">' + copy.stable + '</p>' +
      '<div class="captures">' + task.speeds.map((value,i) =>
        '<figure><canvas width="800" height="380" aria-hidden="true"></canvas><figcaption><strong>' + time(value) +
        '</strong><span>' + copy.captions[i] + '</span></figcaption></figure>'
      ).join("") + '</div></section>';
  }

  root.innerHTML = '<ol class="shutter-steps">' + copy.steps.map((name,i)=>'<li data-progress="' + i + '">' + name + '</li>').join("") +
    '</ol>' + tasks.map((task,index) =>
      '<section class="screen" data-page="' + index + '" hidden aria-labelledby="heading-' + index + '">' +
      '<header class="screen-header"><p class="progress">' + copy.step[index] + '</p><h2 id="heading-' + index + '" tabindex="-1">' +
      copy.steps[index] + '</h2></header><div class="shutter-task"><div><p>' + copy.scenario[index] + '</p><p class="question">' +
      copy.question[index] + '</p></div><form novalidate data-task="' + index + '">' +
      field("speed",copy.speed,task.speeds.map(time)) + (index ? field("reason",copy.reason,copy.reasons) : "") +
      '<button class="primary" type="submit">' + (index ? copy.checkIndependent : copy.check) + '</button></form></div>' +
      '<p class="feedback" data-feedback role="status" aria-atomic="true"></p>' + comparison(task,index) +
      '<nav class="screen-nav">' + (index ? '<button type="button" data-go="0">' + copy.previous + '</button>' : '<span></span>') +
      '<button class="primary" type="button" data-next hidden data-go="' + (index+1) + '">' + copy.steps[index+1] + '</button></nav></section>'
    ).join("") + '<section class="screen" data-page="2" hidden aria-labelledby="heading-2">' +
    '<header class="screen-header"><p class="progress">' + copy.step[2] + '</p><h2 id="heading-2" tabindex="-1">' + copy.doneHeading +
    '</h2></header><p>' + copy.done + '</p><nav class="screen-nav"><button type="button" data-go="1">' + copy.steps[1] +
    '</button><button type="button" data-restart>' + copy.restart + '</button></nav></section>' +
    '<details class="font-notice"><summary>' + copy.sources + '</summary><p>' + copy.credit + '</p><ul>' +
    sourceLinks.map(([url,name])=>'<li><a href="' + url + '">' + name + '</a></li>').join("") + '</ul></details>';

  const screens = [...root.querySelectorAll("[data-page]")];
  const progress = [...root.querySelectorAll("[data-progress]")];
  const forms = [...root.querySelectorAll("form")];

  function show(index, focus = true) {
    screens.forEach((screen,i)=>screen.hidden=i!==index);
    progress.forEach((item,i)=>i===index?item.setAttribute("aria-current","step"):item.removeAttribute("aria-current"));
    if (focus) screens[index].querySelector("h2").focus();
  }

  function feedback(index, kind, message) {
    const region = screens[index].querySelector("[data-feedback]");
    region.dataset.state = kind;
    region.textContent = message;
  }

  function reveal(index) {
    const section = screens[index].querySelector(".comparison");
    section.hidden = false;
    if (section.dataset.ready) return;
    section.querySelectorAll("canvas").forEach((canvas,i)=>drawExposure(canvas,tasks[index].velocity,tasks[index].speeds[i]));
    section.dataset.ready = "true";
  }

  root.addEventListener("submit", event => {
    const form = event.target.closest("form[data-task]");
    if (!form) return;
    event.preventDefault();
    const index = Number(form.dataset.task);
    const choice = form.elements.speed.value;
    const reason = index ? form.elements.reason.value : "";
    if (choice === "" || (index && reason === "")) {
      feedback(index,"attention",choice === "" ? copy.fill : copy.fillReason);
      form.elements[choice === "" ? "speed" : "reason"][0].focus();
      return;
    }
    reveal(index);
    const match = Number(choice) === tasks[index].answer;
    const right = match && (!index || reason === "0");
    feedback(index,right?"correct":"wrong",right?copy.right[index]:match?copy.wrongReason[Number(reason)-1]:copy.wrong[index]);
    screens[index].querySelector("[data-next]").hidden = !right;
  });

  root.addEventListener("click", event=>{
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.go !== undefined) show(Number(button.dataset.go));
    if (button.hasAttribute("data-restart")) {
      forms.forEach((form,index)=>{
        form.reset();
        feedback(index,"","");
        screens[index].querySelector(".comparison").hidden = true;
        screens[index].querySelector("[data-next]").hidden = true;
      });
      show(0);
    }
  });

  show(0,false);
})();
