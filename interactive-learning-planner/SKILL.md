---
name: interactive-learning-planner
description: Plan interactive HTML lessons, tutorials, and practice for any subject. Use when a learner or teacher needs a screen-by-screen plan with activities, feedback, independent practice, a progress and assessment dashboard, and acceptance criteria. 인터랙티브 HTML 학습 화면, 실습형 수업, 학습 활동을 기획할 때 사용한다.
---

# Interactive Learning Planner

Write a plan a teacher can review and a builder can implement. Implement the lesson only when the user asks for that as well. Write the plan in the requested language, or the user's language when unspecified. Use the learners' stated language for instructions, questions, and feedback they will read.

## Set the learning target

- Establish the topic, learners, prior knowledge, available time, devices, accessibility needs, and required materials. Ask only about missing information that would materially change the design. Otherwise state your assumptions and proceed.
- Give each goal an observable action and a success criterion. For example, ask learners to find the difference between two values on a new chart with a scale in twos and show the two values they used. Tie each goal to an activity and the evidence it produces.
- Budget for instructions, responses, feedback, retries, and review. When time is tight, trim the number of goals or activities.

## Plan activities and screens

1. Match the interaction to the goal. Comparison may call for a choice with a reason. A procedure may call for ordering steps. Applying a concept may call for classifying an unfamiliar case or writing a short answer. If learners manipulate or rearrange anything, provide a way to make the same choices by touch and keyboard.
2. Show how someone works through a representative example and why their decisions make sense. Follow with guided practice, then ask learners to apply the same skill to a new case without cues. A short lesson can combine stages on one screen.
3. For each screen, specify what learners see and do, how they submit or navigate, and what happens after each relevant response. Supply the actual prompts, correct answers, and likely mistakes for the main tasks. For open responses, define the required evidence, acceptable variants, and cases that need review.
4. Describe feedback for correct, partially correct, common incorrect, and missing responses where relevant. Point to a next action, decide when hints and answers appear, and specify what to keep or reset on retries and navigation.
5. End with recall or application. Use the result to suggest which screen to revisit or what to try next. State what counts as finishing the lesson and what counts as meeting each goal.

## Plan the progress and assessment dashboard

Make the dashboard a main view with its own route. Specify a dedicated **Dashboard** action and an upper-left brand or banner link that open the same view in the current language. Give lesson and dashboard routes meaningful URLs, and define what happens on reload, Back, and a direct link to an unavailable step. If an active assessment restricts navigation, document the restriction and keep its deadline and integrity rules in force.

- Give each topic an observable task, a pass criterion, and the exact event that records it. Define the progress numerator, its denominator, and whether completion requires a submission, a passing result, or a separate finish action. Show assessment by topic using the actual checked evidence, such as the first result or the latest submitted answer. Opening a screen or typing a draft supplies no assessment evidence.
- Explain the initial state, missing evidence, and any unknown result. Show counts with their scope, such as activities completed out of all assigned activities and results among activities actually checked. Use “No answer checked yet” before an assessment and “Unknown” when an older or incomplete record lacks an attribute. Only report retries, a first-pass result, hints, or unaided work if the app records enough information to distinguish them. Define whether later attempts update any results.
- Specify what is saved on the device, including valid submissions, draft answers, and the step to resume. Show where the data lives and what the learner can do if saving fails. Preserve records on navigation and language changes, and define what any restart or reset does. Give a start, resume, retry, or review action based on the actual evidence. For a two-activity lesson, a short progress summary, two evidence rows, and one next action are enough.
- Draw consistent icons whose shapes match the action or subject, such as a small progress panel for Dashboard and a camera for a photography activity. Pair icons with visible text and hide redundant SVGs from assistive technology. Specify heading focus after a route change, visible keyboard focus, touch targets, and narrow layouts. Respect reduced motion and use text to convey status.

## Default visual style

Use **White Worksheet (흰색 학습지)** when the learner or user has not requested another style. Learner preferences and accessibility needs override these defaults. Use a white canvas, light gray dividers and work surfaces, rounded headings, a legible sans serif body, and monospace code. Choose typefaces that cover the learner’s script and verify actual glyph rendering. Use fill and text to distinguish borderless buttons and omit left-edge stripes. Reserve red, green, and yellow for errors, success, and cautions, with an explicit label in the learner’s language. Add one short explanatory panel when a worked example or new rule benefits from it. When bundling fonts, check redistribution and modification terms and include required notices.

Provide a visible focus outline and a tab order that follows reading order. On wide screens, a step list can help with navigation. On narrow screens, keep the current step and Previous and Next controls near the lesson content and avoid horizontal scrolling. Specify how assistive technology will announce screen changes and feedback.

## Review the blueprint

Include time and learner constraints, goals and evidence, screen content and interactions, feedback and review, visual defaults, and acceptance criteria. For each check, give the starting state, an action, and the expected result. Check a representative retry, when answers appear during independent practice, which responses survive navigation, and how the lesson works at narrow widths and with a keyboard. Verify fresh, draft-only, partly complete, and complete dashboards. Try both entry points and reload between a saved draft and a checked answer. Check direct links and language switches when the deliverable supports them. When the default style is in use, carry its rules into the handoff, including the treatment of buttons and left edges.

See the cyclist photography blueprint in [English](references/cyclist-shutter.en.md) or [Korean](references/cyclist-shutter.md) for a worked non-coding example.
