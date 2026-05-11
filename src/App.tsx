import { useEffect, useRef, useState } from "react";
import {
  Phone,
  MapPin,
  Mail,
  ArrowUpRight,
  Search,
  Building2,
  Home,
  Briefcase,
  Landmark,
  TreePine,
  KeyRound,
  HardHat,
  Gem,
  TrendingUp,
  ScrollText,
  Menu,
  X,
  Star,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";

import p5 from "@/assets/property-5.jpg";
import p6 from "@/assets/property-6.jpg";
import p7 from "@/assets/property-7.jpg";


const PHONE = "+919838885588";
const PHONE_DISPLAY = "+91 98388 85588";
const WHATSAPP = "919838885588";
const ADDRESS =
  "Shop No 3, Block Market, Picnic Spot Rd, Opp Union Bank, Khurram Nagar, Lucknow, UP 226022";
const MAP_URL = "https://maps.app.goo.gl/w1maepfijNKjSLXE6";

// Authentic green WhatsApp glyph (real brand mark)
function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fill="#25D366"
        d="M16.001 3.2C8.93 3.2 3.2 8.93 3.2 16c0 2.255.59 4.46 1.713 6.4L3.2 28.8l6.56-1.69A12.78 12.78 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.072 3.2 16.001 3.2z"
      />
      <path
        fill="#fff"
        d="M22.86 19.51c-.34-.17-2.01-.99-2.32-1.1-.31-.11-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.25-.74.08-.34-.17-1.43-.53-2.72-1.68-1.01-.9-1.69-2-1.89-2.34-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.08-.17-.77-1.86-1.06-2.55-.28-.67-.57-.58-.77-.59-.2-.01-.43-.01-.66-.01-.23 0-.6.08-.91.43-.31.34-1.2 1.17-1.2 2.86 0 1.69 1.23 3.32 1.4 3.55.17.23 2.42 3.7 5.86 5.18.82.35 1.45.56 1.95.72.82.26 1.57.22 2.16.13.66-.1 2.01-.82 2.3-1.61.28-.79.28-1.47.2-1.61-.08-.14-.31-.23-.65-.4z"
      />
    </svg>
  );
}

const services = [
  { icon: Building2, title: "Luxury Properties", desc: "Curated premium residences and signature estates." },
  { icon: Home, title: "Home Buying & Sales", desc: "Find your next home or sell with confidence." },
  { icon: Briefcase, title: "Office Space Leasing", desc: "Workspaces that fit your business and budget." },
  { icon: Landmark, title: "Commercial Consulting", desc: "Strategy for retail, office and mixed-use assets." },
  { icon: TreePine, title: "Land Buying & Sales", desc: "Plots and land parcels with verified titles." },
  { icon: KeyRound, title: "Rentals & Lease-out", desc: "Residential and commercial rental management." },
  { icon: HardHat, title: "New Construction", desc: "Built-to-spec projects and turnkey development." },
  { icon: Gem, title: "International Property", desc: "Cross-border buying and sales advisory." },
  { icon: TrendingUp, title: "Investment Consulting", desc: "Data-led decisions for long-term returns." },
  { icon: ScrollText, title: "Mortgage & Lending", desc: "Loan structuring and lender introductions." },
];

