import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { DigitInput } from "@/components/ui/digit-input";
import "./Contact.css";
import LiquidMetalButton from "../../LiquidMetalButton/LiquidMetalButton";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_OPTIONS = [
  "Branding & Identity",
  "Web Design & Development",
  "SEO & Content Strategy",
  "Social Media Marketing",
  "Performance Marketing",
  "Motion & 3D Direction",
];

const BUDGET_OPTIONS = [
  "$5k – $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k+",
];

const TIMELINE_OPTIONS = [
  "ASAP (2–4 Weeks)",
  "1–2 Months",
  "Flexible / Exploring",
];

const CALL_SLOTS = [
  { day: "Tomorrow", time: "11:00 AM IST" },
  { day: "Thu", time: "03:30 PM IST" },
  { day: "Fri", time: "06:00 PM IST" },
];

const CONTACT_FAQS = [
  {
    q: "How quickly do you respond to new project inquiries?",
    a: "We review every brief personally and respond within 24 business hours with either a tailored discovery call link or clarifying questions.",
  },
  {
    q: "What should we prepare before our first discovery call?",
    a: "Nothing formal is required—just a brief sense of your goals, timeline, and any references you admire. If you have an existing deck or site, feel free to share it.",
  },
  {
    q: "Do you work with international clients outside India?",
    a: "Yes. Over 60% of our partners are across North America, Europe, and the Middle East, with overlapping async and live collaboration hours.",
  },
  {
    q: "Can we start with a strategy or brand sprint before committing to a full build?",
    a: "Absolutely. Many clients begin with a focused 2-week Brand or UX Discovery Sprint before greenlighting full production.",
  },
];

