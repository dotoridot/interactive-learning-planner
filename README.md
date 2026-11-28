# Interactive Learning Planner

[한국어](README.ko.md)

**[Try the lesson](https://dotoridot.github.io/interactive-learning-planner/#dashboard)** Decide how to photograph a moving cyclist. No account or install needed.

Give Codex a lesson topic, who will learn it, and how much time they have. Interactive Learning Planner drafts an interactive HTML lesson one screen at a time, with the questions students will answer and the feedback they'll see when they get stuck.

Teachers can use the plan to review the work students will do. Learning designers can hand it to a developer with the scoring rules and screen behaviour already spelled out. The plan is written in the language you request. If you give the learner's language, the learner-facing copy follows that choice.

## What a plan looks like

[Try the lesson](https://dotoridot.github.io/interactive-learning-planner/#dashboard)

> Plan a 12-minute HTML lesson for someone learning the shutter control on their camera. At a weekend ride they want a sharp picture of a cyclist. In a new scene they want a motion streak. Let them predict, compare two simulated exposures with the same fixed background, and explain their choice on a phone or with a keyboard.

| Screen | What the learner does | What the screen does next |
| --- | --- | --- |
| Dashboard | See which of the two activities you have passed and resume the lesson. | Show checked answers and retry counts from this browser. A draft can be resumed before it has a result. |
| Predict and compare · 5 min | Choose 1/1000 s or 1/30 s for a clear rider. | Show both simulated results against the same bench. If the learner chose the longer exposure, point to the edges of the helmet and wheels. |
| Try a new scene · 5 min | Choose a shutter time and a reason to show a passing rider’s streak. | Accept 1/15 s and the reason that the rider travels farther while the shutter is open. Explain how to compare the fractions if needed. |
| Finish · 2 min | Review the two choices and plan a test frame in a real scene. | Remind the learner that speed, direction, distance and framing change the result. |

[Read the full English blueprint](interactive-learning-planner/references/cyclist-shutter.en.md) or [the Korean blueprint](interactive-learning-planner/references/cyclist-shutter.md).

## Quick start

You need Node.js 22.20 or later, Git, and Codex. Open a terminal in the project where you want to use the skill.

```bash
node --version
npx skills add https://github.com/dotoridot/interactive-learning-planner --list
npx skills add https://github.com/dotoridot/interactive-learning-planner --skill interactive-learning-planner -a codex -y
npx skills list
```

The first skills command lists what the public repository provides. The second installs this skill for Codex in the current project. The last confirms it is installed locally.

Open Codex in the same project. Type `$interactive-learning-planner` to select the skill, then paste the cyclist photography prompt above or describe your own lesson. For a first run, include the time available, what learners already know, any device or accessibility needs, and one thing learners should be able to do on their own. Attach any required teaching material or tell Codex where to find it.

## What to expect

The plan connects learning goals to activities and evidence. It describes a separate dashboard with progress across required activities, results from checked answers, and a next step that resumes work saved in this browser. In the demo, select **Dashboard** or the upper-left **Interactive Learning Planner** link to return to it. It gives each screen a time allowance, prompts or materials, and rules for feedback and navigation. It also specifies what learners do after the worked example, how they review the lesson, and which cases to check during implementation.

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
- [Cyclist photography blueprint in English](interactive-learning-planner/references/cyclist-shutter.en.md)
- [Cyclist photography blueprint in Korean](interactive-learning-planner/references/cyclist-shutter.md)
