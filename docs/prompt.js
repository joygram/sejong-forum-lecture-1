// 실습 요청문 정본. 각 프롬프트 페이지의 <textarea data-prompt="키">가 여기서 문장을 받는다.
const PROMPTS = {
  first: [
    '지난 포럼 참석자 설문 집계야.',
    '',
    '- 참석자 80명, 설문 응답 48명',
    '- 사례 분석이 유익했다: 36명',
    '- 질의응답 시간이 짧았다: 21명',
    '',
    '다음 회차 편성을 정하는 운영위원회 회의에 올릴 보고서를 써 줘.'
  ].join('\n'),
  diagnose: '이 보고서에서 뭐가 빠졌는지, 뭘 고민해야 할지 모르겠어. 회의에서 결정하려면 무엇부터 따져 봐야 할까?',
  refine: '이 보고서의 통계는 맞아? 숫자와 분모를 확인하고, 설문 결과를 과하게 해석한 부분이 있는지 짚어 줘.',
  instructions: [
    '분석. 수치에 인원, 분모, 출처를 붙이고, 확인된 사실과 추정을 나눠 줘.',
    '수집. 자료가 부족하면 보류할 결정과 더 필요한 자료, 그 이유를 적어 줘.',
    '선택. 현행안과 변경안에서 늘고 줄어드는 것을 비교해 줘. 최종안은 위원회가 고를게.',
    '기록. 위원회가 고른 안과 이유를 남기고, 실행 결과는 확인할 때까지 미확인으로 표시해 줘.',
  ].join('\n'),
  minutes: [
    '운영위원회 회의록 발췌야.',
    '',
    '1. 기존 편성표: 개회 5분, 일반 발표 35분, 사례 분석 30분, 질의응답 15분, 폐회 5분. 전체 90분.',
    '2. 다음 회차 확정 조건: 전체 90분과 사례 분석 30분을 유지한다. 추가 예산은 없다. 일반 발표와 질의응답 사이의 재배분은 운영위원회 결정 사항이다.',
    '',
    '이 자료를 반영해 방금 보고서를 보완해 줘. 선택할 수 있는 안을 비교하고 위원회가 결정할 사항을 밝혀 줘.'
  ].join('\n'),
  decision: '위원회가 일반 발표 10분을 질의응답으로 옮기기로 했어. 현행안과 확정안을 나란히 보여 주고, 본문과 편성표의 시간이 일치하는지 확인해 줘.'
};

for (const field of document.querySelectorAll('textarea[data-prompt]')) {
  field.value = PROMPTS[field.dataset.prompt];
  const button = field.nextElementSibling;
  const status = button.nextElementSibling;
  field.addEventListener('input', () => { status.textContent = ''; });
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = '복사했어요. ChatGPT에 붙여 넣으세요.';
    } catch {
      field.focus();
      field.select();
      status.textContent = '선택된 문장을 복사하세요.';
    }
  });
}
