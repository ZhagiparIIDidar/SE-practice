# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Antigravity | Gemini 4 Hydrogen (High) | the feature: mock adapter, explain.ts, the button (Task 3) | `app/project/src/booking.ts`, `app/project/src/explain.ts`, `app/project/src/App.tsx`, `app/project/src/components/DecisionPanel.tsx`, `app/project/src/index.css`, `app/project/src/explain.test.ts` |
| Antigravity | Gemini Flash | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Antigravity (`research` subagent) | Gemini Pro (subagent) | read-only agentic review (Task 6) | none — "Do not edit files" |
| Antigravity | Gemini 4 Hydrogen (High) | the two fixes (Task 7) | `app/project/src/explain.ts`, `app/project/src/explain.test.ts` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Used Antigravity (Gemini 4 Hydrogen (High)) to execute Vitest runs, run `check_feature.py`, draft/record lab-report sections, and implement the Task 7 fixes and regression tests.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
none

Signed: Жағыпар Дидар Қанатұлы
Date: 30 November 2026
