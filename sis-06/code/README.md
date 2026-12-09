# ClubSeat (Code-Based Implementation)

Python standard-library implementation of the ClubSeat 1–4 seat reservation feature (`capacity = 10`).

## Structure

- `validation.py` — input validation for `requester` and `seats`
- `logic.py` — `ReservationLedger` core rules (duplicate check, capacity check, seat deduction)
- `output.py` — user-facing output formatting
- `main.py` — interactive and CSV batch CLI runner

## Build and Run

Requires Python 3.13+ (no third-party dependencies). From inside `sis-06/code/`:

```text
python main.py
python main.py --csv test_cases.csv
```
