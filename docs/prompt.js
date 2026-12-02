// 실습 요청문 정본. 각 프롬프트 페이지의 <textarea data-prompt="키">가 여기서 문장을 받는다.
const PROMPTS = {
  first: '참석 80명, 응답 48명. 사례 분석이 유익했다 36명, 질의응답이 짧았다 21명. 다음 회차 편성을 결정할 운영위원회에 보여 줄 짧은 보고를 이 채팅창에 텍스트로만 써 줘.',
  refine: '방금 보고서를 다음 회차 편성 회의에 쓸 수 있게 보완해 줘. 질의응답 확대를 검토할 근거와 어느 순서를 줄일지 결정하기 어려운 이유를 설명해 줘. 두 설문 응답은 같은 척도의 텍스트 막대그래프로 비교하고 인원과 분모를 붙여 줘. 마지막에 더 확인할 자료와 그 이유를 적어 줘.',
  instructions: [
    '운영위원회는 다음 회차의 질의응답 시간을 늘릴지 검토하고 있어요.',
    '사무국 보고 담당자로서 위원들이 선택할 수 있도록 현행안과 변경안을 표로 비교해 주세요.',
    '편성 변경을 뒷받침하는 근거와 재고할 조건을 함께 적어 주세요. 수치에는 인원, 분모, 출처를 붙이고 비교에 도움이 될 때 같은 척도로 시각화해 주세요. 자료가 부족하면 보류할 결정과 필요한 자료를 밝혀 주세요. 위원회가 선택한 안만 확정안으로 표시해 주세요.',
    '근거가 부족할 때는 이렇게 써 주세요. “현재 편성표가 필요합니다. 편성표를 받으면 늘릴 순서와 줄일 순서를 함께 제시하겠습니다.”'
  ].join('\n'),
  minutes: [
    '회의록 1절의 기존 편성은 개회 5분, 일반 발표 35분, 사례 분석 30분, 질의응답 15분, 폐회 5분이야. 2절에 따르면 전체 90분과 사례 분석 30분을 유지하고 예산은 늘릴 수 없어.',
    '',
    '이 조건을 반영해 방금 보고서를 보완해 줘. 기존 편성과 변경 가능한 범위에 근거를 붙이고 위원회가 결정할 사항을 밝혀 줘.'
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
