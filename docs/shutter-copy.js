const shutterCopy = {
  en: {
    dashboard: {
      title: "Learning dashboard", progress: "Lesson progress", assessment: "Your answers", summary: (count,total) => `${count} of ${total} activities passed`,
      evidence: ["Choose an exposure for a sharp outline.", "Choose an exposure for a streak and explain your reasoning."],
      empty: "No answer checked yet", draft: "Draft saved · no answer checked yet", tryAgain: "Needs another try",
      passed: "Passed", first: "Passed on the first check", retried: "Passed after a retry",
      checks: (count) => `${count} ${count === 1 ? "check" : "checks"}`,
      start: "Start the lesson", next: "Try the new scene", locked: ["Pass the prediction to open the new scene.", "Pass both activities to open the review."], resume: ["Resume prediction", "Resume the new scene", "Review both choices"],
      storage: "Progress and draft choices are saved in this browser.", unavailable: "This browser could not save progress. Keep this tab open to continue.",
      archive: "Try another lesson · Read a bar chart", nav: "Lesson navigation"
    },
    steps: ["Predict and compare", "Try a new scene", "Finish"],
    step: ["Step 1 of 2", "Step 2 of 2", "Review"],
    scenario: [
      "At a weekend ride, you plant the camera on a tripod at the side of the park path. A cyclist passes a bench. You want a clear outline of the rider.",
      "At a neighborhood ride, a cyclist passes the same bench at a slower pace. Your camera stays fixed. This time you want a noticeable streak across the frame."
    ],
    question: ["Which exposure would you try to keep the rider sharp?", "Which exposure would you try to show the rider’s motion?"],
    seconds: "s", speed: "Exposure time", reason: "Why would this exposure work?",
    reasons: ["The moving rider travels farther while the shutter is open.", "A larger denominator means the shutter is open longer.", "The stationary background moves with the rider."],
    check: "Check prediction", checkIndependent: "Check my choice", next: "Try the new scene", previous: "Back to comparison", restart: "Review from the beginning",
    fill: "Choose an exposure before checking.", fillReason: "Choose a reason before checking.",
    right: ["Correct. A shorter exposure captures less travel and keeps the rider’s edge clearer here.", "Correct. The longer exposure lets the cyclist move farther while the shutter is open. The bench stays sharp."],
    wrong: ["Try again. Compare the edges of the helmet and wheels. The rider travels farther during the longer exposure.", "Try again. A shorter exposure records less travel. Look for the wider streak while the bench stays sharp."],
    wrongReason: ["Check the fractions. 1/15 is longer than 1/250 because a whole second is split into fewer pieces.", "The background is stationary and the camera is fixed. Explain how long the moving rider travels while the shutter is open."],
    comparison: "Simulated results", stable: "Same camera, framing and light within each pair. The simulation matches overall brightness to isolate the effect of exposure time. A real camera may need a change in aperture or ISO.",
    captions: ["A defined rider and wheels with very little sideways blur. The bench and pavement stay sharp.", "The rider and wheels streak along the direction of travel. The bench and pavement stay sharp."],
    doneHeading: "You chose an exposure for both goals", done: "You used a shorter exposure for a clear outline and a longer one for a streak. In a real scene, take a test frame and inspect the result. The rider’s speed, direction, distance and framing affect how much blur you see.",
    sources: "Sources and image credits", credit: "Original illustration and simulated exposure generated in this lesson. It is a drawing-based model of subject motion, not a camera photograph. Wheel rotation and sensor noise are not simulated.",
    nikon: "Nikon · Understanding shutter speed", fuji: "FUJIFILM · Blurring motion with long shutter speeds"
  },
  ko: {
    dashboard: {
      title: "학습 대시보드", progress: "수업 진도", assessment: "문제별 풀이 결과", summary: (count,total) => `활동 ${total}개 중 ${count}개 통과`,
      evidence: ["윤곽을 선명하게 찍을 노출 시간을 고릅니다.", "움직임 자국을 남길 노출 시간과 그 이유를 고릅니다."],
      empty: "아직 확인한 답 없음", draft: "선택 저장됨 · 아직 확인한 답 없음", tryAgain: "다시 풀기 필요",
      passed: "통과", first: "첫 확인에서 통과", retried: "다시 풀어 통과",
      checks: (count) => `답 확인 ${count}회`,
      start: "수업 시작", next: "새 장면 풀기", locked: ["예측 문제를 통과하면 새 장면을 열 수 있습니다.", "두 활동을 통과하면 복습을 열 수 있습니다."], resume: ["예측 이어서 풀기", "새 장면 이어서 풀기", "두 문제 복습하기"],
      storage: "이 브라우저에 진도와 선택한 답을 저장합니다.", unavailable: "이 브라우저에 진도를 저장할 수 없습니다. 계속하려면 이 탭을 열어 두세요.",
      archive: "다른 수업 · 막대그래프 읽기", nav: "수업 탐색"
    },
    steps: ["예측하고 비교하기", "새 장면에서 선택하기", "마무리"],
    step: ["1 / 2단계", "2 / 2단계", "복습"],
    scenario: [
      "주말 자전거 모임에서 공원 길가의 삼각대에 카메라를 고정했습니다. 자전거를 탄 사람이 벤치를 지나갑니다. 사람의 윤곽을 또렷하게 찍고 싶습니다.",
      "동네 자전거 모임에서 같은 벤치 앞을 자전거가 조금 더 천천히 지나갑니다. 카메라는 고정한 채 이번에는 움직임이 흐릿한 자국으로 남게 찍고 싶습니다."
    ],
    question: ["사람의 윤곽을 또렷하게 찍으려면 어느 노출 시간부터 써 보겠어요?", "자전거의 움직임을 흐릿한 자국으로 남기려면 어느 노출 시간부터 써 보겠어요?"],
    seconds: "초", speed: "노출 시간", reason: "이 노출 시간이 목표에 맞는 이유는 무엇인가요?",
    reasons: ["셔터가 열린 동안 자전거가 더 멀리 움직이기 때문입니다.", "분모가 클수록 셔터가 더 오래 열리기 때문입니다.", "고정된 배경이 자전거와 함께 움직이기 때문입니다."],
    check: "예측 확인", checkIndependent: "선택 확인", next: "새 장면 풀기", previous: "비교로 돌아가기", restart: "첫 문제 다시 보기",
    fill: "노출 시간을 고른 뒤 확인하세요.", fillReason: "이유를 고른 뒤 확인하세요.",
    right: ["정답입니다. 노출 시간이 짧으면 그 사이에 움직인 거리가 줄어들어 이 장면에서 자전거 윤곽이 더 또렷합니다.", "정답입니다. 셔터가 열린 시간이 길수록 그 사이에 자전거가 더 멀리 움직입니다. 벤치는 그대로 또렷합니다."],
    wrong: ["다시 확인해 보세요. 헬멧과 바퀴 가장자리를 비교하세요. 노출 시간이 길면 그 사이에 자전거가 더 멀리 갑니다.", "다시 확인해 보세요. 짧은 노출은 움직인 구간이 작습니다. 벤치가 또렷한 채 자전거가 더 길게 흐려진 쪽을 찾으세요."],
    wrongReason: ["분수를 비교해 보세요. 1/15초는 1초를 더 적게 나눈 값이라 1/250초보다 깁니다.", "배경과 카메라는 고정되어 있습니다. 셔터가 열린 동안 자전거만 얼마나 움직였는지 생각해 보세요."],
    comparison: "시뮬레이션 결과", stable: "한 쌍 안에서 카메라, 구도, 조명은 같습니다. 노출 시간의 효과를 비교하도록 화면 밝기를 맞췄습니다. 카메라로 찍을 때는 조리개나 ISO를 조절해야 할 수 있습니다.",
    captions: ["사람과 바퀴의 가로 흐림이 작아 윤곽이 또렷합니다. 벤치와 바닥도 또렷합니다.", "사람과 바퀴가 이동 방향으로 길게 흐려집니다. 벤치와 바닥은 그대로 또렷합니다."],
    doneHeading: "두 촬영 목적에 맞게 노출 시간을 골랐습니다", done: "또렷한 윤곽에는 짧은 노출을, 움직임 자국에는 긴 노출을 골랐습니다. 실제 현장에서는 한 장 찍어서 원하는 흐림이 나왔는지 확인하세요. 자전거의 속도와 이동 방향, 거리, 화면 안 크기에 따라 흐림이 달라집니다.",
    sources: "자료 및 그림 출처", credit: "이 수업을 위해 그린 그림으로 노출을 모의실험했습니다. 움직이는 피사체를 설명하는 그림이며 카메라로 촬영한 사진은 아닙니다. 바퀴 회전과 센서 노이즈는 모의실험에 포함하지 않았습니다.",
    nikon: "Nikon · 셔터 속도 이해하기", fuji: "FUJIFILM · 느린 셔터 속도로 움직임 표현하기"
  }
};