const properties = [
  { img: p1, tag: "Residential", title: "Modern Mid-Rise Residences", location: "Lucknow" },
  { img: p5, tag: "Luxury", title: "Garden View Apartments", location: "Lucknow" },
  { img: p6, tag: "Villa", title: "Private Pool Villa", location: "Lucknow" },
  { img: p2, tag: "Apartment", title: "Premium Tower Residence", location: "Central Lucknow" },
  { img: p7, tag: "Commercial", title: "Grade-A Office Tower", location: "Lucknow" },
  { img: p3, tag: "New Construction", title: "Pre-Launch Development", location: "Lucknow" },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, shown };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(20px)",
        transition: `opacity .9s cubic-bezier(.2,.65,.3,1) ${delay}ms, transform .9s cubic-bezier(.2,.65,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Residential", "Luxury", "Commercial", "Villa"];
  const filtered =
    filter === "All" ? properties : properties.filter((p) => p.tag === filter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = (msg: string) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/85 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
          <a href="#top" className="flex items-center gap-3">
            <span
              className={`font-serif text-2xl tracking-tight ${
                scrolled ? "text-foreground" : "text-background"
              }`}
            >
              Lucknow Real <span className="text-gold">Estates</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-10 text-sm">
            {[
              ["Services", "#services"],
              ["Portfolio", "#portfolio"],
              ["About", "#about"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={`transition-colors hover:text-gold ${
                  scrolled ? "text-foreground/80" : "text-background/90"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${PHONE}`}
              className={`text-sm flex items-center gap-2 transition ${
                scrolled ? "text-foreground" : "text-background"
              }`}
            >
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={wa("Hello, I'd like to enquire about your services.")}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-gold-foreground hover:opacity-90 transition"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <button
            className={`lg:hidden ${scrolled ? "text-foreground" : "text-background"}`}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-primary text-primary-foreground flex flex-col">
          <div className="flex items-center justify-between h-20 px-6">
            <span className="font-serif text-2xl">
              Lucknow Real <span className="text-gold">Estates</span>
            </span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-6 mt-8 font-serif text-3xl">
            {[
              ["Services", "#services"],
              ["Portfolio", "#portfolio"],
              ["About", "#about"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-auto p-6 flex flex-col gap-3">
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-3"
            >
              <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
            <a
              href={wa("Hello, I'd like to enquire about your services.")}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-gold-foreground"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* HERO */}
      <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="Premium residential property"
            className="h-full w-full object-cover ken-burns"
            width={1920}
            height={1280}
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-end pb-20 lg:pb-28">
          <Reveal>
            <p className="eyebrow text-gold mb-6">
              <span className="gold-line mr-3" />
              Lucknow · Est. Real Estate Advisory
            </p>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="font-serif text-background text-5xl sm:text-6xl lg:text-8xl leading-[0.95] max-w-5xl text-balance">
              Properties chosen with{" "}
              <em className="text-gold not-italic">intention.</em>
            </h1>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-8 text-background/85 max-w-xl text-base lg:text-lg leading-relaxed">
              From luxury residences to commercial assets — we advise, source
              and close with discretion across Lucknow and beyond.
            </p>
          </Reveal>
          <Reveal delay={450}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-medium text-gold-foreground hover:opacity-90 transition"
              >
                Browse portfolio
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href={wa("Hi, I'd like to schedule a property tour.")}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-background/40 px-7 py-4 text-sm text-background hover:bg-background hover:text-foreground transition"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Schedule a tour
              </a>
            </div>
          </Reveal>

          {/* Scroll cue */}
          <div className="hidden lg:block absolute right-10 bottom-10 text-background/70 text-xs tracking-[0.3em] uppercase">
            <div className="rotate-90 origin-right">Scroll</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-20 grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {[
            { v: "15+", l: "Services Offered" },
            { v: "900+", l: "Happy Customers" },
            { v: "4.90", l: "Average Rating" },
            { v: "31", l: "Customer Reviews" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 100}>
              <div className="text-center lg:text-left">
                <div className="font-serif text-5xl lg:text-6xl text-gold">
                  {s.v}
                </div>
                <div className="mt-2 text-xs tracking-[0.25em] uppercase text-primary-foreground/70">
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-4">
                <span className="gold-line mr-3" />
                What we do
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
                A complete real estate practice — under one roof.
              </h2>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Whether you're buying your first home, leasing office space, or
                building a portfolio, our advisors handle every step with
                discretion and clarity.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 80}>
                <div className="group bg-background p-8 h-full transition-colors hover:bg-accent cursor-default">
                  <s.icon className="h-7 w-7 text-gold mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-serif text-xl mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-24 lg:py-32 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <Reveal>
              <p className="eyebrow mb-4">
                <span className="gold-line mr-3" />
                Selected portfolio
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl leading-tight max-w-2xl">
                A glimpse of properties we've represented.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 text-xs tracking-[0.2em] uppercase rounded-full border transition ${
                      filter === f
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-transparent text-foreground/70 border-border hover:border-gold hover:text-gold"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Search bar */}
          <Reveal delay={200}>
            <div className="mb-12 flex items-center gap-3 bg-background border border-border rounded-full px-5 py-3 max-w-2xl">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by location, type or keyword…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
              />
              <a
                href={wa("Hi, I'm searching for a property in Lucknow.")}
                target="_blank"
                rel="noopener"
                className="text-xs uppercase tracking-[0.2em] text-gold hover:underline"
              >
                Enquire
              </a>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((p, i) => (
              <Reveal key={p.title + i} delay={(i % 3) * 100}>
                <a
                  href={wa(`Hi, I'd like more details about: ${p.title}`)}
                  target="_blank"
                  rel="noopener"
                  className="group block"
                >
                  <div className="relative overflow-hidden bg-muted aspect-[4/5]">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-background/95 backdrop-blur px-3 py-1 text-[10px] tracking-[0.2em] uppercase">
                      {p.tag}
                    </div>
                    <div className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-gold flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      <ArrowUpRight className="h-4 w-4 text-gold-foreground" />
                    </div>
                  </div>
                  <div className="pt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-xl">{p.title}</h3>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {p.location}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <Reveal>
            <p className="eyebrow mb-4 justify-center inline-flex">
              <span className="gold-line mr-3" />
              About us
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
              Local expertise. Considered advice.
            </h2>
            <p className="mt-8 text-muted-foreground leading-relaxed text-lg">
              Based in Khurram Nagar, Lucknow, we work with homeowners,
              investors and businesses across residential, commercial and
              luxury segments. Our role is simple: understand what matters to
              you, then bring you the right property — without pressure.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 max-w-md mx-auto">
              <div className="border-t border-border pt-5">
                <div className="font-serif text-3xl text-gold">15+</div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">
                  Service Lines
                </p>
              </div>
              <div className="border-t border-border pt-5">
                <div className="font-serif text-3xl text-gold flex items-center justify-center gap-2">
                  4.90 <Star className="h-4 w-4 fill-gold text-gold" />
                </div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">
                  Client Rating
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative overflow-hidden">
        <img
          src={p5}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-10 py-24 lg:py-28 text-center text-primary-foreground">
          <Reveal>
            <p className="eyebrow text-gold mb-5">
              <span className="gold-line mr-3" /> Let's talk
            </p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-tight text-balance">
              Ready to find your next address?
            </h2>
            <p className="mt-6 text-primary-foreground/80 max-w-xl mx-auto">
              Tell us what you're looking for. We'll send curated options the
              same day.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={wa("Hi, I'd like to discuss a property requirement.")}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-medium text-gold-foreground hover:opacity-90 transition"
              >
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-7 py-4 text-sm hover:bg-primary-foreground hover:text-primary transition"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 lg:py-32 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-4">
              <span className="gold-line mr-3" /> Visit / Reach us
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
              Drop in or get in touch.
            </h2>
            <div className="mt-10 space-y-6">
              <a
                href={`tel:${PHONE}`}
                className="flex items-start gap-4 group"
              >
                <span className="mt-1 h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center group-hover:border-gold transition">
                  <Phone className="h-4 w-4 text-gold" />
                </span>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Call
                  </div>
                  <div className="font-serif text-xl">{PHONE_DISPLAY}</div>
                </div>
              </a>
              <a
                href={wa("Hello, I'd like to enquire about your services.")}
                target="_blank"
                rel="noopener"
                className="flex items-start gap-4 group"
              >
                <span className="mt-1 h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center group-hover:border-gold transition">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    WhatsApp
                  </div>
                  <div className="font-serif text-xl">{PHONE_DISPLAY}</div>
                </div>
              </a>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener"
                className="flex items-start gap-4 group"
              >
                <span className="mt-1 h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center group-hover:border-gold transition">
                  <MapPin className="h-4 w-4 text-gold" />
                </span>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Office
                  </div>
                  <div className="font-serif text-lg leading-snug max-w-sm">
                    {ADDRESS}
                  </div>
                  <div className="mt-1 text-xs text-gold underline-offset-4 group-hover:underline">
                    Get directions →
                  </div>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const msg = `Hello Lucknow Real Estates,

Name: ${fd.get("name")}
Phone: ${fd.get("phone")}
Interest: ${fd.get("interest")}

${fd.get("message")}`;
                window.open(wa(msg), "_blank");
              }}
              className="bg-background border border-border p-8 lg:p-12 space-y-6"
            >
              <h3 className="font-serif text-2xl">Send an enquiry</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Name
                  </span>
                  <input
                    name="name"
                    required
                    maxLength={80}
                    className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2"
                  />
                </label>
                <label className="block">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Phone
                  </span>
                  <input
                    name="phone"
                    required
                    maxLength={20}
                    className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Interested in
                </span>
                <select
                  name="interest"
                  className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2"
                >
                  {[
                    "Buying a home",
                    "Selling a property",
                    "Renting / Leasing",
                    "Commercial space",
                    "Investment",
                    "Other",
                  ].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Message
                </span>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={800}
                  className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 resize-none"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm text-primary-foreground hover:bg-gold hover:text-gold-foreground transition"
              >
                Send via WhatsApp <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section id="map" className="bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 lg:pt-24 pb-10">
          <Reveal>
            <p className="eyebrow mb-4">
              <span className="gold-line mr-3" /> Find us
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight max-w-2xl">
              Visit our office in Khurram Nagar.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">{ADDRESS}</p>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="relative w-full h-[420px] lg:h-[520px] border-y border-border overflow-hidden">
            <iframe
              title="Lucknow real Estates location"
              src="https://www.google.com/maps?q=Khurram+Nagar+Picnic+Spot+Road+Lucknow&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[20%]"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-8 flex flex-wrap gap-3">
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-medium text-gold-foreground hover:opacity-90 transition"
            >
              <MapPin className="h-4 w-4" /> Get directions
            </a>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm hover:border-gold hover:text-gold transition"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="font-serif text-3xl">
              Lucknow Real <span className="text-gold">Estates</span>
            </div>
            <p className="mt-4 text-primary-foreground/70 max-w-sm leading-relaxed">
              Real estate advisory across residential, commercial and luxury
              segments in Lucknow.
            </p>
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs tracking-[0.25em] uppercase text-gold mb-4">
              Office
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              {ADDRESS}
            </p>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener"
              className="inline-block mt-3 text-sm text-gold hover:underline"
            >
              Get directions →
            </a>
          </div>
          <div className="lg:col-span-4">
            <div className="text-xs tracking-[0.25em] uppercase text-gold mb-4">
              Contact
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center gap-2 hover:text-gold"
                >
                  <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={wa("Hello Lucknow Real Estates")}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 hover:text-gold"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/60">
            <p>© {new Date().getFullYear()} Lucknow Real Estates · All rights reserved.</p>
            <p>Lucknow, Uttar Pradesh</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={wa("Hi, I'd like to enquire about a property.")}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-background shadow-2xl border border-border flex items-center justify-center hover:scale-105 transition"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
