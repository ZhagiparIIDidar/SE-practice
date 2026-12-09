"""CLI entry point for ClubSeat."""

import argparse
import csv
import sys

from logic import DEFAULT_CAPACITY, ReservationLedger
from output import format_header, format_result


def run_csv(path, ledger):
    """Run reservation requests from a two-column CSV file (requester,seats)."""
    with open(path, mode="r", encoding="utf-8", newline="") as handle:
        reader = csv.reader(handle)
        for row_num, row in enumerate(reader, start=1):
            if not row:
                continue
            if row_num == 1 and row[0].strip().lower() == "requester":
                continue
            raw_requester = row[0] if len(row) >= 1 else ""
            raw_seats = row[1] if len(row) >= 2 else ""
            result = ledger.process_request(raw_requester, raw_seats)
            print(f"Row {row_num}: {format_result(result)}")


def run_interactive(ledger):
    """Prompt the user interactively for reservation requests until quit or EOF."""
    print(format_header(ledger.capacity, ledger.remaining))
    print("Enter 'q' as requester name to exit.")
    while True:
        try:
            raw_requester = input("Requester: ")
        except EOFError:
            break
        if raw_requester.strip().lower() == "q":
            break
        try:
            raw_seats = input("Seats (1-4): ")
        except EOFError:
            break
        result = ledger.process_request(raw_requester, raw_seats)
        print(format_result(result))


def main(argv=None):
    """Parse arguments and run either batch CSV mode or interactive mode."""
    parser = argparse.ArgumentParser(description="ClubSeat workshop seat reservation CLI")
    parser.add_argument("--csv", help="Path to a CSV file with requester,seats rows")
    args = parser.parse_args(argv)

    ledger = ReservationLedger(capacity=DEFAULT_CAPACITY)
    if args.csv:
        run_csv(args.csv, ledger)
    else:
        run_interactive(ledger)
    return 0


if __name__ == "__main__":
    sys.exit(main())
