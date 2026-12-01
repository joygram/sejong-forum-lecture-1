# Agent instructions (Codex Cloud)

This repository holds lecture materials. The hands-on part lives in `codex/`.

## Environment
- Setup script: `bash codex/setup.sh` (installs Quarto 2 as `q2`).
- If `q2` is missing at task time, run `bash codex/setup.sh`. If that fails for lack of
  internet access, report the error and stop. Do not substitute Quarto 1.

## Default task: refresh the report
When asked to refresh or rebuild the report, or given new monthly data:
1. Update `codex/data/inquiries.csv` with any new data from the request.
2. Rewrite the table, the verdict line and the three numbered lines in `codex/report.qmd` following the format in `codex/skill.md`.
   Use only numbers in the CSV. An empty `users` cell means the per-100-users comparison is withheld.
3. Run `q2 render codex/report.qmd`.
4. Reply with the verdict and three report lines, the render result, and what changed from the previous version.

## Do not
- Edit `slides/` or `practice-handout.md` unless asked.
- Invent figures or causes that are not in the data.
