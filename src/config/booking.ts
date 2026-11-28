/**
 * The clinic's dedicated online appointment booking page (Healthray).
 *
 * This website does not take bookings itself. Every "Book Appointment" /
 * "Book consultation" button, and any booking-related enquiry, should send the
 * visitor here. Change it in this one place if the clinic's booking link moves.
 */
export const BOOKING_URL =
  "https://booking.healthray.com/doctor?tid=81838c5d4196454760c5dbefdb5f3e09V181zmInhA57Ea4NQ004ig==";

/** Props for an <a> that opens the booking page in a new tab. */
export const bookingLinkProps = {
  href: BOOKING_URL,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
