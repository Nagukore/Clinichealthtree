import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import { bookingLinkProps } from "../config/booking";

/* ================= CLINIC DETAILS ================= */
/* Single source of truth so the number never drifts between sections. */
const CLINIC = {
  phone: "+918073718255",
  phoneDisplay: "+91 80737 18255",
  /** International format, no "+" or spaces - what wa.me expects. */
  whatsapp: "918073718255",
  email: "healthtreeclinique@gmail.com",
  addressLines: ["1358, AECS Layout, A-Block, 60 Feet Road", "Singasandra, Bangalore 560068"],
  mapsQuery: "1358, AECS Layout, Singasandra, Bangalore",
  hours: [
    { days: "Mon – Sat", time: "7:00 AM – 10:00 PM" },
    { days: "Sunday", time: "7:00 AM – 1:00 PM" },
  ],
};

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  CLINIC.mapsQuery
)}`;

/* ================= MAP ================= */

/**
 * Click-to-load Google Map.
 *
 * The Maps embed pulls roughly a megabyte of third-party JavaScript and blocks
 * the main thread while it boots. Most visitors only want the address or a
 * directions link, so the iframe is only mounted once someone asks for it.
 */
function MapEmbed() {
  const [showMap, setShowMap] = useState(false);

  if (showMap) {
    return (
      <iframe
        src={`https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapsQuery)}&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Clinic location"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 bg-slate-100 p-6 text-center">
      {/* Faint grid so the panel reads as a map placeholder, not a blank box. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(#0d9488 1px, transparent 1px), linear-gradient(90deg, #0d9488 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative flex flex-col items-center gap-3">
        <span className="rounded-xl bg-teal-600 p-2.5 text-white shadow-sm">
          <MapPin size={20} />
        </span>
        <p className="max-w-xs text-[13px] font-medium leading-snug text-slate-700">
          {CLINIC.addressLines.join(", ")}
        </p>
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setShowMap(true)}
            className="rounded-full bg-slate-900 px-4 py-2 text-[11.5px] font-semibold text-white transition hover:bg-slate-700"
          >
            Load map
          </button>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-4 py-2 text-[11.5px] font-semibold text-teal-700 ring-1 ring-teal-200 transition hover:bg-teal-50"
          >
            Get directions
          </a>
        </div>
      </div>
    </div>
  );
}

/* ================= CONTACT PANEL ================= */

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 p-4 sm:p-5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 ring-1 ring-inset ring-teal-100">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
        <div className="mt-1 text-[13px] leading-relaxed text-slate-700">{children}</div>
      </div>
    </div>
  );
}

function ContactPanel() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      {/* Primary actions first - most visitors want to call, not type. */}
      <div className="border-b border-slate-100 bg-slate-50/80 p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Speak to us now
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a
            href={`tel:${CLINIC.phone}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-3 py-3 text-[12.5px] font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            <Phone size={15} /> Call
          </a>
          <a
            href={`https://wa.me/${CLINIC.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-[12.5px] font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 hover:text-teal-700"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
        </div>
      </div>

      {/* One panel of rows, rather than four separate floating cards. On tablet
          the rows sit two-up so the column is not a tall thin ribbon. */}
      <div className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-1 lg:divide-y">
        <DetailRow icon={<Phone size={15} />} label="Phone">
          <a href={`tel:${CLINIC.phone}`} className="font-semibold text-teal-700 hover:underline">
            {CLINIC.phoneDisplay}
          </a>
        </DetailRow>

        <DetailRow icon={<Mail size={15} />} label="Email">
          <a
            href={`mailto:${CLINIC.email}`}
            className="break-all font-medium text-teal-700 hover:underline"
          >
            {CLINIC.email}
          </a>
        </DetailRow>

        <DetailRow icon={<MapPin size={15} />} label="Clinic address">
          {CLINIC.addressLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-semibold text-teal-700 hover:underline"
          >
            <Navigation size={12} /> Get directions
          </a>
        </DetailRow>

        <DetailRow icon={<Clock size={15} />} label="Opening hours">
          {CLINIC.hours.map((h) => (
            <p key={h.days} className="flex justify-between gap-4">
              <span className="text-slate-500">{h.days}</span>
              <span className="font-medium tabular-nums">{h.time}</span>
            </p>
          ))}
        </DetailRow>
      </div>
    </div>
  );
}

/* ================= BOOKING CARD ================= */

/**
 * Appointments (and any booking issues) are handled on the clinic's dedicated
 * booking page, so this section points there instead of collecting enquiries.
 */
const BOOKING_STEPS = [
  { title: "Choose your doctor", desc: "Pick the specialist you would like to see." },
  { title: "Select a date & time", desc: "Choose a slot that suits you." },
  { title: "Visit the clinic", desc: "Come in at your booked time in Singasandra." },
];

function BookingCard() {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-inset ring-teal-100">
        <CalendarCheck size={22} />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 sm:text-xl">Book an appointment</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
        Book your consultation online in a few steps. Our booking page shows the doctors and
        timings available.
      </p>

      <ol className="mt-6 space-y-4">
        {BOOKING_STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-[12px] font-semibold text-white">
              {i + 1}
            </span>
            <div>
              <p className="text-[13.5px] font-semibold text-slate-800">{step.title}</p>
              <p className="text-[12.5px] text-slate-500">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <a
        {...bookingLinkProps}
        className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
      >
        <CalendarCheck size={16} />
        Book appointment
        <ArrowUpRight
          size={15}
          className="opacity-80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>

      <div className="mt-5 rounded-xl bg-slate-50 p-3.5 text-[12.5px] leading-relaxed text-slate-600 ring-1 ring-inset ring-slate-100">
        Need to reschedule, cancel or have an issue with a booking? Please use the{" "}
        <a {...bookingLinkProps} className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
          booking page
        </a>
        .
      </div>

      <p className="mt-auto pt-5 text-center text-[11.5px] leading-relaxed text-slate-400">
        For medical emergencies please call{" "}
        <a href={`tel:${CLINIC.phone}`} className="font-medium text-teal-700 hover:underline">
          {CLINIC.phoneDisplay}
        </a>
        .
      </p>
    </div>
  );
}

/* ================= SECTION ================= */

function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-white to-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-100/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-800">
            Contact us
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Get in touch
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-500 sm:text-base">
            Book an appointment online, call us, or find your way to the clinic. We are open seven
            days a week in Singasandra.
          </p>
        </div>

        {/* Booking is the main action, so the booking card comes first on
            phones and takes the wider left column on desktop. The contact
            panel and map sit alongside it. */}
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <BookingCard />
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-6 lg:sticky lg:top-24">
              <ContactPanel />
              <div className="h-56 overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-200 sm:h-64 lg:h-72">
                <MapEmbed />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
