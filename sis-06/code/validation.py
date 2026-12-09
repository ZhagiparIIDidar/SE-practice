"""Input validation for ClubSeat seat reservation requests."""

import re

MAX_REQUESTER_LEN = 40
MIN_SEATS = 1
MAX_SEATS = 4
_INT_PATTERN = re.compile(r"^\s*[+-]?\d+\s*$")


def validate_requester(raw_requester):
    """Validate, trim, and check the requester name for disallowed characters."""
    if not isinstance(raw_requester, str):
        return False, None, "INVALID: Requester name is required"

    requester = raw_requester.strip()
    if not requester:
        return False, None, "INVALID: Requester name is required"
    if len(requester) > MAX_REQUESTER_LEN:
        return False, None, "INVALID: Requester name must be 40 characters or fewer"
    if any(ord(ch) < 32 or ord(ch) == 127 or ch == ";" for ch in requester):
        return False, None, "INVALID: Requester name contains disallowed control characters or ';'"
    return True, requester, None


def validate_seats(raw_seats):
    """Validate that seats is a whole integer between 1 and 4 inclusive."""
    if isinstance(raw_seats, bool):
        return False, None, "INVALID: Choose 1 to 4 whole seats"

    if isinstance(raw_seats, int):
        seats = raw_seats
    elif isinstance(raw_seats, str) and _INT_PATTERN.match(raw_seats):
        seats = int(raw_seats.strip())
    else:
        return False, None, "INVALID: Choose 1 to 4 whole seats"

    if seats < MIN_SEATS or seats > MAX_SEATS:
        return False, None, "INVALID: Choose 1 to 4 whole seats"
    return True, seats, None


def validate_request(raw_requester, raw_seats):
    """Validate both requester and seats inputs for a reservation request."""
    ok_req, requester, err_req = validate_requester(raw_requester)
    if not ok_req:
        return False, None, None, err_req

    ok_seats, seats, err_seats = validate_seats(raw_seats)
    if not ok_seats:
        return False, None, None, err_seats

    return True, requester, seats, None
