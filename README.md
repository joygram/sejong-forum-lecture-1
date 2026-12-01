# 같은 표, 다른 보고서 — 현직자를 위한 AI 글쓰기

- 슬라이드: [slides/same-table-different-report.html](slides/same-table-different-report.html)
- 실습지: [practice-handout.md](practice-handout.md)
- 강연 계획: [PLAN.md](PLAN.md)

## Codex Cloud에서 바로 쓰기

1. chatgpt.com/codex → 설정 → 환경 → 새 환경 → 이 저장소 선택
2. 셋업 스크립트 칸에 붙여넣기
   ```sh
   bash codex/setup.sh
   ```
3. 저장 후 새 작업에서 [codex/PROMPTS.md](codex/PROMPTS.md)의 요청을 붙여넣기

Codex는 [AGENTS.md](AGENTS.md)를 읽고 `codex/data/inquiries.csv`와 `codex/skill.md` 기준으로
`codex/report.qmd`를 고친 뒤 Quarto 2(`q2`)로 렌더합니다.

| 파일 | 역할 |
| --- | --- |
| `codex/data/inquiries.csv` | 월별 이용자 수와 문의 건수 |
| `codex/skill.md` | 실습 4에서 만든 보고 지침 |
| `codex/report.qmd` | 3줄 보고서 |
| `codex/setup.sh` | Quarto 2 설치 |

Quarto 2는 실험판(v0.47.0)입니다. 발표 슬라이드는 Quarto 1로 만들었습니다.