function getCityTime(timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export default function Contact() {
  const pageRef = useRef(null);
  const submitBtnRef = useRef(null);

  const [selectedServices, setSelectedServices] = useState([
    "Branding & Identity",
  ]);
  const [budget, setBudget] = useState("$10k – $25k");
  const [timeline, setTimeline] = useState("1–2 Months");
  const [selectedSlot, setSelectedSlot] = useState(CALL_SLOTS[0]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [clockTick, setClockTick] = useState(0);

  // Live studio clocks
  useEffect(() => {
    const id = setInterval(() => setClockTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, []);

  const studioTimes = useMemo(
    () => [
      { city: "Pune / Mumbai", zone: "IST", time: getCityTime("Asia/Kolkata") },
      { city: "London", zone: "GMT", time: getCityTime("Europe/London") },
      { city: "New York", zone: "EST", time: getCityTime("America/New_York") },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clockTick],
  );

  // GSAP entrance & scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ct-hero-stagger", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray(".ct-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((s) => s !== service)
          : prev
        : [...prev, service],
    );
  };

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1600);
  };

  // Magnetic button effect
  const handleMagneticMove = (e) => {
    const btn = submitBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
  };

  const handleMagneticLeave = () => {
    const btn = submitBtnRef.current;
    if (!btn) return;
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <div ref={pageRef} className="ct-root">
      {/* ─── 1. ARCHITECTURAL HERO + LIVE TIMEZONES ─────────────────── */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24 border-b border-neutral-200/80">
        <div className="ct-grid-bg" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ct-hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-100/90 border border-neutral-200/90 text-neutral-800 text-xs font-medium tracking-wider uppercase mb-7 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            <span>Accepting New Partners — 2026</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="ct-hero-stagger main-heading text-neutral-950">
                Let’s Build Something{" "}
                <span className="main-heading-accent ct-accent-gradient">
                  Unforgettable.
                </span>
              </h1>
              <p className="ct-hero-stagger mt-6 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                Tell us where your brand is headed. Configure your interactive
                project brief below, or book a direct 15-minute chemistry call
                with our founders.
              </p>
            </div>

            {/* Live Studio Timezones */}
            <div className="lg:col-span-4 ct-hero-stagger">
              <div className="rounded-2xl border border-neutral-200/80 bg-white/90 backdrop-blur-xs p-5 shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-3.5">
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-neutral-500" />
                    Studio Clocks
                  </span>
                  <span className="text-emerald-600 font-semibold">
                    ● Online
                  </span>
                </div>
                <div className="space-y-2.5">
                  {studioTimes.map((item) => (
                    <div
                      key={item.city}
                      className="flex items-center justify-between text-xs border-t border-neutral-100 pt-2 first:border-t-0 first:pt-0"
                    >
                      <span className="font-medium text-neutral-800">
                        {item.city}
                      </span>
                      <span className="font-mono text-neutral-500">
                        {item.time}{" "}
                        <span className="text-neutral-400">{item.zone}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. INTERACTIVE PROJECT BRIEF BUILDER ───────────────────── */}
      <section className="py-16 sm:py-24 lg:py-28 bg-white" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Channels + Live Brief Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              {/* Live Brief Summary Card */}
              <div className="ct-glass-card p-7 sm:p-8">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-5">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Live Brief Snapshot
                  </span>
                  <span>PROBUS // 01</span>
                </div>

                <div className="space-y-5">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
                      Selected Scope ({selectedServices.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedServices.map((srv) => (
                        <span
                          key={srv}
                          className="px-3 py-1 rounded-full gradient-button text-white text-xs font-medium"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-200/70">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                        Investment
                      </span>
                      <span className="text-sm font-semibold text-neutral-950">
                        {budget}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                        Timeline
                      </span>
                      <span className="text-sm font-semibold text-neutral-950">
                        {timeline}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-200/70">
                    <span className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
                      Preferred Call Slot
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CALL_SLOTS.map((slot) => {
                        const active =
                          selectedSlot.day === slot.day &&
                          selectedSlot.time === slot.time;
                        return (
                          <button
                            key={`${slot.day}-${slot.time}`}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                              active
                                ? "gradient-button text-white "
                                : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400"
                            }`}
                          >
                            <Calendar className="w-3 h-3 opacity-70" />
                            <span>
                              {slot.day} · {slot.time}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Channels (Click to Copy) */}
              <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-6 space-y-4">
                <span className="block text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                  Direct Channels (Click to Copy)
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy("email", "hello@probusstudio.com")}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white border border-neutral-200/80 hover:border-neutral-950 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-neutral-500 group-hover:text-neutral-950" />
                    <span className="text-sm font-medium text-neutral-900">
                      hello@probusstudio.com
                    </span>
                  </div>
                  {copiedField === "email" ? (
                    <span className="text-xs font-mono text-emerald-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy("phone", "+91 98200 00000")}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white border border-neutral-200/80 hover:border-neutral-950 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-neutral-500 group-hover:text-neutral-950" />
                    <span className="text-sm font-medium text-neutral-900">
                      +91 98200 00000
                    </span>
                  </div>
                  {copiedField === "phone" ? (
                    <span className="text-xs font-mono text-emerald-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900" />
                  )}
                </button>

                <div className="flex items-center justify-between pt-2 text-xs text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Pune, India · Worldwide
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Replies &lt; 24h
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form / Confirmation */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="ct-glass-card p-8 sm:p-12 text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-neutral-950 text-white flex items-center justify-center mx-auto mb-6">
                      <Check className="w-6 h-6 text-emerald-400" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400">
                      Brief Received
                    </span>
                    <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 font-google">
                      Thank you,{" "}
                      <span className="ct-serif-italic ct-accent-gradient font-normal">
                        {formData.name}.
                      </span>
                    </h2>
                    <p className="mt-4 text-base text-neutral-600 max-w-md mx-auto leading-relaxed">
                      We’ve logged your inquiry for{" "}
                      <strong className="text-neutral-900">
                        {selectedServices.join(", ")}
                      </strong>{" "}
                      ({budget}) and noted your preferred slot (
                      {selectedSlot.day}, {selectedSlot.time}). Expect a reply
                      at{" "}
                      <span className="underline">{formData.email}</span>{" "}
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 text-xs font-semibold uppercase tracking-widest text-neutral-900 hover:border-neutral-950 transition-colors cursor-pointer"
                    >
                      <span>Send Another Brief</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-12"
                  >
                    {/* Step 01: Services */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400">
                          01 / What are we building?
                        </span>
                        <span className="text-xs text-neutral-400">
                          Select one or more
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {SERVICE_OPTIONS.map((service) => {
                          const active = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all duration-300 cursor-pointer ${
                                active
                                  ? "gradient-button text-white  shadow-xs"
                                  : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-900"
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 02: Budget */}
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-4">
                        02 / Estimated Investment
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {BUDGET_OPTIONS.map((opt) => {
                          const active = budget === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setBudget(opt)}
                              className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-300 cursor-pointer ${
                                active
                                  ? "gradient-button text-white"
                                  : "bg-neutral-50/70 text-neutral-700 border-neutral-200 hover:border-neutral-900"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 03: Timeline */}
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-4">
                        03 / Ideal Launch Window
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {TIMELINE_OPTIONS.map((opt) => {
                          const active = timeline === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setTimeline(opt)}
                              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all duration-300 cursor-pointer ${
                                active
                                  ? "gradient-button text-white"
                                  : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-900"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 04: Contact Details */}
                    <div className="space-y-6">
                      <span className="block text-xs font-mono uppercase tracking-[0.2em] text-neutral-400">
                        04 / Your Details
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="ct-input-group">
                          <DigitInput
                            type="text"
                            required
                            placeholder="Your Full Name *"
                            value={formData.name}
                            onValueChange={(val) =>
                              setFormData({ ...formData, name: val })
                            }
                            wrapperClassName="text-left text-base font-normal tracking-normal leading-normal"
                            displayClassName="justify-start text-[#090a0f]"
                            placeholderClassName="text-[#a1a1aa]"
                            className="ct-input !text-left !text-transparent caret-[#090a0f] placeholder:text-transparent"
                          />
                          <span className="ct-input-line" />
                        </div>

                        <div className="ct-input-group">
                          <DigitInput
                            type="email"
                            required
                            placeholder="Work Email *"
                            value={formData.email}
                            onValueChange={(val) =>
                              setFormData({
                                ...formData,
                                email: val,
                              })
                            }
                            wrapperClassName="text-left text-base font-normal tracking-normal leading-normal"
                            displayClassName="justify-start text-[#090a0f]"
                            placeholderClassName="text-[#a1a1aa]"
                            className="ct-input !text-left !text-transparent caret-[#090a0f] placeholder:text-transparent"
                          />
                          <span className="ct-input-line" />
                        </div>
                      </div>

                      <div className="ct-input-group">
                        <DigitInput
                          type="text"
                          placeholder="Company Name or Current Website URL"
                          value={formData.company}
                          onValueChange={(val) =>
                            setFormData({
                              ...formData,
                              company: val,
                            })
                          }
                          wrapperClassName="text-left text-base font-normal tracking-normal leading-normal"
                          displayClassName="justify-start text-[#090a0f]"
                          placeholderClassName="text-[#a1a1aa]"
                          className="ct-input !text-left !text-transparent caret-[#090a0f] placeholder:text-transparent"
                        />
                        <span className="ct-input-line" />
                      </div>

                      <div className="ct-input-group">
                        <DigitInput
                          type="text"
                          rows={4}
                          placeholder="Tell us about your project goals, challenges, or inspiration..."
                          value={formData.message}
                          onValueChange={(val) =>
                            setFormData({
                              ...formData,
                              message: val,
                            })
                          }
                          wrapperClassName="text-left text-base font-normal tracking-normal leading-normal"
                          displayClassName="justify-start text-[#090a0f]"
                          placeholderClassName="text-[#a1a1aa]"
                          className="ct-input resize-none !text-left !text-transparent caret-[#090a0f] placeholder:text-transparent"
                        />
                        <span className="ct-input-line" />
                      </div>

                     
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      {/* <button
                        ref={submitBtnRef}
                        type="submit"
                        onMouseMove={handleMagneticMove}
                        onMouseLeave={handleMagneticLeave}
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-neutral-950 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors cursor-pointer shadow-md"
                      >
                        <span>Submit Project Brief</span>
                        <Send className="w-3.5 h-3.5" />
                      </button> */}
                      <LiquidMetalButton ref={submitBtnRef} label="Submit Project Breif" />
                      <span className="text-xs text-neutral-400">
                        NDA available upon request.
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. EDITORIAL FAQ ACCORDION ─────────────────────────────── */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#faf9f6] border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 ct-reveal">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/80 shadow-2xs mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-800">
                  FAQ
                </span>
              </div>

              <h2
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.02em] leading-[1.04] text-neutral-950"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Questions?
                <br />
                We are here to help
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-neutral-200/80 border-b border-neutral-200/80">
              {CONTACT_FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.q} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className="text-xl sm:text-2xl text-neutral-300 group-hover:text-neutral-500 transition-colors w-6 shrink-0 select-none"
                          style={{
                            fontFamily: "'Instrument Serif', Georgia, serif",
                          }}
                        >
                          {index + 1}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-neutral-900 group-hover:text-neutral-950 transition-colors">
                          {faq.q}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full bg-white border border-neutral-200/80 shadow-2xs flex items-center justify-center shrink-0 text-neutral-500 group-hover:border-neutral-300 group-hover:text-neutral-900 transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 bg-neutral-950 text-white border-neutral-950"
                            : ""
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pl-10 sm:pl-12 pr-12 pt-3 pb-1 text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
