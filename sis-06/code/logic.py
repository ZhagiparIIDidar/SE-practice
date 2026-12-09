"""Core reservation logic for ClubSeat."""

from validation import validate_request

DEFAULT_CAPACITY = 10


class ReservationLedger:
    """Tracks remaining workshop seats and confirmed requester names."""

    def __init__(self, capacity=DEFAULT_CAPACITY):
        self.capacity = capacity
        self.remaining = capacity
        self.confirmed_requesters = set()
        self.records = []

    def process_request(self, raw_requester, raw_seats):
        """Evaluate a reservation request against validation, duplicate, and capacity rules."""
        ok, requester, seats, err = validate_request(raw_requester, raw_seats)
        if not ok:
            result = {
                "status": "INVALID",
                "message": err,
                "remaining": self.remaining,
            }
            self.records.append(result)
            return result

        if requester.lower() in self.confirmed_requesters:
            result = {
                "status": "REJECTED",
                "message": "REJECTED: Duplicate reservation for requester",
                "remaining": self.remaining,
            }
            self.records.append(result)
            return result

        if seats > self.remaining:
            result = {
                "status": "REJECTED",
                "message": "REJECTED: Not enough seats remaining",
                "remaining": self.remaining,
            }
            self.records.append(result)
            return result

        self.remaining -= seats
        self.confirmed_requesters.add(requester.lower())
        result = {
            "status": "CONFIRMED",
            "message": f"CONFIRMED: Reserved {seats} seat(s) for {requester}",
            "remaining": self.remaining,
        }
        self.records.append(result)
        return result
