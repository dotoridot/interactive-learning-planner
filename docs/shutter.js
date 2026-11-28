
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

  const dashboardCopy = copy.dashboard;
  const storageKey = "ilp.shutter.v1";
  const routes = ["#predict", "#apply", "#review"];
  const emptyTopic = () => ({draft: ["", ""], submitted: null, checks: 0, first: null, passed: false});
  const validChoice = (value, max) => typeof value === "string" && ["0", "1", "2"].slice(0,max).includes(value);
  const validAnswer = (answer, index) => Array.isArray(answer) && validChoice(answer[0], 2) &&
    (index === 0 || validChoice(answer[1], 3));
  let saveAvailable = true;

  function load() {
    try {
      const record = JSON.parse(localStorage.getItem(storageKey));
      return {
        resume: routes[record?.resume] ? record.resume : 0,
        topics: tasks.map((_, index) => {
          const topic = record?.topics?.[index];
          if (!topic) return emptyTopic();
          const scored = validAnswer(topic.submitted, index) && Number.isInteger(topic.checks) && topic.checks > 0;
          return {
            draft: [validChoice(topic.draft?.[0], 2) ? topic.draft[0] : "",
              index && validChoice(topic.draft?.[1], 3) ? topic.draft[1] : ""],
            submitted: scored ? topic.submitted : null,
            checks: scored ? topic.checks : 0,
            first: scored && typeof topic.first === "boolean" ? topic.first : null,
            passed: scored && topic.passed === true
          };
        })
      };
    } catch {
      saveAvailable = false;
      return {resume: 0, topics: tasks.map(emptyTopic)};
    }
  }
  const state = load();
  const arrow = '<svg class="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 8H13m-4-4 4 4-4 4"/></svg>';
  const camera = '<svg class="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 5.5h2.3l1.2-2h4l1.2 2h2.3v7H2.5z"/><circle cx="8" cy="9" r="2"/></svg>';
  const review = '<svg class="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 2.5h5.5l3 3v8H4zM6.5 8h3.5m-3.5 2h3.5"/></svg>';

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

  root.innerHTML = '<section class="screen dashboard" hidden aria-labelledby="dashboard-title">' +
    '<header class="screen-header"><h2 id="dashboard-title" tabindex="-1">' + dashboardCopy.title + '</h2></header>' +
    '<div class="dashboard-progress"><h3 id="dashboard-progress-label">' + dashboardCopy.progress + '</h3>' +
    '<div><p id="dashboard-count"></p><progress max="' + tasks.length +
    '" aria-labelledby="dashboard-progress-label" aria-describedby="dashboard-count"></progress></div></div>' +
    '<section aria-labelledby="dashboard-assessment"><h3 id="dashboard-assessment">' + dashboardCopy.assessment + '</h3>' +
    '<ul class="topic-results"></ul></section><div class="dashboard-next"><a class="worksheet-link primary" id="resume-lesson"></a>' +
    '<a class="worksheet-link" href="' + (document.documentElement.lang === "ko" ? "bar-chart.ko.html" : "bar-chart.html") +
    '">' + dashboardCopy.archive + '</a></div></section><p class="dashboard-storage" data-storage role="status"></p>' +
    '<p class="route-note" data-route-notice role="status" hidden></p><ol class="shutter-steps">' + copy.steps.map((name,i)=>'<li data-progress="' + i + '">' + name + '</li>').join("") +
    '</ol>' + tasks.map((task,index) =>
      '<section class="screen" data-page="' + index + '" hidden aria-labelledby="heading-' + index + '">' +
      '<header class="screen-header"><p class="progress">' + copy.step[index] + '</p><h2 id="heading-' + index + '" tabindex="-1">' +
      copy.steps[index] + '</h2></header><div class="shutter-task"><div><p>' + copy.scenario[index] + '</p><p class="question">' +
      copy.question[index] + '</p></div><form novalidate data-task="' + index + '">' +
      field("speed",copy.speed,task.speeds.map(time)) + (index ? field("reason",copy.reason,copy.reasons) : "") +
      '<button class="primary" type="submit">' + (index ? copy.checkIndependent : copy.check) + '</button></form></div>' +
      '<p class="feedback" data-feedback role="status" aria-atomic="true"></p>' + comparison(task,index) +
      '<nav class="screen-nav" aria-label="' + dashboardCopy.nav + '">' + (index ? '<button type="button" data-go="0">' + copy.previous + '</button>' : '<span></span>') +
      '<button class="primary" type="button" data-next hidden data-go="' + (index+1) + '">' + copy.steps[index+1] + '</button></nav></section>'
    ).join("") + '<section class="screen" data-page="2" hidden aria-labelledby="heading-2">' +
    '<header class="screen-header"><p class="progress">' + copy.step[2] + '</p><h2 id="heading-2" tabindex="-1">' + copy.doneHeading +
    '</h2></header><p>' + copy.done + '</p><nav class="screen-nav" aria-label="' + dashboardCopy.nav + '"><button type="button" data-go="1">' + copy.steps[1] +
    '</button><button type="button" data-restart>' + copy.restart + '</button></nav></section>' +
    '<details class="font-notice"><summary>' + copy.sources + '</summary><p>' + copy.credit + '</p><ul>' +
    sourceLinks.map(([url,name])=>'<li><a href="' + url + '">' + name + '</a></li>').join("") + '</ul></details>';

  const screens = [...root.querySelectorAll("[data-page]")];
  const progress = [...root.querySelectorAll("[data-progress]")];
  const forms = [...root.querySelectorAll("form")];

  const panel = root.querySelector(".dashboard");
  const resume = panel.querySelector("#resume-lesson");
  const dashboardLink = document.querySelector(".dashboard-link");
  const language = document.querySelector(".language-link");
  const alternate = language.getAttribute("href");

  function showStorage() {
    root.querySelector("[data-storage]").textContent = saveAvailable ? dashboardCopy.storage : dashboardCopy.unavailable;
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      if (!saveAvailable) { saveAvailable = true; showStorage(); }
    } catch {
      if (saveAvailable) { saveAvailable = false; showStorage(); }
    }
  }

  function allowed(index) {
    if (!state.topics[0].passed) return 0;
    if (!state.topics[1].passed) return Math.min(index, 1);
    return index;
  }

  function showDashboard() {
    const count = state.topics.filter(topic=>topic.passed).length;
    panel.querySelector("progress").value = count;
    panel.querySelector("#dashboard-count").textContent = dashboardCopy.summary(count, tasks.length);
    panel.querySelector(".topic-results").innerHTML = state.topics.map((topic, index) => {
      const hasDraft = topic.draft.some(Boolean);
      const result = topic.passed ? topic.first === true ? dashboardCopy.first
        : topic.first === false ? dashboardCopy.retried : dashboardCopy.passed
        : topic.checks ? dashboardCopy.tryAgain : hasDraft && saveAvailable ? dashboardCopy.draft : dashboardCopy.empty;
      return '<li><div><strong>' + copy.steps[index] + '</strong><p>' + dashboardCopy.evidence[index] +
        '</p></div><div class="topic-outcome"><strong>' + result + '</strong>' +
        (topic.checks ? '<p>' + dashboardCopy.checks(topic.checks) + '</p>' : '') + '</div></li>';
    }).join("");
    const next = allowed(count === tasks.length ? 2 : Math.max(count, state.resume));
    const started = state.topics.some(topic=>topic.checks || topic.draft.some(Boolean));
    resume.href = routes[next];
    const icon = !started ? camera : next === 2 ? review : arrow;
    let label = dashboardCopy.resume[next];
    if (!started) label = dashboardCopy.start;
    else if (next === 1 && state.resume === 0) label = dashboardCopy.next;
    resume.innerHTML = icon + label;
  }

  function showRoute(focus = true, remember = true) {
    const requested = routes.indexOf(location.hash);
    const index = requested < 0 ? -1 : allowed(requested);
    const notice = root.querySelector("[data-route-notice]");
    notice.hidden = requested === index;
    notice.textContent = notice.hidden ? "" : dashboardCopy.locked[requested - 1];
    if (!notice.hidden) history.replaceState(null, "", routes[index]);
    const home = index === -1;
    panel.hidden = !home;
    root.querySelector(".shutter-steps").hidden = home;
    screens.forEach((screen,i)=>screen.hidden=i!==index);
    progress.forEach((item,i)=>i===index?item.setAttribute("aria-current","step"):item.removeAttribute("aria-current"));
    if (home) {
      dashboardLink.setAttribute("aria-current", "page");
      showDashboard();
    } else {
      dashboardLink.removeAttribute("aria-current");
      if (remember && state.resume !== index) {
        state.resume = index;
        save();
      }
    }
    language.href = alternate + (home ? "#dashboard" : routes[index]);
    if (focus) (home ? panel : screens[index]).querySelector("h2").focus();
  }

  function navigate(hash) {
    if (location.hash !== hash) history.pushState(null, "", hash);
    showRoute();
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

  function answerOf(form, index) {
    return [form.elements.speed.value, index ? form.elements.reason.value : ""];
  }

  function paintTopic(index) {
    const topic = state.topics[index];
    screens[index].querySelector("[data-next]").hidden = !topic.passed;
    if (!topic.submitted) {
      feedback(index, "", "");
      return;
    }
    reveal(index);
    if (topic.draft.some((value,i)=>value!==topic.submitted[i])) {
      feedback(index, "", "");
      return;
    }
    const [choice, reason] = topic.submitted;
    const match = Number(choice) === tasks[index].answer;
    const right = match && (!index || reason === "0");
    feedback(index, right ? "correct" : "wrong", right ? copy.right[index]
      : match ? copy.wrongReason[Number(reason)-1] : copy.wrong[index]);
  }

  function restoreTopic(form,index) {
    const topic = state.topics[index];
    for (const input of form.querySelectorAll("input[type=radio]")) {
      input.checked = input.value === topic.draft[input.name === "speed" ? 0 : 1];
    }
    if (!topic.submitted) screens[index].querySelector(".comparison").hidden = true;
    paintTopic(index);
  }

  function syncProgress() {
    Object.assign(state, load());
    forms.forEach(restoreTopic);
    showStorage();
    showRoute(false,false);
  }

  forms.forEach((form,index) => {
    restoreTopic(form,index);
    form.addEventListener("change", () => {
      const topic = state.topics[index];
      topic.draft = answerOf(form,index);
      paintTopic(index);
      save();
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const answer = answerOf(form,index);
      if (!validAnswer(answer,index)) {
        const field = answer[0] === "" ? "speed" : "reason";
        feedback(index,"attention",field === "speed" ? copy.fill : copy.fillReason);
        form.elements[field][0].focus();
        return;
      }
      const topic = state.topics[index];
      const [choice,reason] = answer;
      const right = Number(choice) === tasks[index].answer && (!index || reason === "0");
      topic.draft = answer;
      topic.submitted = answer;
      if (topic.checks === 0) topic.first = right;
      topic.checks++;
      topic.passed ||= right;
      save();
      paintTopic(index);
    });
  });

  root.addEventListener("click", event=>{
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.go !== undefined) navigate(routes[Number(button.dataset.go)]);
    if (button.hasAttribute("data-restart")) navigate(routes[0]);
  });
  document.addEventListener("click", event=>{
    const link = event.target.closest('.site-brand, .dashboard-link, #resume-lesson');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.hash);
  });
  window.addEventListener("hashchange", () => showRoute());
  window.addEventListener("storage", event=>{ if (event.key === storageKey) syncProgress(); });
  window.addEventListener("pageshow", event=>{ if (event.persisted) syncProgress(); });
  showStorage();
  showRoute(false);
})();
