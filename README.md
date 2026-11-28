# 인터랙티브 학습 설계

`interactive-learning-planner`는 주제, 학습자, 수업 시간을 바탕으로 실습형 HTML 학습 화면을 설계하는 Agent Skill입니다. 각 화면에서 학습자가 무엇을 하고, 어떤 피드백을 받고, 마지막에 무엇을 스스로 할 수 있어야 하는지 정합니다. 기본 결과물은 교사나 제작자가 검토할 수 있는 설계서입니다. 구현이 필요하면 요청에 HTML 제작도 포함하세요.

## 설치

Node.js 22.20 이상에서 스킬을 사용할 프로젝트 폴더로 이동한 뒤 실행하세요. 아래 명령은 현재 프로젝트의 Codex용 스킬을 설치합니다.

```bash
npx skills add https://github.com/dotoridot/interactive-learning-planner --skill interactive-learning-planner -a codex -y
```

설치하기 전에 저장소가 제공하는 스킬을 확인할 수 있습니다.

```bash
npx skills add https://github.com/dotoridot/interactive-learning-planner --list
```

## 사용

Codex에서 `$interactive-learning-planner`를 입력해 스킬을 선택하고 학습 주제와 조건을 적으세요. 대상과 선수 지식, 시간, 사용 기기, 학습자가 마지막에 할 수 있어야 하는 일을 알려주면 화면과 활동을 구체적으로 설계할 수 있습니다.

> $interactive-learning-planner
>
> 초등학교 5학년이 20분 동안 막대그래프를 읽는 연습을 할 수 있는 HTML 학습 화면을 기획해 줘. 한 집단의 수는 읽을 수 있지만 눈금이 2씩 증가하면 자주 틀려. 스마트폰으로도 학습할 수 있어야 해.

설계서는 예를 들어 20분을 눈금 확인 2분, 풀이 시범 4분, 힌트가 있는 연습 5분, 독립 적용 6분, 복습 3분으로 나눕니다. 독립 적용에서는 세로축이 2씩 증가하는 새 그래프를 읽고, 두 항목의 값과 차이를 입력하고 계산 방법을 고르게 합니다. 눈금과 항목 개수를 혼동한 학습자에게는 축의 단위를 먼저 확인하는 방법을 안내합니다. 검수 기준에는 제출 전 정답을 숨기고, 화면을 돌아와도 입력을 유지하며, 색을 구분하지 않아도 피드백을 읽을 수 있는지 포함합니다.

## 구성

- [SKILL.md](interactive-learning-planner/SKILL.md)는 학습 목표, 활동, 화면 흐름, 피드백, 검수 기준을 설계하는 지침입니다.
- [막대그래프 설계 예시](interactive-learning-planner/references/bar-chart-blueprint.md)는 학습 요청을 문항, 정답, 분기 피드백, 검수 절차가 포함된 화면 설계로 구체화합니다.
