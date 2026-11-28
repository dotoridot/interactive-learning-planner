# 인터랙티브 학습 설계

[English](README.md)

**[수업 체험하기](https://dotoridot.github.io/interactive-learning-planner/ko.html)** 설치나 로그인 없이 브라우저에서 막대그래프를 읽고 답을 확인해 보세요.

무엇을 가르칠지, 누가 배우는지, 수업 시간이 얼마나 되는지 알려주세요. Codex가 학습자가 화면마다 할 일을 정리합니다. 교사는 학생이 무엇을 연습하는지 살펴볼 수 있고, 제작자는 문항과 정답, 자주 나오는 오답에 어떤 안내를 띄울지 확인할 수 있습니다.

실습형 수업을 준비하는 교사, 다른 사람에게 제작을 맡기는 교육 콘텐츠 기획자, HTML을 만들기 전에 수업 흐름을 맞춰 보려는 개발자에게 유용합니다. 설계서는 요청한 언어로 작성합니다. 학습자가 쓸 언어를 따로 지정하면 화면에 나오는 안내와 문항에 반영합니다.

## 수업을 어떻게 설계하나요?

[수업 체험하기](https://dotoridot.github.io/interactive-learning-planner/ko.html)

“막대그래프를 읽는 수업을 만들어 줘”라고 시작할 수 있습니다. 학생이 실제로 어디서 틀리는지 덧붙여 보세요.

> 초등학교 5학년이 막대그래프를 읽는 20분짜리 HTML 수업을 기획해 줘. 눈금이 1씩 늘어나는 그래프는 읽을 수 있지만 2씩 늘어나면 자주 틀려. 스마트폰과 키보드로 실습할 수 있어야 해. 수업이 끝나면 처음 보는 그래프에서 두 항목의 값을 읽고 차이를 구했으면 해.

아래 표에서 학습자가 할 일과 제출 뒤 화면 동작을 함께 볼 수 있습니다.

| 화면 | 학습자가 할 일 | 응답 뒤 화면 동작 |
| --- | --- | --- |
| 안내 연습 · 5분 | 8권과 4권을 나타낸 막대를 보고 차이를 입력합니다. | 2권을 입력하면 “두 막대 사이에는 두 칸이 있어요. 한 칸은 몇 권인가요?”라고 묻습니다. 답을 남겨 둬서 바로 고칠 수 있게 합니다. |
| 독립 적용 · 6분 | 새 그래프에서 두 항목의 값과 차이를 입력하고 계산 방법을 고릅니다. | 첫 유효 제출을 기록합니다. 10권, 4권, 차이 6권을 입력하고 ‘큰 값에서 작은 값을 뺐어요’를 고르면 정답입니다. 해설은 제출 뒤에 보여 줍니다. |
| 복습 · 3분 | 눈금 한 칸의 값을 어떻게 확인하는지 떠올린 뒤 규칙을 펼쳐 봅니다. | 수 대신 칸을 센 학생에게 안내 연습으로 돌아가는 버튼을 보여 줍니다. |

제작자는 독립 적용 화면에서 입력란 하나를 비운 채 제출해 봅니다. 비어 있는 첫 입력란으로 포커스가 옮겨지고, 정답은 가려져 있어야 합니다. 빈칸을 채워 낸 답을 첫 제출로 기록합니다.

[막대그래프 설계 전문](interactive-learning-planner/references/bar-chart-blueprint.md)에는 도입부터 복습까지 20분을 어떻게 나누는지, 그래프를 글로 읽으려면 어떤 설명이 필요한지 적어 두었습니다. [영문 예시](interactive-learning-planner/references/bar-chart-blueprint.en.md)도 볼 수 있습니다.

## 설치하고 써 보기

Node.js 22.20 이상과 Git, Codex가 필요합니다. 스킬을 쓸 프로젝트 폴더의 터미널에서 실행하세요.

```bash
node --version
npx skills add https://github.com/dotoridot/interactive-learning-planner --list
npx skills add https://github.com/dotoridot/interactive-learning-planner --skill interactive-learning-planner -a codex -y
npx skills list
```

첫 번째 `skills` 명령은 공개 저장소에서 스킬을 찾습니다. 두 번째 명령으로 현재 프로젝트에 Codex용 스킬을 설치하고 마지막 명령으로 설치한 스킬 목록을 확인합니다.

같은 폴더에서 Codex를 열고 `$interactive-learning-planner`를 입력해 스킬을 선택하세요. 위 요청을 붙여 넣거나 준비 중인 수업을 설명하면 됩니다. 학습자가 이미 아는 것, 수업 시간, 사용 기기와 접근성 요구, 수업 뒤 혼자 해낼 일을 알려주세요. 꼭 써야 할 교재가 있다면 첨부하거나 경로를 적어 주세요.

## 결과물과 범위

설계서는 학습 목표마다 학생이 어떤 과제를 해내야 하는지 정합니다. 화면별로 예상 시간, 실제 문항과 자료, 이동 방식, 정답과 대표 오답의 피드백이 들어갑니다. 풀이 시범 뒤에 도움을 줄이는 연습을 배치하고 수업을 마칠 때 무엇을 복습할지도 적습니다.

기본 화면은 **흰색 학습지**입니다. 흰 바탕에 얇은 회색 구분선을 쓰고, 제목에는 둥근 글꼴, 본문에는 읽기 쉬운 고딕, 코드에는 고정폭 글꼴을 적용합니다. 버튼에는 테두리나 왼쪽 강조 띠를 두지 않고 키보드 포커스를 뚜렷하게 표시합니다. 초록·빨강·노랑은 각각 정답·오답·주의 문구에 사용합니다. 풀이 과정이나 새 규칙을 설명할 때만 짧은 설명 칸 하나를 둘 수 있습니다. 학습자가 밝힌 선호와 접근성 요구가 기본값보다 우선합니다. 예제에서 쓰는 [Jua](https://github.com/google/fonts/tree/main/ofl/jua)와 [Noto Sans KR](https://github.com/google/fonts/tree/main/ofl/notosanskr)의 SIL OFL 1.1 전문은 [글꼴 폴더](docs/fonts/)에 있습니다.

기본 결과물은 설계서입니다. HTML까지 필요하면 요청에 구현을 포함하세요. 수업에 쓰기 전에는 문항이 맞는지 살펴보고 학습자가 쓸 기기에서 조작해 보세요.

## 막힐 때

| 증상 | 확인할 곳 |
| --- | --- |
| 목록을 불러오기 전에 `npx`가 멈춥니다. | `node --version`과 `git --version`을 실행하세요. Node.js가 22.20 이상인지, 터미널에서 Git을 실행할 수 있는지 확인합니다. |
| Codex에 스킬이 보이지 않습니다. | 설치한 폴더에서 `npx skills list`를 실행하세요. 목록에 스킬이 있으면 같은 폴더에서 Codex를 새로 열고 `$interactive-learning-planner`를 입력해 보세요. |
| 설계가 어느 수업에나 들어맞을 만큼 막연합니다. | 학생이 자주 하는 실수 하나와 혼자 풀어야 할 과제를 알려주세요. 실제 문항, 정답, 그 실수에 대한 피드백, 화면 동작 확인 방법을 적어 달라고 요청하세요. |

설치 오류는 [skills CLI 문제 해결 문서](https://github.com/vercel-labs/skills/blob/main/docs/troubleshooting.md)에서 더 확인할 수 있습니다.

## 저장소 구성

- [스킬 지침](interactive-learning-planner/SKILL.md)
- [막대그래프 설계 예시 · 한국어](interactive-learning-planner/references/bar-chart-blueprint.md)
- [막대그래프 설계 예시 · 영어](interactive-learning-planner/references/bar-chart-blueprint.en.md)
