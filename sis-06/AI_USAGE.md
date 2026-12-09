# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Antigravity | Gemini 4 Hydrogen (High) | Task 1 baseline & Task 2 code-based implementation | `sis-06/report.md`, `sis-06/code/validation.py`, `sis-06/code/logic.py`, `sis-06/code/output.py`, `sis-06/code/main.py`, `sis-06/code/README.md`, `sis-06/code/test_cases.csv` |
| Antigravity (`research` subagent) | Gemini 4 Hydrogen (High) | Read-only code review (Task 5, §6.1) | none — "do not modify files" |
| Antigravity | Gemini 4 Hydrogen (High) | Fixes (#1, #5), security checks (§7.2–§7.4), `.xlsx` inspection, screenshot rename, report completion (§4, §7–§11), `submission.yml` | `sis-06/code/main.py`, `sis-06/code/validation.py`, `sis-06/evidence/lowcode-demo.png`, `sis-06/report.md`, `sis-06/AI_USAGE.md`, `sis-06/submission.yml` |

**The low-code platform's built-in AI:** not used
<!-- Say what it generated, and what you changed afterwards. -->

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
Drafted technical checks, security assessment, and report prose with Antigravity (Gemini 4 Hydrogen (High)), verified against `sis-06/code/*.py`, `sis-06/lowcode/ClubSeat-SIS06.xlsx`, and real command outputs.

Signed: Жағыпар Дидар Қанатұлы
Date: 2026-12-09
