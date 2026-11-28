(() => {
  const copy = lessonCopy[document.documentElement.lang];
  const lesson = document.querySelector('.lesson');
  const steps = lesson.querySelector('.steps');
  const screens = document.querySelector('#screens');
  const stepCount = copy.steps.length;
  const tickSize = 2;
  const chartValues = [[], [6, 4], [8, 4], [10, 4]];
  let firstAttempt = null;
  let guidedNeedsScale = false;
  let current = 0;
  const storageKey = "ilp.bar-chart.v1";
  const languageLink = document.querySelector(".language-link");
  const otherLanguage = languageLink.getAttribute("href");
  const checked = {};
  let saveAvailable = true;
  let recorded;
  try {
    recorded = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    saveAvailable = false;
  }
  const storageNotice = document.createElement("p");
  storageNotice.className = "font-notice";
  storageNotice.setAttribute("role", "status");
  lesson.after(storageNotice);
  function warnStorage() {
    storageNotice.textContent = document.documentElement.lang === "ko"
      ? "이 브라우저에 진도를 저장할 수 없습니다. 계속하려면 이 탭을 열어 두세요."
      : "This browser could not save progress. Keep this tab open to continue.";
  }
  if (!saveAvailable) warnStorage();

  function insert(message, values) {
    return message.replace(/\{(\w+)\}/g, (_, key) => values[key]);
  }

  function chart(step) {
    const [title, ...names] = copy.charts[step];
    const values = chartValues[step];
    const max = Math.max(4, ...values);
    const ticks = Array.from({ length: max / tickSize + 1 }, (_, i) => i * tickSize);
    const intervals = values.map((value, i) => '<p>' + insert(copy.end, {
      name: names[i],
      position: value / tickSize
    }) + '</p>').join('');

    return `<figure>
      <figcaption>${title}</figcaption>
      <div aria-hidden="true">
        <p class="axis-unit">${copy.unit}</p>
        <div class="plot">
          ${ticks.map(tick => `<div class="gridline" style="--level:${tick / max * 100}%">
            <span class="tick">${tick}</span>
          </div>`).join('')}
          <div class="bars">
            ${values.map(value => `<span class="bar" style="--height:${value / max * 100}%"></span>`).join('')}
          </div>
        </div>
        <div class="categories">${names.map(name => '<span>' + name + '</span>').join('')}</div>
      </div>
      <details class="chart-data">
        <summary>${copy.chartText}</summary>
        <p>${copy.axis} · ${copy.unit}<br>${copy.ticks} · ${ticks.join(', ')}</p>
        ${intervals}
      </details>
    </figure>`;
  }

  function details(label, content) {
    return `<details><summary>${label}</summary><p>${content}</p></details>`;
  }

  function numericField(id, label) {
    return `<label class="field" for="${id}">${label}
      <input type="number" id="${id}" min="0" step="1" inputmode="numeric" required>
    </label>`;
  }

  function choices(name, question, options) {
    return `<fieldset>
      <legend>${question}</legend>
      ${options.map((label, i) => `<label class="option">
        <input type="radio" name="${name}" value="${i}" required> ${label}
      </label>`).join('')}
    </fieldset>`;
  }

  function form(id, fields) {
    return `<form id="${id}" novalidate>
      <div class="fields">${fields}</div>
      <button class="primary" type="submit">${copy.check}</button>
      <div id="${id}-feedback" class="feedback" role="status" aria-atomic="true"></div>
      <button class="retry" type="button" hidden>${copy.retry}</button>
    </form>`;
  }

  const scale = form('scale', choices('interval', copy.scaleQuestion, ['1', '2', '4']));
  const example = `<p>${copy.exampleQuestion}</p>` + details(copy.showSteps, copy.exampleSteps);
  const guided = `<h3>${copy.guidedQuestion}</h3>` +
    form('guided', numericField('guided-difference', copy.difference)) +
    details(copy.showHint, copy.guidedHint) + details(copy.showSteps, copy.guidedSteps);
  const independent = `<p>${copy.independentQuestion}</p>` + form('independent',
    numericField('count-first', insert(copy.countLabel, { name: copy.charts[3][1] })) +
    numericField('count-second', insert(copy.countLabel, { name: copy.charts[3][2] })) +
    numericField('difference', copy.difference) + choices('method', copy.method, copy.methods));
  const review = `<p>${copy.reviewQuestion}</p>${details(copy.showRule, copy.rule)}
    <div class="results"></div>
    <div class="review-links">
      <button type="button" data-step="2">${copy.backToPractice}</button>
      <button type="button" data-step="3">${copy.backToIndependent}</button>
    </div>`;

  function screen(title, step, body) {
    const hasChart = step < chartValues.length;
    const progress = insert(copy.progress, { n: Math.min(step + 1, stepCount), total: stepCount });
    const previous = step > 0
      ? `<button type="button" data-step="${step - 1}">${step === stepCount ? copy.completedReview : copy.previous}</button>`
      : '<span></span>';
    const next = step < stepCount
      ? `<button type="button" class="primary" data-step="${step + 1}">${step === stepCount - 1 ? copy.finish : copy.next}</button>`
      : `<button type="button" class="primary" id="restart">${copy.restart}</button>`;
    return `<section class="screen" id="step-${step}" aria-labelledby="heading-${step}" hidden>
      <header class="screen-header">
        <p class="progress" id="progress-${step}">${progress}</p>
        <h2 id="heading-${step}" aria-describedby="progress-${step}" tabindex="-1">${title}</h2>
      </header>
      <div class="screen-body${hasChart ? ' with-chart' : ''}">
        ${hasChart ? chart(step) : ''}
        <div class="problem">${body}</div>
      </div>
      <nav class="screen-nav" aria-label="${copy.navigation}">${previous}${next}</nav>
    </section>`;
  }

  const activities = [scale, example, guided, independent, review];
  steps.setAttribute('aria-label', copy.navigation);
  steps.querySelector('ol').innerHTML = copy.steps.map((title, step) =>
    `<li><button type="button" data-step="${step}"><span aria-hidden="true">${step + 1}</span>${title}</button></li>`
  ).join('');
  const stepButtons = [...steps.querySelectorAll('button')];
  screens.innerHTML = copy.steps.map((title, step) => screen(title, step, activities[step])).join('') +
    screen(copy.completeHeading, stepCount, '<p id="completion-message"></p><div class="results"></div>');
  const sections = [...screens.children];

  function renderResults() {
    const results = [firstAttempt?.reading, firstAttempt?.difference];
    const statuses = results.map(result => {
      if (result === undefined) return copy.unchecked;
      return result ? copy.met : copy.revisit;
    });
    lesson.querySelectorAll('.results').forEach(box => {
      box.innerHTML = `<h3>${copy.resultHeading}</h3><ul>
        ${copy.goals.map((goal, i) => `<li>${goal} · <strong>${statuses[i]}</strong></li>`).join('')}
      </ul>`;
    });
    sections[4].querySelector('[data-step="2"]').hidden = !guidedNeedsScale &&
      (!firstAttempt || results.every(Boolean));
    sections[4].querySelector('.review-links').hidden = firstAttempt &&
      results.every(Boolean) && !guidedNeedsScale;
    document.querySelector('#completion-message').textContent = !firstAttempt ? copy.completeUnchecked
      : results.every(Boolean) ? copy.completeMet : copy.completeRevisit;
  }

  function show(step, moveFocus = true) {
    if (step >= stepCount - 1) renderResults();
    sections[current].hidden = true;
    stepButtons[Math.min(current, stepCount - 1)].removeAttribute('aria-current');
    current = step;
    languageLink.href = otherLanguage + "#step-" + current;
    sections[current].hidden = false;
    stepButtons[Math.min(current, stepCount - 1)].setAttribute('aria-current', 'step');
    if (moveFocus) {
      sections[current].querySelector('h2').focus();
      sections[current].scrollIntoView({ block: 'start' });
    }
  }

  function feedback(form, state, messages, fields = []) {
    const status = form.querySelector('[role="status"]');
    status.dataset.state = state;
    const label = state === 'attention' ? copy.attention : copy[state];
    status.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = label;
    status.append(heading);
    for (const message of messages) {
      const paragraph = document.createElement('p');
      paragraph.textContent = message;
      status.append(paragraph);
    }
    for (const field of fields) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', status.id);
    }
    form.querySelector('.retry').hidden = state !== 'wrong';
  }

  function invalidReason(input) {
    if (input.type !== 'number') return null;
    const label = input.labels[0].textContent.trim();
    if (input.validity.badInput || (input.value !== '' &&
        (!Number.isSafeInteger(input.valueAsNumber) || input.valueAsNumber < 0))) {
      return insert(copy.invalidNumber, { field: label });
    }
    return input.value === '' ? insert(copy.emptyNumber, { field: label }) : null;
  }

  function validate(form) {
    for (const input of form.querySelectorAll('input')) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }

    for (const input of form.querySelectorAll('input')) {
      const problem = input.type === 'radio'
        ? (form.elements[input.name].value === '' ? copy.emptyChoice : null)
        : invalidReason(input);
      if (problem) {
        feedback(form, 'attention', [problem], [input]);
        input.focus();
        return false;
      }
    }
    return true;
  }

  function scoreScale(form) {
    const selected = Number(form.elements.interval.value);
    const messages = [copy.scaleOne, copy.scaleRight, copy.scaleFour];
    feedback(form, selected === 1 ? 'correct' : 'wrong', [messages[selected]]);
  }

  function scoreGuided(form) {
    const input = form.querySelector('input');
    const difference = input.valueAsNumber;
    if (difference === chartValues[2][0] - chartValues[2][1]) {
      feedback(form, 'correct', [copy.guidedRight]);
      return;
    }
    const countedSpaces = difference === 2;
    guidedNeedsScale ||= countedSpaces;
    feedback(form, 'wrong', [countedSpaces ? copy.guidedIntervals : copy.guidedWrong], [input]);
  }

  function scoreIndependent(form) {
    const [first, second, difference] = [...form.querySelectorAll('input[type="number"]')];
    const [larger, smaller] = chartValues[3];
    const readFirst = first.valueAsNumber === larger;
    const readSecond = second.valueAsNumber === smaller;
    const correctDifference = difference.valueAsNumber === larger - smaller;
    const correctMethod = form.elements.method.value === '0';

    firstAttempt ??= { reading: readFirst && readSecond, difference: correctDifference && correctMethod };
    if (readFirst && readSecond && correctDifference && correctMethod) {
      feedback(form, 'correct', [copy.independentRight]);
      return;
    }

    const messages = [];
    const fields = [];
    if (!readFirst || !readSecond) {
      const countedSpaces = first.valueAsNumber === larger / tickSize && second.valueAsNumber === smaller / tickSize;
      messages.push(countedSpaces ? copy.independentIntervals : copy.independentWrong[0]);
      if (!readFirst) fields.push(first);
      if (!readSecond) fields.push(second);
    }
    if (!correctDifference) {
      messages.push(copy.independentWrong[1]);
      fields.push(difference);
    }
    if (!correctMethod) {
      messages.push(correctDifference ? copy.independentDiffRight : copy.independentWrong[2]);
      fields.push(form.elements.method[Number(form.elements.method.value)]);
    }
    feedback(form, 'wrong', messages, fields);
  }

  const scorers = { scale: scoreScale, guided: scoreGuided, independent: scoreIndependent };
  const forms = [...lesson.querySelectorAll('form')];

  function readFields(form) {
    return [...form.querySelectorAll('input')].map(input=>input.type === 'radio' ? input.checked : input.value);
  }

  function writeFields(form, values) {
    if (!Array.isArray(values)) return;
    form.querySelectorAll('input').forEach((input,i) => {
      if (input.type === 'radio') input.checked = values[i] === true;
      else if (typeof values[i] === 'string') input.value = values[i];
    });
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        current, firstAttempt, guidedNeedsScale, checked,
        drafts: Object.fromEntries(forms.map(form=>[form.id, readFields(form)]))
      }));
      if (!saveAvailable) { saveAvailable = true; storageNotice.textContent = ""; }
    } catch {
      if (saveAvailable) { saveAvailable = false; warnStorage(); }
    }
  }

  function openStep(step) {
    const hash = "#step-" + step;
    if (location.hash !== hash) history.pushState(null, "", hash);
    show(step);
    save();
  }

  function stepFromUrl() {
    const match = location.hash.match(/^#step-(\d+)$/);
    const step = Number(match?.[1]);
    return step <= stepCount ? step : undefined;
  }

  function clearFeedback(form) {
    for (const input of form.querySelectorAll('input')) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
    const status = form.querySelector('[role="status"]');
    delete status.dataset.state;
    status.replaceChildren();
    form.querySelector('.retry').hidden = true;
  }

  function clearIfEdited(form) {
    const last = checked[form.id];
    if (last && readFields(form).some((value,i)=>value !== last[i])) clearFeedback(form);
  }

  for (const form of forms) {
    const last = recorded?.checked?.[form.id];
    if (Array.isArray(last)) {
      writeFields(form, last);
      if (validate(form)) {
        checked[form.id] = last;
        scorers[form.id](form);
      }
    }
    writeFields(form, recorded?.drafts?.[form.id]);
    clearIfEdited(form);
    form.addEventListener('input', () => {
      clearIfEdited(form);
      save();
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!validate(form)) return;
      form.querySelector('button[type="submit"]').focus({ preventScroll: true });
      scorers[form.id](form);
      checked[form.id] = readFields(form);
      save();
    });
    form.querySelector('.retry').addEventListener('click', () => {
      const control = form.querySelector('[aria-invalid="true"]') || form.querySelector('input:checked');
      control.focus();
    });
  }
  firstAttempt = typeof recorded?.firstAttempt?.reading === 'boolean' && typeof recorded.firstAttempt.difference === 'boolean'
    ? recorded.firstAttempt : null;
  guidedNeedsScale = recorded?.guidedNeedsScale === true;
  window.addEventListener("hashchange", () => {
    show(stepFromUrl() ?? 0);
    save();
  });

  lesson.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.dataset.step !== undefined) openStep(Number(button.dataset.step));
    if (button?.id === 'restart') {
      for (const form of lesson.querySelectorAll('form')) {
        form.reset();
        clearFeedback(form);
      }
      for (const disclosure of lesson.querySelectorAll('details')) disclosure.open = false;
      firstAttempt = null;
      guidedNeedsScale = false;
      for (const name of Object.keys(checked)) delete checked[name];
      openStep(0);
    }
  });

  const savedStep = Number.isInteger(recorded?.current) && recorded.current >= 0 && recorded.current <= stepCount
    ? recorded.current : 0;
  show(stepFromUrl() ?? savedStep, false);
  lesson.hidden = false;
})();
