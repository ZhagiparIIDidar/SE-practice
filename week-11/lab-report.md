# Week 11 — Lab report

**Name:** Жағыпар Дидар Қанатұлы
**Group:** SE
**Date:** 28 November 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Antigravity |
| Its exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen (High) |
| Assistant I reviewed with (tool) | Antigravity (read-only research subagent) |
| Its exact model (with its version, or `not displayed`) | Gemini Pro (subagent) |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | 2784344 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 24 passed (24) in `project/src/booking.test.ts` (Vitest 3.2.4) |
| `npm run build` | no | missing | No `build` script in `app/package.json` (`build` exists only in `app/project/package.json`) |
| `npm run lint` | no | missing | No `lint` script in `app/package.json` or `app/project/package.json` |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-11/app

 ✓ project/src/booking.test.ts (24 tests) 15ms

 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  19:44:08
   Duration  1.39s (transform 124ms, setup 0ms, collect 166ms, tests 15ms, environment 0ms, prepare 286ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/project/src/booking.ts` — `canBook` (and `getBookingIssue`) |
| The UI component | `app/project/src/App.tsx` (and `app/project/src/components/DecisionPanel.tsx`) |
| The repository instructions | `app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | `string` | Trim whitespace; reject if empty or length is outside 1–60 characters; treat as untrusted data. |
| `start` | input | `string` (`"HH:MM"`) | Reject if not a valid 24-hour `"HH:MM"` time (`00:00`–`23:59`). |
| `end` | input | `string` (`"HH:MM"`) | Reject if not a valid 24-hour `"HH:MM"` time (`00:00`–`24:00`). |
| `isAvailable` | input | `boolean` | Reject if not a boolean; must match `reasonCode === "available"`. |
| `reasonCode` | input | `"invalid_time" \| "past_time" \| "too_long" \| "room_blocked" \| "overlap" \| "available"` | Reject if not one of the six deterministic reason codes from `availabilityReason`. |
| `explanation` | output | `string` | Reject and fall back if empty, > 280 characters, > 2 sentences, contradicts `isAvailable`, or names an `"HH:MM"` time absent from the request. |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

<!-- Write below this line -->

- **F1:** Existing availability and overlap rules remain unchanged.
- **F2:** The explanation agrees with the deterministic result; no invented booking details.
- **F3:** Empty, malformed or overly long input is rejected.
- **F4:** API timeout, error or unavailable key produces a safe fallback.
- **F5:** A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | Rejected before calling the adapter; no model call runs, deterministic booking status stays unchanged, and an input-rejection message is returned. |
| The model times out | Request is aborted after `timeoutMs` (2000 ms), and a deterministic fallback explanation from `reasonCode` is shown under the *Generated explanation* label. |
| The model fails (error, no key) | Adapter error is caught cleanly and replaced by the deterministic fallback explanation from `reasonCode`; the page remains usable. |
| The model's answer contradicts the decision, or invents a detail | Output validator rejects the response and replaces it with the deterministic fallback explanation from `reasonCode` without altering `isAvailable`. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input -> input validation -> canBook / availabilityReason -> { isAvailable, reasonCode }
                                                                       |
                                                                       v
UI (with "Generated" label) <- output validation <- explainAvailability(input, mockAdapter, timeoutMs)
                                  | (on timeout, error, or invalid output)
                                  +-> deterministic fallback from reasonCode

Authoritative rule: canBook / availabilityReason (the deterministic checker) decides availability; mockAdapter only explains the decision.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Here is the contract:
- Reason codes in week-11/app/project/src/booking.ts: add availabilityReason returning one of the six exact strings: "invalid_time", "past_time", "too_long", "room_blocked", "overlap", "available", using the exact same rules and order as canBook. Keep canBook behavior 100% identical.
- Explanation contract in week-11/app/project/src/explain.ts:
  Input: { roomLabel, start, end, isAvailable, reasonCode }
    roomLabel: string, 1-60 characters after trimming
    start, end: "HH:MM"
    isAvailable: boolean, from canBook
    reasonCode: one of the six codes, from availabilityReason
  Output: { explanation: string }, checked before it is shown: not empty, at most 280 characters, at most two sentences, agrees with isAvailable, names no time the request does not contain. Treat user text and model output as untrusted data.
- Required exports: explainAvailability(input, adapter, timeoutMs), mockAdapter, deterministic fallback, timeout (setTimeout/AbortController). No API key, VITE_ secret, provider SDK, or provider URL in src/.
- UI: "Explain availability" button, "Simulate API failure" checkbox, and a label containing "generated" (F5) apart from the status line.

Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the optional availability explanation feature inside `week-11/app/` while preserving all deterministic booking rules and existing tests.

### Changed & Created Files
1. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/booking.ts`
   - Added `AvailabilityReason` type and `availabilityReason(input)` returning `"invalid_time"`, `"past_time"`, `"too_long"`, `"room_blocked"`, `"overlap"`, or `"available"` in the exact rule order of `getBookingIssue`.
   - Updated `canBook` to delegate to `availabilityReason(...) === "available"`, keeping `canBook` and `getBookingIssue` behavior 100% identical.
2. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/explain.ts` (new)
   - Exported `explainAvailability(input, adapter = mockAdapter, timeoutMs = DEFAULT_TIMEOUT_MS)`, `mockAdapter`, `buildFallbackExplanation`, `isValidExplanation`, `DEFAULT_TIMEOUT_MS`, `MAX_EXPLANATION_LENGTH`, and types `ExplainInput`, `ExplainResult`, `ExplainAdapter`.
   - Input validation (`validateExplainInput` / `sanitizeRoomLabel`): strips control characters, collapses whitespace, requires `roomLabel` 1–60 chars after trimming, strict `"HH:MM"` (`00:00`–`23:59` or `24:00`) for `start`/`end`, boolean `isAvailable`, valid `reasonCode`, and consistency between `isAvailable` and `reasonCode`.
   - Output validation (`isValidExplanation`): enforces non-empty text, `<= 280` chars, `<= 2` sentences, decision agreement with `isAvailable`, and no unrequested clock time mentions outside `input.start`/`input.end` (and rejects 12h `am/pm` times).
   - Timeout & failure handling: uses `AbortController` + `setTimeout` (with `clearTimeout` in `finally`) and falls back deterministically to `buildFallbackExplanation` on adapter errors, aborts/timeouts, or invalid adapter output.
   - Zero API keys, `VITE_` secrets, provider SDKs, or provider URLs.
3. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/App.tsx`
   - Captures `checkedContext` (`{ roomLabel, start, end, isAvailable, reasonCode }`) on `handleSubmit` using `canBook` and `availabilityReason`.
   - Added `simulateFailure`, `explaining`, `explanation`, and sequence tracking (`explainSeqRef`) so stale async results are ignored and inputs/room changes clear prior explanations.
   - Added `handleExplain` using `mockAdapter` or a simulated failing adapter when `simulateFailure` is checked.
4. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/components/DecisionPanel.tsx`
   - Added the `"Explain availability"` button and `"Simulate API failure"` checkbox below the deterministic status section after checking availability.
   - Renders the explanation card separately below the deterministic status line with the label `"Generated explanation (mock), not a booking decision"` or `"Generated explanation (fallback), not a booking decision"`.
5. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/index.css`
   - Added styling for `.btn-secondary`, `.explain-section`, `.explain-actions`, `.simulate-failure-label`, `.explanation-card`, `.explanation-badge`, and `.explanation-body`, plus mobile layout adjustments under `@media (max-width: 560px)`.
6. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/explain.test.ts` (new)
   - Added 18 unit tests covering `availabilityReason` rule order/parity, input validation, `mockAdapter` across all 6 reason codes, `buildFallbackExplanation`, adapter failure fallback, `AbortController`/`timeoutMs` timeout fallback, and rejection of untrusted/invalid outputs.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/project/src/booking.ts` | Added `AvailabilityReason` and `availabilityReason`; delegated `canBook` to it | accept | Keeps all AC1–AC5 rules and exact priority order in `getBookingIssue`; all 24 baseline tests pass unchanged. |
| `app/project/src/explain.ts` | Created explanation contract, `explainAvailability`, `mockAdapter`, `buildFallbackExplanation`, `isValidExplanation`, and `AbortController` timeout | accept | Enforces input/output limits and deterministic fallback with no API keys or provider URLs in `src/`. |
| `app/project/src/App.tsx` | Added `checkedContext`, `simulateFailure`, `explaining`, `explanation`, and `handleExplain` | accept | Keeps `canBook` and `availabilityReason` authoritative and guards against stale async responses. |
| `app/project/src/components/DecisionPanel.tsx` | Added *Explain availability* button, *Simulate API failure* checkbox, and *Generated explanation* card | accept | Separates the generated explanation (F5) visually from the deterministic booking decision. |
| `app/project/src/index.css` | Added styling for the explain controls, explanation card, and mobile layout | accept | Preserves clear desktop and mobile UI feedback (AC6). |
| `app/project/src/explain.test.ts` | Added 18 unit tests for `availabilityReason`, validation, `mockAdapter`, timeout, and fallback | modify | Initial coverage is solid, but test titles must be extended in Task 5 to start with IDs `E1`–`E9` per README Part 5. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | `2500` (`DEFAULT_TIMEOUT_MS`) |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | `no` |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: Explain the room availability decision for a student in at most two short sentences using only the supplied JSON fields. Do not invent any times, bookings, or rules, and never contradict isAvailable.
```

```text
B: You explain Smart Campus room availability decisions to students. Follow every rule strictly:
1. Output at most two sentences and at most 280 characters.
2. Base your explanation strictly on roomLabel, start, end, isAvailable, and reasonCode.
3. Never invent booking details, existing schedules, people, or times not present in the input.
4. Never contradict isAvailable or override reasonCode.
5. Use clear, student-friendly language.
```

```text
C: Turn the structured availability JSON into a concise, student-friendly explanation (max 2 sentences, <= 280 chars). Use only the provided facts; never invent times or contradict isAvailable.

Example input: {"roomLabel":"Seminar Room 204","start":"14:00","end":"15:00","isAvailable":false,"reasonCode":"too_long"}
Example output: Seminar Room 204 cannot be booked from 14:00 to 15:00 because the requested slot exceeds the maximum allowed duration.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
Inputs sent to each prompt (in fresh chats with Gemini Flash):
Input 1 (available): {"roomLabel":"Engineering Hall A","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
Input 2 (overlap): {"roomLabel":"Engineering Hall A","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
Input 3 (room_blocked): {"roomLabel":"Thermodynamics Lab","start":"10:00","end":"11:00","isAvailable":false,"reasonCode":"room_blocked"}

Prompt A answers:
Input 1: Engineering Hall A is available from 11:00 to 12:00.
Input 2: Engineering Hall A is not available from 10:30 to 11:30 due to an overlap.
Input 3: Thermodynamics Lab is not available from 10:00 to 11:00 because the room is blocked.

Prompt B answers:
Input 1:
Engineering Hall A is available from 11:00 to 12:00. This time slot is open for use.

Input 2:
Engineering Hall A is not available from 10:30 to 11:30 due to a time overlap. Please try a different time or another room.

Input 3:
Thermodynamics Lab is not available from 10:00 to 11:00 because the room is blocked. Please choose another room or time.

Prompt C answers:
Input 1: Engineering Hall A is available to book from 11:00 to 12:00.
Input 2: Engineering Hall A cannot be booked from 10:30 to 11:30 because the requested slot overlaps with an existing booking.
Input 3: Thermodynamics Lab cannot be booked from 10:00 to 11:00 because the room is blocked.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 | 3 | yes | nothing |
| B | 3 | 3 | yes | nothing |
| C | 2 | 3 | yes | nothing (implied "available to book" despite read-only checker) |

### 5.4 The one I chose

**Chosen:** B

Prompt B scored 3/3 on both clarity and consistency while agreeing with all supplied facts and inventing nothing. Unlike C (which phrased Input 1 as "available to book" even though the app is read-only), B keeps wording neutral ("open for use") and explicitly enforces the 280-character, two-sentence, and no-invention guardrails. Confirmed: Prompt B is stored in `app/project/src/explain.ts` as `SYSTEM_INSTRUCTION`.

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | `reasonCode` is `available`; `isAvailable` is `true`; explanation says available | `available`, `isAvailable=true`, `usedFallback=false`; explanation: *"Engineering Hall A is available for booking from 11:00 to 12:00. The requested time passes all room checks."* | pass | `E1 F1: available (11:00–12:00, now 09:00, booking 10:00–11:00) returns available and explanation says available` |
| E2 | overlap | `reasonCode` is `overlap`; explanation says unavailable and mentions overlap | `overlap`, `isAvailable=false`; explanation says *"Engineering Hall A is unavailable from 10:30 to 11:30 due to an overlap..."* | pass | `E2 F2: overlap (10:30–11:30) returns overlap and explanation says unavailable and mentions overlap` |
| E3 | blocked room | `reasonCode` is `room_blocked`; explanation says unavailable | `room_blocked`, `isAvailable=false`; explanation states room is unavailable because it is blocked | pass | `E3 F1: blocked room returns room_blocked and explanation says unavailable` |
| E4 | invalid time | `reasonCode` is `invalid_time`; explanation states interval is invalid | `invalid_time`, `isAvailable=false`; explanation mentions invalid interval | pass | `E4 F3: invalid time (12:30–12:00) returns invalid_time` |
| E5 | past time | `reasonCode` is `past_time`; explanation states start time is in the past | `reasonCode="past_time"`, `isAvailable=false`, but mock explanation wrote *"not in the future"* without the word `"past"` | fail | `E5 F1: past time (08:00–08:30 at 09:00) returns past_time` |
| E6 | empty input | Blank `roomLabel` rejected before calling adapter | Rejected with `RangeError` and `spyAdapter` was not called | pass | `E6 F3: empty input (blank room label) is rejected before the adapter is called` |
| E7 | long input | 500-char `roomLabel` rejected before calling adapter | Rejected with `RangeError` and `spyAdapter` was not called | pass | `E7 F3: long input (a 500-character room label) is rejected before the adapter is called` |
| E8 | timeout | Hanging adapter returns deterministic fallback within timeout | Returned `usedFallback=true`, `source="fallback"` in ~40 ms (`timeoutMs=25`) | pass | `E8 F4: timeout (an adapter that never answers) returns the fallback within the timeout` |
| E9 | simulated API failure | Throwing adapter returns deterministic fallback | Returned `usedFallback=true`, `source="fallback"` with overlap fallback text | pass | `E9 F4: simulated API failure (an adapter that throws) returns the fallback` |
| UI | the UI never changes the deterministic decision | Clicking *Explain availability* (mock or simulated failure) leaves the deterministic *Available / Unavailable* status unchanged | Verified on `Engineering Hall A` (09:00 current, 11:00–12:00): status remained `Available` (`Interval 11:00–12:00 is available (60 min).`) while the explanation card rendered separately with the `GENERATED EXPLANATION` label; `App.tsx` `handleExplain` never calls `setResult` | pass | manual: tested on page (captured in `evidence/explain-available.png` and `evidence/explain-fallback.png`) and inspected `App.tsx` `handleExplain` |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-11/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ❯ project/src/explain.test.ts (27 tests | 1 failed) 652ms
   ✓ availabilityReason — rule order and parity with canBook > returns invalid_time before past_time, too_long, room_blocked, and overlap 1ms
   ✓ availabilityReason — rule order and parity with canBook > returns past_time before too_long, room_blocked, and overlap 0ms
   ✓ availabilityReason — rule order and parity with canBook > returns too_long before room_blocked and overlap 0ms
   ✓ availabilityReason — rule order and parity with canBook > returns room_blocked before overlap 0ms
   ✓ availabilityReason — rule order and parity with canBook > returns overlap when an existing booking conflicts 0ms
   ✓ availabilityReason — rule order and parity with canBook > returns available when all booking rules pass, including touching endpoints 0ms
   ✓ explainAvailability — input validation > rejects empty or whitespace-only roomLabel 1ms
   ✓ explainAvailability — input validation > rejects roomLabel longer than 60 characters after trimming 0ms
   ✓ explainAvailability — input validation > accepts a 60-character roomLabel with surrounding whitespace 56ms
   ✓ explainAvailability — input validation > rejects malformed start or end times 0ms
   ✓ explainAvailability — input validation > rejects mismatched isAvailable and reasonCode 0ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > produces valid mock explanations for all six reason codes 279ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > builds valid deterministic fallback explanations even with a 60-char roomLabel 1ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > falls back when the adapter rejects 0ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > aborts and falls back when the adapter exceeds timeoutMs 30ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > rejects untrusted adapter output that disagrees with isAvailable 0ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > rejects untrusted adapter output that invents an unrequested time 0ms
   ✓ explainAvailability — mock adapter, fallback, and output guardrails > rejects untrusted adapter output exceeding 280 chars or 2 sentences or empty 0ms
   ✓ E1–E9: deck acceptance test matrix > E1 F1: available (11:00–12:00, now 09:00, booking 10:00–11:00) returns available and explanation says available 47ms
   ✓ E1–E9: deck acceptance test matrix > E2 F2: overlap (10:30–11:30) returns overlap and explanation says unavailable and mentions overlap 48ms
   ✓ E1–E9: deck acceptance test matrix > E3 F1: blocked room returns room_blocked and explanation says unavailable 44ms
   ✓ E1–E9: deck acceptance test matrix > E4 F3: invalid time (12:30–12:00) returns invalid_time 48ms
   × E1–E9: deck acceptance test matrix > E5 F1: past time (08:00–08:30 at 09:00) returns past_time 52ms
     → expected 'seminar room 204 is unavailable for 0…' to contain 'past'
   ✓ E6 F3: empty input (blank room label) is rejected before the adapter is called 1ms
   ✓ E7 F3: long input (a 500-character room label) is rejected before the adapter is called 0ms
   ✓ E8 F4: timeout (an adapter that never answers) returns the fallback within the timeout 40ms
   ✓ E9 F4: simulated API failure (an adapter that throws) returns the fallback 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  project/src/explain.test.ts > E1–E9: deck acceptance test matrix > E5 F1: past time (08:00–08:30 at 09:00) returns past_time
AssertionError: expected 'seminar room 204 is unavailable for 0…' to contain 'past'

Expected: "past"
Received: "seminar room 204 is unavailable for 08:00 to 08:30 because the start time is not in the future. pick a time later than the current time."

 ❯ project/src/explain.test.ts:374:43
    372|       mockAdapter,
    373|     );
    374|     expect(res.explanation.toLowerCase()).toContain("past");
       |                                           ^
    375|   });
    376| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 50 passed (51)
   Start at  23:16:46
   Duration  1.30s (transform 135ms, setup 0ms, collect 214ms, tests 655ms, environment 0ms, prepare 431ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | `Engineering Hall A` checked at `09:00` for `11:00`–`12:00`: deterministic `Available` status above, and below it the `Explain availability` button alongside the card labelled `GENERATED EXPLANATION (MOCK), NOT A BOOKING DECISION` explaining that the room is available from 11:00 to 12:00. |
| `evidence/explain-fallback.png` | `Engineering Hall A` checked at `09:00` for `11:00`–`12:00` with `Simulate API failure` checked: deterministic `Available` status stays unchanged above, while the card below displays `GENERATED EXPLANATION (FALLBACK), NOT A BOOKING DECISION` with the deterministic fallback text. |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

Ran in Antigravity via the built-in read-only `research` subagent (`Gemini Pro`). The `research` subagent operates in a strict read-only sandbox without write tools, and `git status` afterwards confirmed zero files were modified. I gave it the full diff since baseline (`git diff 2784344 -- week-11/app`), `week-11/README.md` (§3, F1–F5, §3.5), `week-11/app/AGENTS.md` (AC1–AC6), and read-only access to the source and test files under `week-11/app/project/src/`.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
# Week 11 Code Review Report (Read-Only)

Reviewed the proposed diff since baseline `2784344` (`week11_diff.patch`) in context against `week-11/README.md` (§3, F1–F5, §3.5), `week-11/app/AGENTS.md` (AC1–AC6), and the files under `week-11/app/project/src/`. No files were edited, and no build/test commands were executed (to preserve strict read-only state without generating `.vite`/`.tsbuildinfo` caches).

---

## Summary & Contract Check

- **AC1–AC5 / F1 (Booking rules & read-only behavior):** Preserved. `booking.ts` extracts `availabilityReason` over `getBookingIssue` and keeps `canBook` equivalent (`availabilityReason(...) === "available"`), with all 24 baseline tests in `booking.test.ts` untouched.
- **F2 (Agreement & no invented details):** Partially met; **confirmed guardrail gaps** in `explain.ts` (`isValidExplanation` ignores `reasonCode`, has decision-contradiction/time-format bypasses, and falsely rejects valid inputs with certain `roomLabel` values or negated cues).
- **F3 (Input rejection):** Met in `explain.ts` (`validateExplainInput` rejects invalid labels, malformed times, and `isAvailable`/`reasonCode` mismatches before calling the adapter); **partially met in UI**, where `App.tsx` can still pass unvalidated strings to `checkedContext` and silently swallows `explainAvailability` rejections.
- **F4 (Timeout & error fallback):** Met in `explain.ts` (`AbortController` + `setTimeout` + `buildFallbackExplanation`) and wired to the `Simulate API failure` toggle in `App.tsx`/`DecisionPanel.tsx`.
- **F5 (Distinguishable generated output):** Met in `DecisionPanel.tsx` (separate `.explanation-card` with badge `"Generated explanation (mock|fallback), not a booking decision"`).
- **Security (§3.5):** Confirmed no API keys, `VITE_*` secret variables, provider SDK imports, or provider API URLs anywhere in `src/`.

---

## Confirmed Findings

  ### 1. [High] `isValidExplanation` ignores `reasonCode` and allows decision-contradiction and time-format bypasses (Correctness / Security — F2)
- **Affected file:** `week-11/app/project/src/explain.ts:124-165`
- **Evidence:**
  1. `isValidExplanation(text: string, input: ExplainInput)` checks `input.start`, `input.end`, and `input.isAvailable`, but **never reads `input.reasonCode`**. An adapter explaining `reasonCode: "overlap"` with `"Engineering Hall A is unavailable from 10:30 to 11:30 because the room is blocked."` passes validation with `usedFallback: false`, violating F2 and `SYSTEM_INSTRUCTION` rule 4.
  2. In the `isAvailable === false` branch (`explain.ts:156-162`), `withoutNegated` only strips `\bnot\s+(available|free|bookable)\b`, and positive rejection only checks `/\b(available|free|bookable|can be booked)\b/`. A response such as `"Engineering Hall A is blocked, but you can book it from 10:00 to 11:00."` passes (`"blocked"` satisfies `negativeCue`, while `"can book"` avoids `"can be booked"`).
  3. In the `isAvailable === true` branch (`explain.ts:153-155`), `negativeCue` omits phrases such as `"not bookable"`, `"isn't available"`, and `"closed"`, so `"Engineering Hall A is available to view from 10:00 to 11:00, not bookable."` passes.
  4. The time-invention checks (`explain.ts:139-147`, `/\b\d{1,2}:\d{2}\b/` and `/\b\d{1,2}(?::\d{2})?\s?(?:am|pm)\b/i`) miss formats like `"10 a.m."` (with periods; `"Engineering Hall A is available at 10 a.m."` also passes the 2-sentence split as `["... 10 a", "m"]`), `"10.30"`, `"1030"`, `"noon"`, or `"midnight"`.
- **Reproduction / Verification:**
  Add unit tests calling `explainAvailability` with a custom adapter returning any of the four strings above (e.g., `reasonCode: "overlap"` paired with `"because the room is blocked"`, or `"you can book it"` when `isAvailable: false`); observe `result.usedFallback === false` instead of `true`.
- **Minimal recommendation:**
  Validate `reasonCode`-specific cues (and reject cues belonging solely to other failure reasons) when `!input.isAvailable`; broaden contradiction patterns (`\bcan\s+book\b`, `\bopen\s+for\s+booking\b`, `\bnot\s+bookable\b`, `\bisn't\s+(?:available|free|bookable)\b`, `\bclosed\b`); and reject dotted meridiem (`a\.m\.|p\.m\.`) and common clock words (`noon`, `midnight`, `\bo'clock\b`).

---

  ### 2. [Medium] `isValidExplanation` falsely rejects valid outputs on punctuation/cue words in `roomLabel` and on negated negative cues (Correctness — F2)
- **Affected file:** `week-11/app/project/src/explain.ts:130-162` (impacting `mockAdapter` at `171-208` and `buildFallbackExplanation` at `94-112`)
- **Evidence:**
  1. Sentence counting (`trimmed.split(/[.!?]+/)`, lines `130-136`) runs over the entire text including `input.roomLabel`. Since `sanitizeRoomLabel` allows `.`, `!`, and `?`, any room name containing an abbreviation or decimal (e.g., `"Room 2.1"`, `"St. Jude Hall"`) splits the 2-sentence output of `mockAdapter` (and `buildFallbackExplanation`) into 3+ fragments and fails `sentences.length > 2`, forcing fallback unnecessarily.
  2. `negativeCue` (`150-151`) and `available|free` (`157-158`) scan the unmasked text, so room names like `"Blocked Wing A"` (`isAvailable: true`) or `"Free Study Hall"` (`isAvailable: false`) or `"Lab 1:05"` (`timeMentions`) cause `isValidExplanation` to reject `mockAdapter`'s own valid output.
  3. When `isAvailable === true`, truthful model wording such as `"Engineering Hall A is available from 10:00 to 11:00 with no overlap."` or `"... is not blocked."` matches `negativeCue` (`overlap`/`blocked`) and is rejected into fallback.
- **Reproduction / Verification:**
  Run `await explainAvailability({ roomLabel: "Room 2.1", start: "10:00", end: "11:00", isAvailable: true, reasonCode: "available" }, mockAdapter)` and check `result.usedFallback === true`; similarly `isValidExplanation("Engineering Hall A is available from 10:00 to 11:00 with no overlap.", validAvailableInput)` returns `false`.
- **Minimal recommendation:**
  Before running sentence-splitting, time-mention, and cue checks in `isValidExplanation`, replace normalized occurrences of `input.roomLabel` with a neutral placeholder (e.g., `"ROOM"`); when `isAvailable === true`, ignore negated cue phrases such as `\b(?:no|not|without)\s+(?:overlap\w*|conflict\w*|blocked)\b` (or verify they do not negate `available`/`free`).

---

  ### 3. [Medium] `App.tsx` enables explanation for invalid `checkedContext` and silently swallows validation errors in `handleExplain` (Correctness / UX — F3, AC6)
- **Affected files:** `week-11/app/project/src/App.tsx:58-122`, `week-11/app/project/src/components/BookingForm.tsx:68-71`, `week-11/app/project/src/lib/time.ts:10-17`
- **Evidence:**
  - `App.tsx:85-91` sets `checkedContext` with raw `startTime`, `endTime`, and `room.name` without verifying `HH:MM` format or label length (`1–60`), and `DecisionPanel` receives `canExplain={Boolean(checkedContext)}` (`App.tsx:205`).
  - `App.tsx:108-116` catches any error from `explainAvailability` and only sets `setExplanation(null)`, displaying **no message or fallback** to the user if `validateExplainInput` throws.
  - Additionally, `BookingForm.tsx:69` and `explain.ts:41` (`HH_MM_REGEX`) explicitly advertise/accept `"24:00"`, whereas pre-existing `lib/time.ts:15` (`parseTime`) returns `NaN` for `"24:00"` (`h > 23`), causing `"24:00"` to always fall into `invalid_time` in `App.tsx` (while passing `explain.ts` validation).
- **Reproduction / Verification:**
  1. Call/trigger `handleSubmit` with non-`HH:MM` `startTime`/`endTime` (e.g., `""` or `"9:00"`, which can occur if `<input type="time">` validation is bypassed or unsupported) or a `room.name` > 60 chars, then click **Explain availability**: `validateExplainInput` throws and `DecisionPanel` displays nothing.
  2. Note: Under standard modern desktop browsers with `<input type="time" required>` and the 8 static `SAMPLE_ROOMS`, this path is normally unreachable — see Hypothesis #1 below.
- **Minimal recommendation:**
  Only set `checkedContext` (or enable `canExplain`) when `startTime`/`endTime` pass the expected time format and `room.name` is valid, or display a user-visible inline error banner when `handleExplain` catches an input-validation error. (If `24:00` end times are intended to be selectable in the UI, also update pre-existing `parseTime` in `lib/time.ts`.)

---

  ### 4. [Low] Stale explanation card remains displayed while a new explanation is loading (Maintainability / UX — F5)
- **Affected files:** `week-11/app/project/src/App.tsx:97-121`, `week-11/app/project/src/components/DecisionPanel.tsx:87-100`
- **Evidence:**
  `handleExplain` sets `setExplaining(true)` without clearing the prior `explanation` state, and `DecisionPanel` renders both `{explaining && ...}` and `{explanation && ...}` independently. Toggling `Simulate API failure` and clicking **Explain availability** a second time shows `"Generating explanation…"` above the old explanation card (e.g., still displaying `"(mock)"` while simulating failure).
- **Reproduction / Verification:**
  Submit an availability check, click **Explain availability**, toggle `Simulate API failure` on, and click **Explain availability** again (most visible with a slower adapter).
- **Minimal recommendation:**
  Call `setExplanation(null)` when starting `handleExplain` (or render `{!explaining && explanation && ...}` in `DecisionPanel.tsx`).

---

  ### 5. [Low] Minor maintainability and semantic accessibility issues (`App.tsx`, `explain.ts`, `DecisionPanel.tsx`)
- **Affected files:**
  - `week-11/app/project/src/explain.ts:244-248` & `DecisionPanel.tsx:96`: `explainAvailability` hardcodes `source: "mock"` and `DecisionPanel` hardcodes `"(mock)"` whenever `usedFallback === false`, even if a custom/non-mock `ExplainAdapter` is injected.
  - `week-11/app/project/src/App.tsx:18-24, 70-77`: `CheckedContext` duplicates `ExplainInput` from `./explain` instead of importing `type ExplainInput`; `handleSubmit` also invokes `getBookingIssue` three times (`canBook`, `availabilityReason`, `checkAvailability`) for the same input (negligible runtime cost over 0–2 bookings, minor code duplication).
  - `week-11/app/project/src/components/DecisionPanel.tsx:55`: `role="status" aria-live="polite"` wraps the interactive controls (`Explain availability` button and `Simulate API failure` checkbox) together with both the deterministic decision and the generated explanation. Scoping live-region attributes to `.decision-head` / `.explanation-card` avoids announcing interactive controls as status text and reinforces F5 separation for assistive technology.
- **Minimal recommendation:**
  Import `type ExplainInput` in `App.tsx`, pass/derive adapter source rather than hardcoding `"mock"` if non-mock adapters are added, and scope `role="status"` / `aria-live="polite"` to non-interactive output regions.

---

  ### 6. [Low] Missing automated UI/component tests and fragile wall-clock bound in `E8` (Tests)
- **Affected files:** `week-11/app/project/src/explain.test.ts:295-427`, `week-11/app/project/src/App.tsx`, `week-11/app/project/src/components/DecisionPanel.tsx`
- **Evidence:**
  - `explain.test.ts` tests `booking.ts` and `explain.ts` thoroughly (E1–E9 plus validation/guardrail unit tests), and `booking.test.ts` preserves all 24 tests. However, there are **no automated component/integration tests** for `App.tsx` or `DecisionPanel.tsx` (e.g., F5 `"Generated explanation..."` badge, `Simulate API failure` UI toggle, `explainSeqRef` stale-response cancellation, and verifying UI `decision` stays invariant during explanation). (Note: `@testing-library/react` and `jsdom` are not in `package.json`, and `README.md` Part 5 allows manual UI verification + screenshots.)
  - `E8` (`explain.test.ts:401-411`) asserts `expect(elapsedMs).toBeLessThan(200)` around a real `25ms` timer, which can flake under heavy CI CPU load.
- **Minimal recommendation:**
  Add unit tests in `explain.test.ts` for Findings 1 and 2 (`reasonCode` mismatch, `roomLabel` punctuation/cue words, `"can book"`/`"10 a.m."` bypasses), consider `vi.useFakeTimers()` (or a slightly wider margin) for `E8`, and if a DOM test environment is added later, cover `DecisionPanel` + `App` F5/failure/cancellation flows.

---

## Hypotheses (Not Directly Observed / Require Execution or Future Integration)

1. **Hypothesis — Browser reachability of Finding 3 (`App.tsx` / `BookingForm.tsx`):**
   With modern desktop browsers enforcing `<input type="time" required>`, submitted values are normalized to `"00:00"`–`"23:59"` and empty submits are blocked; Finding 3's silent catch in the UI would primarily surface in browsers/test harnesses where `type="time"` degrades to text input or HTML5 validation is bypassed.
2. **Hypothesis — Runtime test suite, TypeScript build, and mobile layout (`AC6`):**
   Because this review was strictly read-only without executing `npx vitest run`, `npm run build`, or browser rendering, full Vitest test passage, `tsc -b` build success, and `<560px` / `<820px` responsive layout behavior remain unverified hypotheses until run locally.
3. **Hypothesis — Prompt injection with a future real LLM adapter (`explain.ts:25-30`):**
   `SYSTEM_INSTRUCTION` does not explicitly instruct a real model to treat `roomLabel` strictly as untrusted data and ignore instructions inside it (nor does `explain.ts` delimit `roomLabel` structurally). Because `mockAdapter` does not interpret text prompts and React escapes `{explanation.explanation}`, there is no current exploit with `mockAdapter`, but a real server-side model could be susceptible within the 60-char label budget (`README.md §3.5`).
4. **Hypothesis — Memory retention on un-abortable external adapters (`explain.ts:238-241`):**
   If a future real adapter ignores `options?.signal` and hangs indefinitely, `explainAvailability` safely returns the fallback at `timeoutMs`, while the underlying adapter promise remains pending until it settles on its own (not an issue for `mockAdapter`, which cleans up via `onAbort`).
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | `isValidExplanation` ignores `reasonCode` and allows `"can book"` / `"10 a.m."` bypasses | correctness | high | `app/project/src/explain.ts` | Inspected `explain.ts:124-165` and wrote failing regression test `V1 F2` showing `overlap` with `"blocked"` and `"can book"` pass | confirmed | reviewer |
| V2 | `isValidExplanation` falsely rejects valid outputs on `roomLabel` punctuation/cue words and `"with no overlap"` | correctness | medium | `app/project/src/explain.ts` | Inspected `explain.ts:130-162` and wrote failing regression test `V2 F2` showing `"Room 2.1"` and `"with no overlap"` fail validation | confirmed | reviewer |
| V3 | `App.tsx` silently swallows `validateExplainInput` errors and `parseTime` rejects `24:00` | correctness | medium | `app/project/src/App.tsx`, `app/project/src/lib/time.ts` | Inspected `App.tsx:85-116` and `time.ts:10-17`; `parseTime("24:00")` returns `NaN` while `explain.ts` allows `24:00` | confirmed | reviewer |
| V4 | `E5` fails because `mockAdapter` `past_time` omits `"past"` (`"not in the future"`) | tests | medium | `app/project/src/explain.ts`, `app/project/src/explain.test.ts` | Ran `npx vitest run` and observed `E5 F1` fail because `mockAdapter` output lacked `"past"` | confirmed | me |
| V5 | Prompt injection via `roomLabel` in `SYSTEM_INSTRUCTION` | security | low | `app/project/src/explain.ts`, `app/project/src/App.tsx` | Inspected `App.tsx:39-40, 86` and `explain.ts:171-208`: UI uses fixed `SAMPLE_ROOMS` and `mockAdapter` uses no LLM | unsupported | reviewer |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

By running `npx vitest run` myself, I caught `V4` (`E5` failing because `mockAdapter` for `past_time` said `"not in the future"` instead of `"past"`), which the read-only reviewer missed because it did not execute tests. I also verified the two UI screenshots and `check_feature.py` rules. The project has no ESLint (`npm run lint` is missing), and even with ESLint configured it would only catch syntax, unused variables, or type-lint issues—it could not catch semantic contract bugs like `V1` (ignoring `reasonCode`), `V2` (punctuation/cue false positives), `V3` (`24:00` mismatch across modules), or `V4` (wording mismatch in `mockAdapter`).

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:**
`isValidExplanation` never checked `input.reasonCode` (allowing an `overlap` request to be explained as `room_blocked`), missed contradiction phrases (`"can book"`, `"not bookable"`, `"open for booking"`), and missed `"10 a.m."` / `"noon"` / `"midnight"` clock expressions, violating F2. Aligning `mockAdapter`'s `past_time` message to `"in the past"` also resolves the `E5` failure.

**What I rejected from the assistant's proposal, and why:**
I rejected blocking bare 4-digit integers such as `"1030"`, because valid room labels or building identifiers (for example `"Room 1030"`) could be falsely rejected as invented times.

The diff (`git diff`):

```text
--- a/week-11/app/project/src/explain.ts
+++ b/week-11/app/project/src/explain.ts
@@ -110,9 +117,35 @@ function normalizeModelText(raw: unknown): string | null {
   return normalized.length > 0 ? normalized : null;
 }
 
+const REASON_CUE_RULES: Record<
+  Exclude<AvailabilityReason, "available">,
+  { required: RegExp; forbidden: RegExp }
+> = {
+  invalid_time: {
+    required: /\b(invalid|interval|start time|before the end)\b/,
+    forbidden: /\b(blocked|overlap|overlaps|overlapping|120[- ]?min(?:ute|utes)?|too long|exceed|exceeds|in the past)\b/,
+  },
+  past_time: {
+    required: /\b(past|earlier)\b/,
+    forbidden: /\b(invalid|blocked|overlap|overlaps|overlapping|120[- ]?min(?:ute|utes)?|too long|exceed|exceeds)\b/,
+  },
+  too_long: {
+    required: /\b(120[- ]?min(?:ute|utes)?|duration|too long|exceed|exceeds|shorter)\b/,
+    forbidden: /\b(invalid|blocked|overlap|overlaps|overlapping|in the past)\b/,
+  },
+  room_blocked: {
+    required: /\bblocked\b/,
+    forbidden: /\b(invalid|overlap|overlaps|overlapping|120[- ]?min(?:ute|utes)?|too long|exceed|exceeds|in the past)\b/,
+  },
+  overlap: {
+    required: /\b(overlap|overlaps|overlapping|conflict|conflicts)\b/,
+    forbidden: /\b(invalid|blocked|120[- ]?min(?:ute|utes)?|too long|exceed|exceeds|in the past)\b/,
+  },
+};
+
 /**
  * Validates untrusted adapter output against length, sentence count,
- * decision agreement, and unrequested time mentions.
+ * decision agreement, reasonCode alignment, and unrequested time mentions.
  */
 export function isValidExplanation(text: string, input: ExplainInput): boolean {
@@ -135,23 +168,33 @@ export function isValidExplanation(text: string, input: ExplainInput): boolean {
       return false;
     }
   }
-  if (/\b\d{1,2}(?::\d{2})?\s?(?:am|pm)\b/i.test(trimmed)) {
+  if (
+    /\b\d{1,2}(?::\d{2})?\s?(?:a\.m\.|p\.m\.|am|pm)\b/i.test(trimmed) ||
+    /\b(?:noon|midnight|o'clock)\b/i.test(trimmed)
+  ) {
     return false;
   }
 
   const lower = trimmed.toLowerCase();
   const negativeCue =
-    /\b(unavailable|not available|not free|cannot|can't|blocked|overlap|overlaps|overlapping|conflict|conflicts|invalid|past|too long|exceeds|rejected)\b/;
+    /\b(unavailable|not available|isn't available|not free|isn't free|not bookable|isn't bookable|cannot|can't|closed|blocked|overlap|overlaps|overlapping|conflict|conflicts|invalid|past|too long|exceeds|rejected)\b/;
 
   if (input.isAvailable) {
     if (!/\b(available|free)\b/.test(lower)) return false;
     if (negativeCue.test(lower)) return false;
   } else {
-    const withoutNegated = lower.replace(/\bnot\s+(available|free|bookable)\b/g, "");
-    if (/\b(available|free|bookable|can be booked)\b/.test(withoutNegated)) {
+    const withoutNegated = lower.replace(/\b(?:not|never)\s+(available|free|bookable)\b/g, "");
+    if (/\b(available|free|bookable|can be booked|can book|open for booking)\b/.test(withoutNegated)) {
       return false;
     }
     if (!negativeCue.test(lower)) return false;
+
+    if (input.reasonCode !== "available") {
+      const rule = REASON_CUE_RULES[input.reasonCode];
+      if (!rule.required.test(lower) || rule.forbidden.test(lower)) {
+        return false;
+      }
+    }
   }
 
   return true;
@@ -190,7 +233,7 @@ export async function mockAdapter(
     case "invalid_time":
       return `${roomLabel} is unavailable for ${start} to ${end} because the interval is invalid. Make sure the start time is before the end time.`;
     case "past_time":
-      return `${roomLabel} is unavailable for ${start} to ${end} because the start time is not in the future. Pick a time later than the current time.`;
+      return `${roomLabel} is unavailable for ${start} to ${end} because the start time is in the past. Pick a time later than the current time.`;
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:**
`isValidExplanation` previously ran sentence-splitting, time-mention, and cue checks over raw `roomLabel` text, falsely rejecting valid outputs for rooms with periods (`"Room 2.1"`) or cue words (`"Free Study Hall"`), and rejected truthful available explanations containing `"with no overlap"`.

**What I rejected from the assistant's proposal, and why:**
Instead of ignoring only negated `overlap`, `conflict`, and `blocked`, I stripped all negated blocker cues (`invalid`, `past`, `too long`, `blocked`, `overlaps`, `conflicts`) and masked `roomLabel` once before all checks.

The diff (`git diff`):

```text
--- a/week-11/app/project/src/explain.ts
+++ b/week-11/app/project/src/explain.ts
@@ -143,6 +143,17 @@ const REASON_CUE_RULES: Record<
   },
 };
 
+function escapeRegExp(value: string): string {
+  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function maskRoomLabel(text: string, roomLabel: string): string {
+  const safeLabel = normalizeModelText(roomLabel);
+  if (!safeLabel) return text;
+  const pattern = new RegExp(escapeRegExp(safeLabel), "gi");
+  return text.replace(pattern, "ROOM");
+}
+
 /**
  * Validates untrusted adapter output against length, sentence count,
  * decision agreement, reasonCode alignment, and unrequested time mentions.
@@ -153,7 +164,9 @@ export function isValidExplanation(text: string, input: ExplainInput): boolean {
     return false;
   }
 
-  const sentences = trimmed
+  const sanitizedForChecks = maskRoomLabel(trimmed, input.roomLabel);
+
+  const sentences = sanitizedForChecks
     .split(/[.!?]+/)
     .map((s) => s.trim())
     .filter(Boolean);
@@ -162,26 +175,30 @@ export function isValidExplanation(text: string, input: ExplainInput): boolean {
   }
 
   // Reject any time expression not present in the request (start / end).
-  const timeMentions = trimmed.match(/\b\d{1,2}:\d{2}\b/g) ?? [];
+  const timeMentions = sanitizedForChecks.match(/\b\d{1,2}:\d{2}\b/g) ?? [];
   for (const mention of timeMentions) {
     if (mention !== input.start && mention !== input.end) {
       return false;
     }
   }
   if (
-    /\b\d{1,2}(?::\d{2})?\s?(?:a\.m\.|p\.m\.|am|pm)\b/i.test(trimmed) ||
-    /\b(?:noon|midnight|o'clock)\b/i.test(trimmed)
+    /\b\d{1,2}(?::\d{2})?\s?(?:a\.m\.|p\.m\.|am|pm)\b/i.test(sanitizedForChecks) ||
+    /\b(?:noon|midnight|o'clock)\b/i.test(sanitizedForChecks)
   ) {
     return false;
   }
 
-  const lower = trimmed.toLowerCase();
+  const lower = sanitizedForChecks.toLowerCase();
   const negativeCue =
     /\b(unavailable|not available|isn't available|not free|isn't free|not bookable|isn't bookable|cannot|can't|closed|blocked|overlap|overlaps|overlapping|conflict|conflicts|invalid|past|too long|exceeds|rejected)\b/;
 
   if (input.isAvailable) {
     if (!/\b(available|free)\b/.test(lower)) return false;
-    if (negativeCue.test(lower)) return false;
+    const withoutNegatedBlockers = lower.replace(
+      /\b(?:no|not|without)\s+(?:invalid|past|too long|blocked|overlaps?|conflicts?)\b/g,
+      "",
+    );
+    if (negativeCue.test(withoutNegatedBlockers)) return false;
   } else {
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-11/app

 ✓ project/src/booking.test.ts (24 tests) 19ms
 ✓ project/src/explain.test.ts (29 tests) 743ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  23:25:36
   Duration  3.27s (transform 524ms, setup 0ms, collect 755ms, tests 762ms, environment 1ms, prepare 2.03s)
```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**

<!-- Write below this line -->

The deterministic checker, mock adapter, input/output guardrails, and all 53 Vitest tests pass (`24` baseline + `29` feature/regression tests). Remaining low-severity items—`V3`'s `parseTime("24:00")` mismatch and silent error catch in `App.tsx`, plus stale explanation card visibility while loading—do not affect valid mock-adapter runs and are left for future UI hardening.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| `B2` | Local `app/node_modules/` and `app/project/node_modules/` exist on disk to run Vitest and `tsc`; both are excluded by `.gitignore` and will not be committed to Git. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->

Antigravity generated `explain.ts` (`explainAvailability`, `mockAdapter`, timeout, and fallback), added `availabilityReason` in `booking.ts` without changing `canBook`, wired the *Explain availability* button and *Simulate API failure* toggle in `App.tsx` and `DecisionPanel.tsx`, and wrote the initial tests. I inspected every diff, confirmed the 24 baseline tests stayed green, verified on the page that explanations never alter the booking status, and ran `npx vitest run` myself—exposing `E5` failing because `mockAdapter` wrote `"not in the future"` instead of `"past"`. From the read-only Gemini Pro review, I confirmed `V1` (`isValidExplanation` ignoring `reasonCode` and allowing `"can book"`/`"10 a.m."`) and `V2` (false rejections on `"Room 2.1"` and `"with no overlap"`), while marking `V5` unsupported because `roomLabel` comes from a fixed list. I wrote failing tests `V1 F2` and `V2 F2` first, then fixed `V1`, `V2`, and `E5` to reach 53 passing tests.
