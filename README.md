# Interactive Learning Planner

[한국어](README.ko.md)

**[Try the lesson](https://dotoridot.github.io/interactive-learning-planner/)** Try reading a bar chart in your browser. No account or install needed.

Give Codex a lesson topic, who will learn it, and how much time they have. Interactive Learning Planner drafts an interactive HTML lesson one screen at a time, with the questions students will answer and the feedback they'll see when they get stuck.

Teachers can use the plan to review the work students will do. Learning designers can hand it to a developer with the scoring rules and screen behaviour already spelled out. The plan is written in the language you request. If you give the learner's language, the learner-facing copy follows that choice.

## What a plan looks like

[Try the lesson](https://dotoridot.github.io/interactive-learning-planner/)

"Make an interactive lesson about bar charts" gives Codex a topic. Add the mistake you've seen in class and what you want students to be able to do by the end.

> Plan a 20-minute lesson for fifth graders who can read a bar on an axis marked in ones but misread axes marked in twos. It needs to work on phones and with a keyboard. By the end, students should read two values from a new chart and use them to find the difference.

Here is an excerpt of a blueprint you can hand to a builder.

| Screen | What the learner does | What the screen does next |
| --- | --- | --- |
| Guided practice · 5 min | Read bars at 8 and 4 and enter the difference. | If the learner enters 2, say "There are two tick intervals between the bars. How many books does each interval represent?" Keep the answer in the field for a retry. |
| Independent practice · 6 min | Read bars at 10 and 4, enter both counts and the difference, then choose the calculation method. | Score the first complete attempt. Accept 10, 4, 6, and "Subtract the smaller count from the larger count." Show explanations after submission. |
| Review · 3 min | Recall what one tick interval means before revealing the rule. | Offer the guided question again if the learner counted intervals instead of reading the scale. |

An acceptance check gives the builder something to test. Submit the independent question with an empty field. Focus should move to that field, the answer should stay hidden, and the next complete submission should still count as the first attempt.

The [full English example](interactive-learning-planner/references/bar-chart-blueprint.en.md) shows how the opening screens fit into the 20 minutes and how a learner can read the chart with assistive technology. You can also read the [Korean example](interactive-learning-planner/references/bar-chart-blueprint.md).

## Quick start

You need Node.js 22.20 or later, Git, and Codex. Open a terminal in the project where you want to use the skill.

```bash
node --version
npx skills add https://github.com/dotoridot/interactive-learning-planner --list
npx skills add https://github.com/dotoridot/interactive-learning-planner --skill interactive-learning-planner -a codex -y
npx skills list
```

The first skills command lists what the public repository provides. The second installs this skill for Codex in the current project. The last confirms it is installed locally.

Open Codex in the same project. Type `$interactive-learning-planner` to select the skill, then paste the bar chart prompt above or describe your own lesson. For a first run, include the time available, what learners already know, any device or accessibility needs, and one thing learners should be able to do on their own. Attach any required teaching material or tell Codex where to find it.

## What to expect

The plan connects learning goals to activities and evidence. It gives each screen a time allowance, prompts or materials, and rules for feedback and navigation. It also specifies what learners do after the worked example, how they review the lesson, and which cases to check during implementation.

The default is **White Worksheet**: a white page with light gray dividers, rounded headings, and an easy-to-read sans serif body. Use monospace for code and borderless buttons with visible keyboard focus. Reserve red, green, and yellow for labeled feedback. A single short explanation panel can help with a worked example or a new rule. The learner’s stated preferences and accessibility needs take precedence. The English and Korean examples use [Jua](https://github.com/google/fonts/tree/main/ofl/jua) and [Noto Sans KR](https://github.com/google/fonts/tree/main/ofl/notosanskr), with their SIL OFL 1.1 notices in [the font directory](docs/fonts/).

The default deliverable is a plan. Ask for HTML explicitly if you want Codex to build it as well. Review the lesson content and try the interactions with your learners before relying on it in class.

## If you get stuck

| What you see | What to try |
| --- | --- |
| `npx` fails before it lists a skill. | Check `node --version` and `git --version`. Use Node.js 22.20 or later and make sure Git is on your path. |
| Codex cannot find the skill. | Run `npx skills list` in the project where you installed it. Check that the skill appears and open a new Codex session from that directory. Then type `$interactive-learning-planner` again. |
| The plan could fit almost any class. | Give Codex a real learner mistake and one task students should complete independently. Ask for the exact question, expected answer, feedback for that mistake, and one way to check the interaction. |

See the [skills CLI troubleshooting guide](https://github.com/vercel-labs/skills/blob/main/docs/troubleshooting.md) for installation errors.

## Repository guide

- [Skill instructions](interactive-learning-planner/SKILL.md)
- [Worked example in English](interactive-learning-planner/references/bar-chart-blueprint.en.md)
- [Worked example in Korean](interactive-learning-planner/references/bar-chart-blueprint.md)
