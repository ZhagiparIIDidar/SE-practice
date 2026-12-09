# SIS #06 — Report

**Name:** Жағыпар Дидар Қанатұлы
**Group:** CSCI-2208
**Date:** 2026-12-09


Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | ClubSeat — reserves 1–4 seats per requester for a 10-seat student club workshop |
| The feature (one line) | Validate and record a 1–4 seat reservation against remaining capacity and duplicate confirmed requesters |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.13.0 (standard library only) |
| Low-code platform and plan | Google Sheets (free Google account) |
| Assistant (tool) | Antigravity |
| Exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen (High) |
| Environment (OS, browser, editor, runtime versions) | Microsoft Windows NT 10.0.26300.0, Python 3.13.0, Git 2.47.1.windows.2 |


---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

ClubSeat is a lightweight reservation tool used by a student club coordinator to allocate seats for a single upcoming campus workshop that has a fixed room limit of 10 seats. It solves the problem of manual chat sign-ups causing overbooking, duplicate bookings by the same member, or unclear feedback when a request cannot be accepted.

The single feature in scope validates and records a seat reservation request given a requester name and a requested seat count from 1 to 4. When valid and within remaining capacity, it confirms the reservation, outputs a confirmation message, and subtracts the booked seats from the remaining seat count. When invalid or rejected, it explains why and leaves the remaining seat count unchanged.

In scope: trimming requester names, enforcing the 1 to 4 whole-seat limit, blocking case-insensitive duplicate confirmed bookings for the same requester, checking remaining capacity, and reporting deterministic status and error messages. Out of scope: multi-event scheduling, seat cancellation or editing, waitlists, authentication, payments, email notifications, and external databases.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Submitting requester `Amina` and `2` seats when `10` seats remain displays `CONFIRMED`, `CONFIRMED: Reserved 2 seat(s) for Amina`, and `remaining = 8`. | normal | Enter `Amina` and `2` on a fresh 10-seat ledger and inspect status, message, and remaining count. |
| AC2 | Submitting boundary seat counts `1` and `4` for distinct requesters when at least `4` seats remain returns `CONFIRMED` and reduces `remaining` by `1` and `4`. | normal | Submit `1` then `4` seats for two new names and verify `remaining` decreases accurately. |
| AC3 | Submitting `0`, `5`, `2.5`, non-numeric text for seats, or a blank requester name displays `INVALID` with the specific error message and leaves `remaining` unchanged. | invalid input | Test `0`, `5`, `2.5`, and blank name; confirm `INVALID` message and unchanged `remaining`. |
| AC4 | Submitting a second request for a requester who already has a `CONFIRMED` booking (case-insensitive) displays `REJECTED: Duplicate reservation for requester` and leaves `remaining` unchanged. | failure | Submit `amina` after `Amina` is `CONFIRMED` and verify `REJECTED` message and unchanged `remaining`. |
| AC5 | Requesting more seats than currently remain (e.g., `4` seats when `3` remain) displays `REJECTED: Not enough seats remaining` and leaves `remaining` unchanged. | failure | Fill 7 of 10 seats, then request `4` seats and confirm `REJECTED` and `remaining = 3`. |


### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `requester` (string, trimmed, 1–40 characters, non-empty); `seats` (whole integer, `1–4` inclusive); `capacity` (integer event limit fixed at `10`; `remaining` starts at `10`) |
| Outputs | `status` (`CONFIRMED`, `INVALID`, or `REJECTED`), `message` (deterministic feedback string), `remaining` (integer `0–10` after evaluating the request) |
| Rules | 1) Trim `requester`; if empty or >40 chars, return `INVALID` (remaining unchanged). 2) `seats` must be a whole integer in `1..4` (reject booleans, decimals, strings, `0`, `<0`, `>4`) as `INVALID`. 3) If `requester` (case-insensitive) already has a `CONFIRMED` row, return `REJECTED` (duplicate). 4) If `seats > remaining`, return `REJECTED` (insufficient capacity). 5) Otherwise return `CONFIRMED` and set `remaining = remaining - seats`. |
| Error feedback | Blank requester: `INVALID: Requester name is required`; >40 chars: `INVALID: Requester name must be 40 characters or fewer`; invalid seats: `INVALID: Choose 1 to 4 whole seats`; duplicate confirmed requester: `REJECTED: Duplicate reservation for requester`; insufficient capacity: `REJECTED: Not enough seats remaining` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | `requester="Amina", seats=2` (remaining before: `10`) | `CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8` |
| 2 | `requester="Erbol", seats=0` (remaining before: `8`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=8` |
| 3 | `requester="Dana", seats=4` (remaining before: `2`) | `REJECTED; REJECTED: Not enough seats remaining; remaining=2` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.py` (`validate_requester`, `validate_seats`, `validate_request`) | Trims `requester` and checks 1–40 chars; verifies `seats` is a whole integer `1..4` (rejecting booleans, decimals, non-integers). |
| Core logic | `code/logic.py` (`ReservationLedger.process_request`) | Tracks `capacity=10`, `remaining`, and case-insensitive `confirmed_requesters`; checks duplicate requester and remaining capacity before confirming. |
| User-facing output | `code/output.py` (`format_result`, `format_header`) & `code/main.py` | Formats `<STATUS>; <MESSAGE>; remaining=<N>` output lines and provides interactive and `--csv` CLI runners. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
python main.py
python main.py --csv test_cases.csv
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

> **TODO(HUMAN):** Run `python main.py --csv test_cases.csv` (and optionally `python main.py`) inside `sis-06/code/`, capture a real terminal screenshot saved as `sis-06/evidence/code-demo.png`, and replace the pending note below with what your screenshot shows.

Pending student screenshot capture (`evidence/code-demo.png`): will show the terminal run of `python main.py --csv test_cases.csv` executing `T1–T10` on the Python ClubSeat CLI.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | decision | Student chose `Python` (code-based), `Google Sheets` (low-code), and the simplest 1–4 seat reservation feature, restricted strictly to the §2.3 contract. | Keep the comparison fair, minimal, and free of unrequested scope creep. |
| 2 | prompt | Student asked `Antigravity` (`Gemini 4 Hydrogen (High)`) to implement Python `ClubSeat` in `sis-06/code/` with separated validation/logic/output, `code/README.md`, and run `T1–T10`. | Produce a modular code-based implementation matching §2.3 and verify it against the pre-written test suite. |
| 3 | edit | Separated CLI parsing (`code/main.py`) from output formatting (`code/output.py`) and added `code/test_cases.csv` for deterministic batch execution of `T1–T10`. | Keep `output.py` focused on formatting while making `T1–T10` repeatable from a single command. |
| 4 | decision | Student kept screenshot capture (`evidence/code-*.png`) and Google Sheets creation (`Task 3`) manual rather than automated. | Ensure all visual evidence and low-code runs come from real human execution. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| |                |
| --- |----------------|
| Platform | appsmith.com   |
| Plan (`free` and its name) | free Community |
| Built-in AI used? (`no` / `yes`: what it generated) | no             |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) |                |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `requester="Amina", seats=2` (start `remaining=10`) | `CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8` | `CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8` | PASS | | |
| T2 | boundary | `requester="Timur", seats=1` (min valid seats; `remaining=8`) | `CONFIRMED; CONFIRMED: Reserved 1 seat(s) for Timur; remaining=7` | `CONFIRMED; CONFIRMED: Reserved 1 seat(s) for Timur; remaining=7` | PASS | | |
| T3 | boundary | `requester="Dana", seats=4` (max valid seats; `remaining=7`) | `CONFIRMED; CONFIRMED: Reserved 4 seat(s) for Dana; remaining=3` | `CONFIRMED; CONFIRMED: Reserved 4 seat(s) for Dana; remaining=3` | PASS | | |
| T4 | boundary | `requester="Erbol", seats=0` (one below min; `remaining=3`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | PASS | | |
| T5 | boundary | `requester="Miras", seats=5` (one above max; `remaining=3`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | PASS | | |
| T6 | invalid | `requester="Sara", seats=2.5` (non-integer; `remaining=3`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | PASS | | |
| T7 | invalid | `requester="   ", seats=2` (blank after trim; `remaining=3`) | `INVALID; INVALID: Requester name is required; remaining=3` | `INVALID; INVALID: Requester name is required; remaining=3` | PASS | | |
| T8 | repeated | `requester="amina", seats=2` (duplicate of T1, case-insensitive; `remaining=3`) | `REJECTED; REJECTED: Duplicate reservation for requester; remaining=3` | `REJECTED; REJECTED: Duplicate reservation for requester; remaining=3` | PASS | | |
| T9 | error | `requester="Nurlan", seats=4` (exceeds `remaining=3`) | `REJECTED; REJECTED: Not enough seats remaining; remaining=3` | `REJECTED; REJECTED: Not enough seats remaining; remaining=3` | PASS | | |
| T10 | boundary | `requester="Nurlan", seats=3` (exact remaining capacity; `remaining=3`) | `CONFIRMED; CONFIRMED: Reserved 3 seat(s) for Nurlan; remaining=0` | `CONFIRMED; CONFIRMED: Reserved 3 seat(s) for Nurlan; remaining=0` | PASS | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
python main.py
python main.py --csv test_cases.csv
```

The answer, pasted unedited:

```text
python main.py
python main.py --csv test_cases.csv
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
python main.py
python main.py --csv test_cases.csv
```

The re-test (the real output, or the T-cases run again and their results):

```text
python main.py
python main.py --csv test_cases.csv
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
python main.py
python main.py --csv test_cases.csv
```

The re-test (the real output, or the T-cases run again and their results):

```text
python main.py
python main.py --csv test_cases.csv
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Antigravity, 2026-12-09 |
| Exact model | Gemini 4 Hydrogen (High) |
| Prompt (summary) | Asked assistant to complete Task 1 baseline/requirements/pre-implementation tests and build Python ClubSeat in `sis-06/code/` strictly from §2.3, separating validation, logic, and output, and running `T1–T10`. |
| Output I used | `sis-06/report.md` (§1, §2, §3, §5 pre-implementation & Python results), `sis-06/code/validation.py`, `sis-06/code/logic.py`, `sis-06/code/output.py`, `sis-06/code/main.py`, `sis-06/code/README.md`, `sis-06/code/test_cases.csv`. |
| Problems I found in it | Pipe characters (`\|`) inside §2.3 and §5 Markdown cells initially broke `check_sis.py` table column splitting; fixed by switching `output.py` separator to `; `. |
| Changes I made | Verified all rules strictly match §2.3 without extra features, switched `output.py` separator to `; `, re-ran `T1–T10`, and left screenshot `evidence/code-*.png` and Task 3 Google Sheets execution for manual completion. |
| Verification sources | Executed `python main.py --csv test_cases.csv`, interactive `python main.py` stdin test, and `python tests/check_sis.py`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
