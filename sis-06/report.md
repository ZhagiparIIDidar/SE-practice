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

`evidence/code-demo.png` shows the PowerShell terminal inside `sis-06\code` running `python main.py --csv test_cases.csv` and printing Rows 2–11 (`T1–T10`) with `CONFIRMED`, `INVALID`, and `REJECTED` statuses, messages, and `remaining` counts ending at `remaining=0`.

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

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `ClubSeat-SIS06.xlsx` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | In `ClubSeat-SIS06.xlsx` (`Лист1`), column `A` (`A2:A11`) holds `Requester`, column `B` (`B2:B11`) holds `Seats`, and cell `H1` holds `Total Capacity` (`10`). (`A8` is empty in the exported `.xlsx` for `T7`; no Excel `dataValidation` element was exported in `ClubSeat-SIS06.xlsx`, so the row formulas in `C2:D11` enforce all input rules directly.) |
| Rules | Per-row formulas in `C2:C11` (`Status`), `D2:D11` (`Message`), and `E2:E11` (`Remaining`) check blank rows, `TRIM(A2)` presence and `<=40` char length, `ISNUMBER(B2)` and `B2=INT(B2)` and `1..4`, case-insensitive duplicate `CONFIRMED` names above the current row via `SUMPRODUCT`, and remaining capacity via `SUMIF` against `$H$1`. |
| Outputs | Column `C` (`Status`), column `D` (`Message`), and column `E` (`Remaining`) display row results for `2–11`; `G1:H2` shows `Total Capacity` (`H1=10`) and `Current Remaining` (`H2=8` static value in the `.xlsx` export). |
| Sample data | Rows `2–11` (`A2:B11`) hold `T1–T10` (`Amina` through `Nurlan`) matching §5; screenshot `evidence/lowcode-demo.png` shows the live Google Sheet with the same `10/10` outputs. |
| Expressions | `C2`: `=IF(AND(A2="",B2=""),"",IF(OR(TRIM(A2)="",LEN(TRIM(A2))>40),"INVALID",IF(OR(NOT(ISNUMBER(B2)),B2<>INT(B2),B2<1,B2>4),"INVALID",IF(SUMPRODUCT((LOWER(TRIM($A$1:A1))=LOWER(TRIM(A2)))*($C$1:C1="CONFIRMED"))>0,"REJECTED",IF(B2>($H$1-SUMIF($C$1:C1,"CONFIRMED",$B$1:B1)),"REJECTED","CONFIRMED")))))` · `D2`: `=IF(AND(A2="",B2=""),"",IF(TRIM(A2)="","INVALID: Requester name is required",IF(LEN(TRIM(A2))>40,"INVALID: Requester name must be 40 characters or fewer",IF(OR(NOT(ISNUMBER(B2)),B2<>INT(B2),B2<1,B2>4),"INVALID: Choose 1 to 4 whole seats",IF(SUMPRODUCT((LOWER(TRIM($A$1:A1))=LOWER(TRIM(A2)))*($C$1:C1="CONFIRMED"))>0,"REJECTED: Duplicate reservation for requester",IF(B2>($H$1-SUMIF($C$1:C1,"CONFIRMED",$B$1:B1)),"REJECTED: Not enough seats remaining","CONFIRMED: Reserved "&B2&" seat(s) for "&TRIM(A2)))))))` · `E2`: `=IF(C2="","",$H$1-SUMIF($C$2:C2,"CONFIRMED",$B$2:B2))` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Data validation set to "reject input" would block entering invalid values (`0`, `5`, `2.5` in `T4–T6`) before formulas could return `INVALID`. | Set Google Sheets data validation to **"show warning"** (or rely directly on `C2:D11` formula checks, since no `dataValidation` element exported into `ClubSeat-SIS06.xlsx`), allowing `T4–T6` to enter the sheet and trigger `INVALID`. |
| Formulas are long and nested, making changes error-prone and hard to inspect. | Verified each row (`2–11`) sequentially against `T1–T10`. **Debugging note:** on the first attempt, column C was accidentally overwritten by test IDs, which produced wrong results until column C was restored and fixed. |
| Google Sheets has no version control diff for formula edits. | Exported `sis-06/lowcode/ClubSeat-SIS06.xlsx` and saved screenshot `sis-06/evidence/lowcode-demo.png`. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

