"""User-facing output formatting for ClubSeat."""


def format_result(result):
    """Format a single reservation evaluation result as a user-facing line."""
    return f"{result['status']}; {result['message']}; remaining={result['remaining']}"


def format_header(capacity, remaining):
    """Format the session header showing workshop seat capacity."""
    return f"ClubSeat Reservation Ledger (capacity={capacity}, remaining={remaining})"