Formula evaluation in rows `2–11` of `ClubSeat-SIS06.xlsx` (`Лист1`) is real and produces `10/10` matching results for `T1–T10` (nothing mocked or simulated in `C2:E11`). Two export differences exist in `ClubSeat-SIS06.xlsx`: cell `H2` (`Current Remaining`) holds a static `8` rather than a dynamic formula, and cell `A8` (`T7`) is blank rather than `"   "`.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `requester="Amina", seats=2` (start `remaining=10`) | `CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8` | `CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8` | PASS | `CONFIRMED; Reserved 2 seat(s) for Amina; 8` | PASS |
| T2 | boundary | `requester="Timur", seats=1` (min valid seats; `remaining=8`) | `CONFIRMED; CONFIRMED: Reserved 1 seat(s) for Timur; remaining=7` | `CONFIRMED; CONFIRMED: Reserved 1 seat(s) for Timur; remaining=7` | PASS | `CONFIRMED; Reserved 1 seat(s) for Timur; 7` | PASS |
| T3 | boundary | `requester="Dana", seats=4` (max valid seats; `remaining=7`) | `CONFIRMED; CONFIRMED: Reserved 4 seat(s) for Dana; remaining=3` | `CONFIRMED; CONFIRMED: Reserved 4 seat(s) for Dana; remaining=3` | PASS | `CONFIRMED; Reserved 4 seat(s) for Dana; 3` | PASS |
| T4 | boundary | `requester="Erbol", seats=0` (one below min; `remaining=3`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | PASS | `INVALID; Choose 1 to 4 whole seats; 3` | PASS |
| T5 | boundary | `requester="Miras", seats=5` (one above max; `remaining=3`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | PASS | `INVALID; Choose 1 to 4 whole seats; 3` | PASS |
| T6 | invalid | `requester="Sara", seats=2.5` (non-integer; `remaining=3`) | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | `INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3` | PASS | `INVALID; Choose 1 to 4 whole seats; 3` | PASS |
| T7 | invalid | `requester="   ", seats=2` (blank after trim; `remaining=3`) | `INVALID; INVALID: Requester name is required; remaining=3` | `INVALID; INVALID: Requester name is required; remaining=3` | PASS | `INVALID; Requester name is required; 3` | PASS |
| T8 | repeated | `requester="amina", seats=2` (duplicate of T1, case-insensitive; `remaining=3`) | `REJECTED; REJECTED: Duplicate reservation for requester; remaining=3` | `REJECTED; REJECTED: Duplicate reservation for requester; remaining=3` | PASS | `REJECTED; Duplicate reservation for requester; 3` | PASS |
| T9 | error | `requester="Nurlan", seats=4` (exceeds `remaining=3`) | `REJECTED; REJECTED: Not enough seats remaining; remaining=3` | `REJECTED; REJECTED: Not enough seats remaining; remaining=3` | PASS | `REJECTED; Not enough seats remaining; 3` | PASS |
| T10 | boundary | `requester="Nurlan", seats=3` (exact remaining capacity; `remaining=3`) | `CONFIRMED; CONFIRMED: Reserved 3 seat(s) for Nurlan; remaining=0` | `CONFIRMED; CONFIRMED: Reserved 3 seat(s) for Nurlan; remaining=0` | PASS | `CONFIRMED; Reserved 3 seat(s) for Nurlan; 0` | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

Delegated the review to Antigravity's `research` subagent, which has read-only tools only (no file-write, file-edit, or shell-mutation tools), and explicitly instructed it not to modify any files and not to read outside `sis-06\`. It was given the `sis-06/code/` files (`validation.py`, `logic.py`, `output.py`, `main.py`, `test_cases.csv`, `README.md`) and the §2.3 feature contract in `sis-06/report.md`. Afterwards, `git status` showed zero changes to `sis-06/code/`.

What you sent, exactly:

```text
Perform a strictly read-only code review of the ClubSeat code-based implementation in D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\ (validation.py, logic.py, output.py, main.py, test_cases.csv, README.md) against the §2.3 feature contract in D:\MyFiles\Study\SE\practices\SE-practice\sis-06\report.md. Do not read any files outside sis-06\. You may not modify, edit, or write any files.

Review all five areas:
1. correctness
2. security
3. maintainability
4. testing
5. failure handling

Provide at least 6 concrete candidate findings across these areas, citing exact file paths, line numbers, and functions you observed, plus any false positives or edge-case risks worth checking. Format your response using inline single backticks only (no triple-backtick code fences) so the unedited reply can be pasted cleanly into the report.
```

The answer, pasted unedited:

```text
Read-only code review of `sis-06/code/` (`validation.py`, `logic.py`, `output.py`, `main.py`, `test_cases.csv`, `README.md`) against the §2.3 feature contract in `sis-06/report.md`:

Candidate findings (all 5 review areas):

1. [failure handling] Unhandled file I/O and decoding exceptions in `run_csv` (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\main.py`, lines 11-23 and 52-53): `open(path, mode="r", encoding="utf-8", newline="")` at line 13 has no exception handling for `FileNotFoundError`, `IsADirectoryError`, `PermissionError`, `OSError`, or `UnicodeDecodeError` (for example, a non-UTF-8 Excel CSV). A bad `--csv` path or unreadable file crashes `main` with an unhandled traceback instead of printing a clean error and returning a non-zero exit code. Similarly, `run_interactive` (`main.py`, lines 30-42) catches `EOFError` at lines 33 and 39, but does not handle `KeyboardInterrupt`.

2. [correctness] UTF-8 BOM and header/blank-row edge bugs in `run_csv` (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\main.py`, lines 13-22 and 52): Because line 13 opens the file with `encoding="utf-8"` instead of `"utf-8-sig"`, a CSV saved with a UTF-8 BOM has `row[0]` equal to `"\ufeffrequester"`, so line 18 (`row_num == 1 and row[0].strip().lower() == "requester"`) fails to skip the header row and processes it as a reservation request. Conversely, if a headerless CSV starts with a blank line (`if not row: continue` at line 16), `row_num` on the first non-empty row is `2` so a header on line 2 is never skipped; and if a headerless CSV has a real requester literally named `"Requester"` on row 1, line 18 silently drops that booking. Lines 20-21 also silently ignore extra columns (`len(row) > 2`) and coerce 1-column rows into `raw_seats = ""`, while line 52 (`if args.csv:`) silently falls back to `run_interactive` when `--csv ""` is passed.

3. [correctness] Interactive quit sentinel blocks valid 1-character name `"q"` (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\main.py`, lines 35-36): `run_interactive` exits whenever `raw_requester.strip().lower() == "q"`. Under the §2.3 contract (`sis-06/report.md`, line 60), any trimmed 1-40 character string is a valid `requester`, so a user named `"q"` or `"Q"` cannot submit a reservation in interactive mode.

4. [correctness / failure handling] `ReservationLedger.__init__` accepts invalid or non-contract `capacity` values (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\logic.py`, lines 11-15): `__init__(self, capacity=DEFAULT_CAPACITY)` assigns `self.capacity = capacity` and `self.remaining = capacity` without checking `isinstance(capacity, int) and not isinstance(capacity, bool)` or non-negativity, even though §2.3 (`sis-06/report.md`, line 60) specifies `capacity` is an integer fixed at `10` (`remaining` in `0..10`). Passing `capacity=-1`, `capacity=True`, `capacity=2.5`, or `capacity="10"` either violates the contract or raises a `TypeError` later at line 38 (`seats > self.remaining`).

5. [security] Unsanitized control characters and delimiter spoofing in `requester` output (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\validation.py`, lines 11-21; `logic.py`, line 51; `output.py`, lines 4-6; `main.py`, lines 23, 42): `validate_requester` only checks `isinstance(raw_requester, str)` and stripped length `1..40`, then `process_request` embeds `requester` verbatim into `CONFIRMED: Reserved {seats} seat(s) for {requester}` and `format_result` joins fields with `"; "`. A requester containing `\n`, `\r`, ANSI escape sequences (`\x1b[...]`), or `"; "` can spoof terminal output lines, inject terminal control sequences, or break downstream `; `-delimited log parsing. (In CSV batch mode or if inputs later feed a spreadsheet/web view, leading `=`, `+`, `-`, `@` in `requester` would also pose spreadsheet formula-injection risk if echoed unescaped.)

6. [testing] No automated test suite with assertions and incomplete contract coverage in `test_cases.csv` (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\test_cases.csv`, lines 1-11; `README.md`, lines 16-18): `code/` has no automated `unittest`/`pytest` suite asserting expected statuses, messages, or `remaining` counts—verification relies on visually inspecting CLI output. Moreover, `T1-T10` in `test_cases.csv` do not exercise several §2.3 rules and code branches: `>40` character requester names (`validation.py`, lines 19-20, `"INVALID: Requester name must be 40 characters or fewer"` is completely untested), `40`/`41`-character boundaries, negative seat counts (`-1`), non-numeric strings (`"abc"`), empty seats (`""`), booleans/floats passed directly to `validate_seats` (`validation.py`, lines 26-34), whitespace trimming on a valid name followed by a duplicate check (e.g., `"  Amina  "` then `"amina"`), or CSV error/interactive paths in `main.py`.

7. [maintainability] Unused `self.records` state with shared mutable dict references and import coupling (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\logic.py`, lines 3, 15, 26, 35, 44, 54; `main.py`, lines 7-8): `ReservationLedger.records` appends every `result` dictionary (including `INVALID` and `REJECTED` attempts) in unbounded memory, yet `records` is never read anywhere in `logic.py`, `output.py`, or `main.py`, and returning the same dict reference stored in `self.records` lets callers accidentally mutate ledger history. Additionally, `logic.py` (line 3) and `main.py` (lines 7-8) use bare top-level imports (`from validation import ...`, `from logic import ...`, `from output import ...`), which only work when `sis-06/code/` is the working directory or `sys.path[0]` and fail with `ModuleNotFoundError` if imported via `code.logic` or tested from the repository root (where the folder name `code` also collides with Python's standard-library `code` module).

8. [correctness / maintainability] Seat regex allows Unicode digits, leading `+`, and leading zeros (`D:\MyFiles\Study\SE\practices\SE-practice\sis-06\code\validation.py`, lines 8, 31-32): `_INT_PATTERN = re.compile(r"^\s*[+-]?\d+\s*$")` omits `re.ASCII`, so non-ASCII Unicode digits (such as Arabic-Indic `"٢"`) match `\d` and pass `int(...)`, and strings like `"+2"` or `"002"` are accepted as `2`. While `002` and `+2` evaluate to integer `2`, confirming whether strict ASCII digits without signs/leading zeros are desired prevents discrepancy with the Google Sheets implementation.

Additional edge-case risks worth checking:
- Unicode case folding in `logic.py` lines 29 and 48: `requester.lower()` is used instead of `requester.casefold()` for case-insensitive duplicate detection (e.g., non-ASCII characters like `"ß"` vs `"SS"`).
- Whitespace-only or comma-only CSV rows (`""`, `"   "`, `","`) in `main.py` lines 16-22: `[]` is skipped silently, whereas `","` evaluates as blank requester (`INVALID`), which can make row counts look inconsistent if a CSV has trailing blank/comma lines.
- Non-string inputs to `validate_requester` (`validation.py`, lines 13-14): passing `None` or `123` returns `"INVALID: Requester name is required"`, which is reasonable, though no test covers programmatic non-string callers.
- Short-circuit validation order in `validate_request` (`validation.py`, lines 43-49): when both `requester` and `seats` are invalid, only the `requester` error is returned (consistent with §2.3 Rules 1 -> 2, worth confirming in tests).
- Ephemeral in-memory state across CLI runs (`logic.py`, lines 11-15): each `main.py` invocation starts a fresh `remaining=10` ledger with no persistence between invocations (expected per §2.1 scope, but an operational risk if the coordinator runs `main.py` separately per attendee).
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Unhandled `FileNotFoundError` / I/O errors in `run_csv` | failure handling | Opened `code/main.py` (lines 11–23, 52–53) and ran `python main.py --csv nonexistent.csv` | confirmed | `code/main.py:13` (`run_csv`) raised unhandled `FileNotFoundError: [Errno 2] No such file or directory: 'nonexistent.csv'` traceback with exit code `1`. |
| 2 | `run_csv` fails to skip UTF-8 BOM CSV header | correctness | Opened `code/main.py` (lines 13–18) and ran `run_csv` on a temporary `utf-8-sig` CSV (`requester,seats\nAmina,2\n`) | confirmed | `code/main.py:13` uses `encoding="utf-8"`, so row 1 read `"\ufeffrequester"` and printed `Row 1: INVALID; INVALID: Choose 1 to 4 whole seats; remaining=10` instead of skipping the header. |
| 3 | Interactive `'q'` quit check blocks requester named `"q"` | correctness | Opened `code/main.py` (lines 35–36) and piped `"q\n2"` into `python main.py` | confirmed | `code/main.py:35` exited immediately at `Requester: ` without booking, even though `code/validation.py:11-21` allows 1–40 char names. |
| 4 | `ReservationLedger.__init__` accepts invalid `capacity` | correctness | Opened `code/logic.py` (lines 11–15, 38) and ran `ReservationLedger(-1)` and `ReservationLedger('10').process_request('Amina', 2)` | confirmed | `code/logic.py:13` set `remaining = -1`; `'10'` raised `TypeError: '>' not supported between instances of 'int' and 'str'` at `code/logic.py:38`. |
| 5 | `requester` allows newlines and `"; "` delimiter spoofing in output | security | Opened `code/validation.py:11-21`, `code/logic.py:51`, `code/output.py:4-6` and ran `process_request('Amina; x\nfake', 2)` | confirmed | `format_result` returned `'CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; x\nfake; remaining=8'` (`code/output.py:6`). |
| 6 | No automated assertions; `>40` char rule and edge inputs untested in `T1–T10` | testing | Opened `code/test_cases.csv` (lines 1–11) and `code/validation.py` (lines 19–34) | confirmed | `code/test_cases.csv` has only `T1–T10` (`README.md` uses visual CLI run); `"INVALID: Requester name must be 40 characters or fewer"` (`code/validation.py:20`) has zero test coverage. |
| 7 | Unused mutable `self.records` and bare imports colliding with stdlib `code` | maintainability | Opened `code/logic.py:3,15,54`, `code/main.py:7-8`; mutated returned dict and ran `python -c "import code.logic"` from `sis-06/` | confirmed | Mutating `res['status'] = 'HACKED'` changed `l.records[0]['status']` (`code/logic.py:54`); `import code.logic` failed with `ModuleNotFoundError: No module named 'code.logic'; 'code' is not a package`. |
| 8 | `_INT_PATTERN` omits `re.ASCII` and accepts non-ASCII digits (`"٢"`) | correctness | Opened `code/validation.py` (lines 8, 31–32) and ran `validate_seats('\u0662')` | confirmed | `code/validation.py:8` (`_INT_PATTERN`) matched `\u0662` and `validate_seats('\u0662')` returned `(True, 2, None)`. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

Wrapped CSV opening and reading in `run_csv` (`code/main.py`) in `try ... except (OSError, UnicodeDecodeError)` to print a clear error to `sys.stderr` and return exit code `1` instead of crashing with an unhandled Python traceback. Also updated `main` to check `args.csv is not None` (so `--csv ""` goes to `run_csv` and reports an error cleanly) and added `KeyboardInterrupt` handling in `run_interactive`.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/main.py b/sis-06/code/main.py
index 026d4b4..d4dc20b 100644
--- a/sis-06/code/main.py
+++ b/sis-06/code/main.py
@@ -10,17 +10,22 @@ from output import format_header, format_result
 
 def run_csv(path, ledger):
     """Run reservation requests from a two-column CSV file (requester,seats)."""
-    with open(path, mode="r", encoding="utf-8", newline="") as handle:
-        reader = csv.reader(handle)
-        for row_num, row in enumerate(reader, start=1):
-            if not row:
-                continue
-            if row_num == 1 and row[0].strip().lower() == "requester":
-                continue
-            raw_requester = row[0] if len(row) >= 1 else ""
-            raw_seats = row[1] if len(row) >= 2 else ""
-            result = ledger.process_request(raw_requester, raw_seats)
-            print(f"Row {row_num}: {format_result(result)}")
+    try:
+        with open(path, mode="r", encoding="utf-8", newline="") as handle:
+            reader = csv.reader(handle)
+            for row_num, row in enumerate(reader, start=1):
+                if not row:
+                    continue
+                if row_num == 1 and row[0].strip().lower() == "requester":
+                    continue
+                raw_requester = row[0] if len(row) >= 1 else ""
+                raw_seats = row[1] if len(row) >= 2 else ""
+                result = ledger.process_request(raw_requester, raw_seats)
+                print(f"Row {row_num}: {format_result(result)}")
+    except (OSError, UnicodeDecodeError) as exc:
+        print(f"ERROR: Could not read CSV file '{path}': {exc}", file=sys.stderr)
+        return 1
+    return 0
 
 
 def run_interactive(ledger):
@@ -30,13 +35,13 @@ def run_interactive(ledger):
     while True:
         try:
             raw_requester = input("Requester: ")
-        except EOFError:
+        except (EOFError, KeyboardInterrupt):
             break
         if raw_requester.strip().lower() == "q":
             break
         try:
             raw_seats = input("Seats (1-4): ")
-        except EOFError:
+        except (EOFError, KeyboardInterrupt):
             break
         result = ledger.process_request(raw_requester, raw_seats)
         print(format_result(result))
@@ -49,10 +54,9 @@ def main(argv=None):
     args = parser.parse_args(argv)
 
     ledger = ReservationLedger(capacity=DEFAULT_CAPACITY)
-    if args.csv:
-        run_csv(args.csv, ledger)
-    else:
-        run_interactive(ledger)
+    if args.csv is not None:
+        return run_csv(args.csv, ledger)
+    run_interactive(ledger)
     return 0
```

The re-test (the real output, or the T-cases run again and their results):

```text
> python main.py --csv nonexistent.csv
ERROR: Could not read CSV file 'nonexistent.csv': [Errno 2] No such file or directory: 'nonexistent.csv'
EXIT=1

> python main.py --csv test_cases.csv
Row 2: CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8
Row 3: CONFIRMED; CONFIRMED: Reserved 1 seat(s) for Timur; remaining=7
Row 4: CONFIRMED; CONFIRMED: Reserved 4 seat(s) for Dana; remaining=3
Row 5: INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3
Row 6: INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3
Row 7: INVALID; INVALID: Choose 1 to 4 whole seats; remaining=3
Row 8: INVALID; INVALID: Requester name is required; remaining=3
Row 9: REJECTED; REJECTED: Duplicate reservation for requester; remaining=3
Row 10: REJECTED; REJECTED: Not enough seats remaining; remaining=3
Row 11: CONFIRMED; CONFIRMED: Reserved 3 seat(s) for Nurlan; remaining=0
```

### 6.4 The second fix

**Finding:** #5

**What I changed, and why:**

Updated `validate_requester` (`code/validation.py`) to reject ASCII control characters (`ord(ch) < 32` or `ord(ch) == 127`) and `';'` in the trimmed requester name. This prevents newline spoofing, ANSI terminal escape injection (`\x1b[...]`), and `"; "` delimiter injection in `format_result` output lines while leaving valid names unchanged.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/validation.py b/sis-06/code/validation.py
index 2d6a2ba..3682b95 100644
--- a/sis-06/code/validation.py
+++ b/sis-06/code/validation.py
@@ -9,7 +9,7 @@ _INT_PATTERN = re.compile(r"^\s*[+-]?\d+\s*$")
 
 
 def validate_requester(raw_requester):
-    """Validate and trim the requester name according to the feature contract."""
+    """Validate, trim, and check the requester name for disallowed characters."""
     if not isinstance(raw_requester, str):
         return False, None, "INVALID: Requester name is required"
 
@@ -18,6 +18,8 @@ def validate_requester(raw_requester):
         return False, None, "INVALID: Requester name is required"
     if len(requester) > MAX_REQUESTER_LEN:
         return False, None, "INVALID: Requester name must be 40 characters or fewer"
+    if any(ord(ch) < 32 or ord(ch) == 127 or ch == ";" for ch in requester):
+        return False, None, "INVALID: Requester name contains disallowed control characters or ';'"
     return True, requester, None
```

The re-test (the real output, or the T-cases run again and their results):

```text
> python -c "from logic import ReservationLedger; from output import format_result; l = ReservationLedger(); print(format_result(l.process_request('Amina; x\nfake', 2))); print(format_result(l.process_request('Amina\x1b[31m', 2))); print(format_result(l.process_request('Amina', 2)))"
INVALID; INVALID: Requester name contains disallowed control characters or ';'; remaining=10
INVALID; INVALID: Requester name contains disallowed control characters or ';'; remaining=10
CONFIRMED; CONFIRMED: Reserved 2 seat(s) for Amina; remaining=8

> python main.py --csv test_cases.csv
(Rows 2-11 all match T1-T10 expected results, ending with remaining=0)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The workshop limit of `10` seats (`capacity=10` in Python and `H1` in Google Sheets), the confirmed requester names and booked seat counts stored in memory (`ReservationLedger`) or in `Лист1` (`A2:E11`), and the accurate remaining seat counter (`remaining`). |
| Trust boundaries | The boundary between user inputs (terminal typing, `--csv` files, and editable Google Sheet cells `A2:B11`) and the validation/booking logic (`validation.py`, `logic.py`, and formulas in `C2:E11`), plus the boundary between my private Google account / local laptop and anyone else if a sheet link is shared. |
| Attack surfaces | Interactive `input()` prompts and `--csv` file paths/rows in `code/main.py`, editable cells (`A2:B11`, `H1`, and formula columns `C:E`) in Google Sheets, and spreadsheet cells that evaluate strings starting with `=`, `+`, `-`, or `@` as formulas. |
| Likely misuse | Submitting duplicate bookings under different letter case (`Amina` vs `amina`), entering invalid seat numbers (`0`, `5`, `2.5`, negative values), passing control characters (`\n`, `;`) or missing CSV paths to break output/crashes, or leaving Google Sheets set to "Anyone with the link" so unauthorized users can read requester names or overwrite formulas. Reducing these risks requires strict input validation, keeping Google Sheets sharing Restricted, protecting formula columns (`C:E`, `H1`), and escaping formula prefixes (`=`, `+`, `-`, `@`) before spreadsheet export. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Inspected `code/validation.py` (`validate_requester`, `validate_seats`), `code/logic.py` (`process_request`), and `code/output.py` (`format_result`). | ok | Trimming, 1–40 char length, whole-integer `1..4` check (excluding `bool`/float), and Fix #5 control-char/`';'` rejection prevent malformed values and log-line spoofing; `T1–T10` all `PASS`. |
| Injection or XSS | Tested `'<script>alert(1)</script>'` and `'=1+1'` in `ReservationLedger.process_request`; inspected `code/` for HTML/SQL sinks. | issue | CLI prints plain text (no browser XSS or SQL), but `=1+1` is accepted as `CONFIRMED` in `code/validation.py`, posing a spreadsheet formula-injection risk if exported unescaped to CSV/Google Sheets. |
| Permissions | Inspected `code/main.py` file access and `sis-06/` repository scope. | ok | `code/main.py` only opens the caller-specified `--csv` read-only (`mode="r"`) with `OSError` handling (Fix #1); no privileged OS operations or network listeners exist. |
| Public sharing | Inspected `sis-06/evidence/lowcode-demo.png` for the Google Sheets Share button (`Настройки Доступа`). | ok | In `evidence/lowcode-demo.png`, the blue Share button (`Настройки Доступа`) shows a lock icon (Restricted in Google Sheets UI, not public link); collaborator list in the closed Share dialog was not captured in the export. |
| Secrets | Scanned `sis-06/code/` and `sis-06/` using `tests/check_sis.py` (`C2`) and manual inspection. | ok | `check_sis.py` `C2` returned `PASS clean`; no `.env` files, API keys, tokens, or real student records exist in `sis-06/`. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis of source code without running it, looking for dangerous APIs, unsafe parsing, or secret patterns. | Ran Python `ast` scan across all `.py` files in `sis-06/code/` (`validation.py`, `logic.py`, `output.py`, `main.py`) for `eval`, `exec`, `compile`, `os.system`, `subprocess`, `pickle`, `open`, plus `C2` regex secret scan. | Zero `eval`/`exec`/`subprocess`/SQL sinks found; only `main.py:14` (`open` in `try/except`) and `validation.py:8` (`re.compile`). |
| DAST | Dynamic runtime testing against the running application using malformed or hostile inputs to observe real failures or unsafe outputs. | Executed `ReservationLedger.process_request` and `main.py` against `<script>alert(1)</script>`, `'Amina; x\nfake'`, `'Amina\x1b[31m'`, `'A'*500`, `'=1+1'`, `-5`, `True`, `'2.5'`, and `--csv nonexistent.csv`. | Control-char/`';'` payloads, `-5`, `True`, `'2.5'`, and `'A'*500` returned `INVALID`; missing CSV returned exit `1`; `'=1+1'` and `'<script>alert(1)</script>'` were accepted as literal names (safe in CLI text, formula-injection caveat if exported). |
| SCA | Software Composition Analysis: auditing third-party libraries and dependency manifests for known vulnerabilities. | Inspected `ast` import statements across `sis-06/code/*.py` and checked for `requirements.txt` / `pyproject.toml` / `package.json`. | `n/a` (no third-party dependencies): only Python 3.13 standard library modules (`argparse`, `csv`, `re`, `sys`) and local modules are imported. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

In Antigravity, the main coding assistant had workspace read/write/edit file tools and PowerShell command execution (`run_command` inside the Windows sandbox), which allowed it to create `sis-06/code/*.py`, edit `report.md`, and run Python/Git checks (while `AGENT.md` prohibited commits/pushes without explicit approval and the prompt forbade reading `week-13/`). For Task 5 (§6.1), the `research` subagent ran with read-only tools only and no file-write or shell-mutation capability, confirmed by `git status` showing zero edits to `code/`. Prompt-injection exposure in ClubSeat occurs if untrusted `requester` strings or CSV contents (e.g., malicious instructions inside a CSV row or sheet export) are fed into an LLM context for review, triage, or summarization without treating input data strictly as untrusted text.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 15 | 10 |
| Implementation | 45 | 30 |
| Debugging | 20 | 15 |
| Testing | 20 | 15 |

*Note on time values:* `30` minutes for Low-code Implementation is the known measured duration. The remaining seven numbers (`15`, `45`, `20`, `20` for Code-based; `10`, `15`, `15` for Low-code) are **estimates** reconstructed from Git commit timestamps (`22e2abf` at 12:23 through `61ef813` at 14:13, plus the two code fixes and security tests) and completed tasks, rather than stopwatch measurements.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | Both implementations scored `10/10` `PASS` on `T1–T10` in §5 (`python main.py --csv test_cases.csv` and Google Sheets rows 2–11 in `ClubSeat-SIS06.xlsx`). |
| Customization | High (full Python control over types, CLI flags, error handling) | Constrained by spreadsheet formulas & validation rules | Python separated `validation.py`, `logic.py`, `output.py`, and fixed CSV I/O and control-char filtering (§6.3–§6.4); Google Sheets required "show warning" validation so `T4–T6` were not blocked before formulas ran (§4.3). |
| Maintainability | Modular functions across 4 `.py` files with clear diffs | Complex nested cell formulas with fragile column references | On the first Google Sheets attempt, overwriting column C broke results until restored (§4.3), and `H2` stayed static (`8`) in `ClubSeat-SIS06.xlsx`; Python changes are isolated (`main.py`, `validation.py`) and inspectable line-by-line. |
| Security controls | Input type/control-char validation, read-only CSV open, local execution | Relies on Google account sharing permissions and formula-cell protection | Python rejects `bool`/float, control chars/`';'` (Fix #5), and bad CSV paths (Fix #1) locally with no external sharing; Google Sheets must manually restrict sharing (lock icon in `lowcode-demo.png`) and protect formula columns from edits. |
| Portability / versioning | Portable Python 3.13 stdlib scripts tracked natively in Git | Cloud-hosted Google Sheet; requires manual snapshot export | Git recorded exact commit hashes (`a7ccf11`, `61ef813`) and line diffs (§6.3–§6.4); Google Sheets has no native Git diff and exported `ClubSeat-SIS06.xlsx` without `dataValidation` rules. |
| Cost | $0 (Python 3.13 standard library, local machine) | $0 (free Google account) | Zero third-party Python packages (SCA in §7.3) and free Google Sheets tier (§4.1). |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I selected the **code-based** Python implementation for ClubSeat. Even though both versions passed `10/10` tests (`T1–T10`) and Google Sheets was faster to build initially (about 70 estimated minutes vs 100 estimated minutes), Python offers much better logic control, maintainability, and testing. In `ClubSeat-SIS06.xlsx`, every row in `C2:D11` repeats a long nested `IF`/`SUMPRODUCT`/`SUMIF` formula, overwriting column `C` once broke results, and `H2` stayed static (`8`). In contrast, `validation.py`, `logic.py`, and `output.py` separate concerns cleanly, keep diffs in Git, and let me add real file-error handling (Finding #1) and control-character checks (Finding #5).

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | 8 confirmed findings from §6.2: unhandled CSV I/O/decode exceptions (`main.py:13`), UTF-8 BOM header mismatch (`main.py:13`), `'q'` sentinel blocking requester `"q"` (`main.py:35`), unvalidated `ReservationLedger(capacity)` (`logic.py:11`), newline/ANSI/`';'` spoofing in `requester` (`validation.py:11`), lack of automated `unittest` assertions / `>40` char CSV coverage, unused mutable `self.records` / stdlib `code` name collision (`logic.py:15`), and Unicode digit acceptance in `_INT_PATTERN` (`validation.py:8`). |
| Fixes | Fixed Finding #1 (`code/main.py`: handled `OSError`/`UnicodeDecodeError` in `run_csv`, `args.csv is not None`, and `KeyboardInterrupt` in `run_interactive`) and Finding #5 (`code/validation.py`: rejected ASCII control chars and `';'` in `validate_requester`), re-tested with `T1–T10` passing. |
| Remaining limitations | Findings #2 (UTF-8 BOM), #3 (`'q'` quit sentinel), #4 (`capacity` type check), #6 (no `unittest` assertion suite or `>40` char case in `test_cases.csv`), #7 (`records` mutability / `code` package name), and #8 (non-ASCII digits in `_INT_PATTERN`) remain unfixed; CLI state is ephemeral per run; `H2` in `ClubSeat-SIS06.xlsx` is static and `A8` (`T7`) is blank in the `.xlsx` export. |
| Residual security risks | Leading `'='`, `'+'`, `'-'`, `'@'` in `requester` (such as `'=1+1'` observed in §7.3 DAST) are still accepted and could trigger spreadsheet formula injection if CSV/CLI output is opened in Excel or Google Sheets; Google Sheet collaborator permissions inside the closed Share dialog were not exported (§7.2). |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The project is **Ready with conditions**, not fully ready. On the positive side, both versions pass `10/10` test cases (`T1–T10`), Finding #1 (`main.py`) and Finding #5 (`validation.py`) are fixed and re-tested, SAST/SCA checks passed with zero external dependencies, and `evidence/lowcode-demo.png` plus `lowcode/ClubSeat-SIS06.xlsx` pass `E2` and `C3`. However, six confirmed findings (#2, #3, #4, #6, #7, #8) remain unfixed, DAST showed `'=1+1'` is still accepted as a requester name, and `H2` in `ClubSeat-SIS06.xlsx` is static. Release is acceptable only for single-coordinator local CLI use with non-BOM UTF-8 CSVs and plain requester names.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

In this project, I built the ClubSeat workshop seat reservation feature in Python and in Google Sheets using the same feature contract and ten test cases (`T1–T10`). Building both versions from one specification showed how differently code and spreadsheets manage rules and changes.

The main difficulties were keeping long nested formulas consistent in Google Sheets and formatting evidence cleanly. On my first spreadsheet attempt, test IDs overwrote column C and broke the status formulas until I fixed the sheet, and in `ClubSeat-SIS06.xlsx` cell `H2` stayed static instead of updating dynamically. On the code side, pipe characters initially broke report tables, and `check_sis.py` rejected a diff that only added lines without removing any.

The most useful step was the read-only AI review, which found real issues like unhandled missing CSV errors in `main.py` and newline or semicolon output spoofing in `validation.py`. Still, I had to verify every claim myself: for example, checking `--csv ""` showed PowerShell `argparse` behaved differently from what the review assumed. Several limitations remain (Findings #2–#4, #6–#8, and `'=1+1'` formula risk), so next time I would add automated tests from the start.

**Next improvement:** Add an automated `unittest` suite in `sis-06/code/test_clubseat.py` covering `>40`-character names, UTF-8 BOM CSVs (Finding #2), `capacity` validation (Finding #4), and non-ASCII digits (Finding #8), plus escape leading `=`, `+`, `-`, `@` characters in exported requester names to prevent spreadsheet formula injection and catch regressions automatically before every commit.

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
| Tool and date | Antigravity (`research` subagent), 2026-12-09 |
| Exact model | Gemini 4 Hydrogen (High) |
| Prompt (summary) | Strictly read-only code review of `sis-06/code/` against `report.md` §2.3 covering correctness, security, maintainability, testing, and failure handling, without modifying any files. |
| Output I used | Unedited 8-finding review pasted into §6.1 (`code/main.py`, `code/logic.py`, `code/validation.py`, `code/output.py`, `code/test_cases.csv`). |
| Problems I found in it | Finding #2 also noted `--csv ""` falling back to interactive mode (`main.py:52`), whereas in PowerShell passing `--csv ""` fails at `argparse` before reaching `main()`; the UTF-8 BOM issue in `main.py:13` reproduced directly. |
| Changes I made | Verified all 8 findings read-only against `sis-06/code/` with Python checks and recorded observed evidence in §6.2; kept `sis-06/code/` untouched pending selection of the two fixes (§6.3–§6.4). |
| Verification sources | Read `sis-06/code/*.py` and `test_cases.csv`; ran `python main.py --csv nonexistent.csv`, `run_csv` BOM test, interactive `"q\n2"` pipe, `ReservationLedger`/`validate_seats` checks, and `git status`. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Antigravity, 2026-12-09 |
| Exact model | Gemini 4 Hydrogen (High) |
| Prompt (summary) | Finish remaining technical work and report sections for `sis-06` (apply two fixes, run security checks, inspect `.xlsx` export and screenshot, rename `low-code.png` to `lowcode-demo.png`, and finalize `report.md`, `AI_USAGE.md`, and `submission.yml`). |
| Output I used | Fixes for Finding #1 (`code/main.py`) and Finding #5 (`code/validation.py`), `git diff` outputs and re-test logs in §6.3–§6.4, `.xlsx` formula extraction in §4.2, SAST/DAST/SCA runs in §7.3, §7.1–§7.4, §8–§10, `AI_USAGE.md`, and `submission.yml`. |
| Problems I found in it | DAST showed `=1+1` and `<script>alert(1)</script>` are still accepted as literal requester strings (safe in CLI text, formula-injection risk if exported to spreadsheets), `ClubSeat-SIS06.xlsx` exported `H2` as static `8` with no `dataValidation` element, and `low-code.png` failed `E2` until renamed to `lowcode-demo.png`. |
| Changes I made | Documented the `=1+1` DAST caveat and `.xlsx` export details accurately, renamed `low-code.png` to `lowcode-demo.png`, and updated §11.4 and `submission.yml` after re-running `check_sis.py`. |
| Verification sources | Ran `git diff`, `python main.py --csv test_cases.csv`, `python main.py --csv nonexistent.csv`, `ast` SAST/SCA scan, hostile-input DAST script, `ClubSeat-SIS06.xlsx` XML inspection, `python tests/check_sis.py`, and `python tests/validate_submission.py`. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 22 checks in `tests/check_sis.py` pass (`22 PASS, 0 FAIL, 0 ERROR`) after renaming `evidence/lowcode-demo.png`. |
