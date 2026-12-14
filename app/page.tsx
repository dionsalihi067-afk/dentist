"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Camera, Briefcase, Menu, Phone, Sparkles, X } from "lucide-react";

const ToothScene = dynamic(() => import("@/components/ToothScene"), { ssr: false });

const navItems = [
  ["Home", "#home"], ["About Us", "#about"], ["Treatments", "#treatments"],
  ["Our Team", "#team"], ["Smile Gallery", "#gallery"], ["Contact", "#contact"],
];

const services = [
  ["01", "General Dentistry", "Thoughtful everyday care to protect the health of your smile."],
  ["02", "Cosmetic Dentistry", "Natural-looking refinements designed around your facial harmony."],
  ["03", "Dental Implants", "Precise, lasting tooth replacement that feels entirely your own."],
  ["04", "Teeth Whitening", "A brighter smile with carefully tailored, professional treatment."],
  ["05", "Orthodontics", "Discreet alignment options for comfort, confidence and function."],
  ["06", "Dental Veneers", "Ultra-fine ceramic artistry for beautifully balanced proportions."],
  ["07", "Root Canal Treatment", "Gentle restorative care focused on relief and long-term comfort."],
  ["08", "Pediatric Dentistry", "Calm, positive visits that help young smiles build healthy habits."],
] as const;

const testimonials = [
  { quote: "The entire experience felt calm, considered and genuinely personal.", name: "Demo testimonial", role: "Illustrative patient story" },
  { quote: "Every detail was explained with clarity, from the first conversation onward.", name: "Demo testimonial", role: "Illustrative patient story" },
  { quote: "A beautifully different approach — quiet, precise and completely reassuring.", name: "Demo testimonial", role: "Illustrative patient story" },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [testimonial, setTestimonial] = useState(0);
  const [compare, setCompare] = useState(52);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });
  const heroVisualY = useTransform(scrollYProgress, [0, 0.24], [0, 55]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    const onScroll = () => setNavScrolled(window.scrollY > 80);
    const onPointerMove = (event: PointerEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let frame = 0;
    if (!reduceMotion) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const raf = (time: number) => { lenis?.raf(time); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    if (loading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => setTestimonial((current) => (current + 1) % testimonials.length), 6500);
    return () => window.clearInterval(interval);
  }, [loading]);

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Record<string, string> = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const date = String(data.get("date") || "").trim();
    const time = String(data.get("time") || "").trim();
    if (name.length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (phone.replace(/\D/g, "").length < 7) nextErrors.phone = "Enter a valid phone number.";
    if (!service) nextErrors.service = "Choose a preferred service.";
    if (!date) nextErrors.date = "Choose a preferred date.";
    if (!time) nextErrors.time = "Choose a preferred time.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      form.reset();
    }
  };

  return (
    <main>
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" exit={{ y: "-100%" }} transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              DENTISTI<span>.</span>
            </motion.div>
            <motion.p initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.75, ease: "easeInOut" }}>Loading experience</motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="cursor-aura" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} />
      <header className={`nav-shell ${navScrolled ? "nav-scrolled" : ""}`} id="home">
        <nav className="nav-inner" aria-label="Primary navigation">
          <a href="#home" className="brand" aria-label="DENTISTI home">DENTISTI<span>.</span></a>
          <div className="nav-links">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </div>
          <div className="nav-actions">
            <button className="language" aria-label="Change language">SQ <span>/</span> EN</button>
            <a className="nav-book" href="#booking">Book Appointment</a>
            <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
            <div className="mobile-menu-links">
              {navItems.map(([label, href], i) => (
                <motion.a key={href} href={href} onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>{label}</motion.a>
              ))}
            </div>
            <a className="primary-button mobile-book" href="#booking" onClick={() => setMenuOpen(false)}>Book Appointment <ArrowRight size={17} /></a>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>Modern dentistry · Personal care</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9 }}>
              A better smile.<br /><em>A better you.</em>
            </motion.h1>
            <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
              Beautiful, considered dentistry in a space designed around your comfort, confidence and individual story.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
              <a className="primary-button" href="#booking">Book an Appointment <ArrowRight size={17} /></a>
              <a className="text-button" href="#treatments">Explore Our Services <span>↘</span></a>
            </motion.div>
          </div>
          <motion.div className="hero-visual" style={{ y: heroVisualY }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }}>
            <div className="hero-portrait">
              <Image src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=88"
                alt="Modern dental care consultation" fill priority sizes="(max-width: 768px) 100vw, 48vw" />
              <div className="portrait-tint" />
            </div>
            <div className="tooth-orb"><ToothScene /></div>
            <div className="hero-note"><Sparkles size={14} /><span>Precision.<br />With feeling.</span></div>
          </motion.div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Precision dentistry</span><i>✦</i><span>Personal care</span><i>✦</i><span>Natural results</span><i>✦</i>
          <span>Precision dentistry</span><i>✦</i><span>Personal care</span><i>✦</i><span>Natural results</span><i>✦</i>
        </div>
      </div>

      <section className="about section" id="about">
        <Reveal className="about-heading">
          <p className="eyebrow">About DENTISTI</p>
          <h2>Where science meets<br /><em>the art of your smile.</em></h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-image">
            <Image src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=88"
              alt="Calm and contemporary dental clinic interior" fill sizes="(max-width: 768px) 100vw, 48vw" />
          </Reveal>
          <Reveal className="about-content">
            <p className="about-lead">We believe exceptional dentistry begins with listening.</p>
            <p>Every detail — from the way we explain your options to the way we shape a treatment plan — is designed to feel clear, considered and personal.</p>
            <div className="trust-row">
              <div><strong>01</strong><span>Personal<br />care</span></div>
              <div><strong>02</strong><span>Precise<br />planning</span></div>
              <div><strong>03</strong><span>Calm<br />experience</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="services section" id="treatments">
        <Reveal className="section-head">
          <div><p className="eyebrow">Our treatments</p><h2>Care for every<br /><em>kind of smile.</em></h2></div>
          <p>Comprehensive dentistry, thoughtfully tailored.</p>
        </Reveal>
        <div className="service-grid">
          {services.map(([num, title, copy], i) => (
            <motion.article className={`service-card service-${i + 1}`} key={title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.055, duration: 0.7 }}
              whileHover={{ y: -8, rotateX: 1.2, rotateY: i % 2 === 0 ? 1.2 : -1.2 }}>
              <span className="service-num">{num}</span>
              <div className="service-icon">{i % 3 === 0 ? "✦" : i % 3 === 1 ? "◯" : "＋"}</div>
              <div><h3>{title}</h3><p>{copy}</p></div>
              <a href="#booking" aria-label={`Learn more about ${title}`}><ArrowRight size={18} /></a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="approach section">
        <Reveal className="section-head light-head">
          <div><p className="eyebrow">Our approach</p><h2>Your experience,<br /><em>thoughtfully designed.</em></h2></div>
        </Reveal>
        <div className="process-line">
          {[
            ["01", "Consultation", "We begin by listening to what matters to you."],
            ["02", "Diagnosis", "A clear, precise view of your oral health."],
            ["03", "Personalized Treatment", "A plan shaped around your comfort and goals."],
            ["04", "Your New Smile", "Careful craft, natural results and lasting confidence."],
          ].map(([num, title, copy], i) => (
            <Reveal className="process-step" key={num}>
              <span>{num}</span><div className="process-dot" /><h3>{title}</h3><p>{copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="team section" id="team">
        <Reveal className="section-head">
          <div><p className="eyebrow">Our dentists</p><h2>Expertise, with<br /><em>a human touch.</em></h2></div>
        </Reveal>
        <div className="team-grid">
          {[
            ["Dr. Elena Moretti", "Cosmetic & restorative dentistry", "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=86"],
            ["Dr. Luca Romano", "Dental implantology", "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=86"],
            ["Dr. Sofia Bell", "Orthodontics & alignment", "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=86"],
          ].map(([name, specialty, src], i) => (
            <Reveal className="team-card" key={name}>
              <div className="team-photo"><Image src={src} alt={`Illustrative portrait of ${name}`} fill sizes="(max-width: 768px) 100vw, 33vw" /><span>0{i + 1}</span></div>
              <h3>{name}</h3><p>{specialty}</p><small>Fictional demonstration profile</small>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <Reveal className="section-head">
          <div><p className="eyebrow">Smile gallery</p><h2>Subtle changes.<br /><em>Meaningful impact.</em></h2></div>
          <p>Drag to explore · Illustrative imagery</p>
        </Reveal>
        <div className="comparison">
          <div className="comparison-image before">
            <Image src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=88" alt="Illustrative before smile" fill sizes="100vw" />
          </div>
          <div className="comparison-image after" style={{ clipPath: `inset(0 ${100 - compare}% 0 0)` }}>
            <Image src="https://images.unsplash.com/photo-1606265752439-1f18756aa8ed?auto=format&fit=crop&w=1400&q=88" alt="Illustrative after smile" fill sizes="100vw" />
          </div>
          <div className="compare-line" style={{ left: `${compare}%` }}><span><ChevronLeft size={15} /><ChevronRight size={15} /></span></div>
          <input aria-label="Compare illustrative before and after images" type="range" min="0" max="100" value={compare} onChange={(e) => setCompare(Number(e.target.value))} />
          <b className="before-label">Before</b><b className="after-label">After</b>
        </div>
        <p className="gallery-disclaimer">Demonstration imagery only. Results are not representative of real clinical outcomes.</p>
      </section>

      <section className="testimonials section">
        <Reveal>
          <p className="eyebrow">Fictional demonstration testimonials</p>
          <AnimatePresence mode="wait">
            <motion.blockquote key={testimonial} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45 }}>
              “{testimonials[testimonial].quote}”
            </motion.blockquote>
          </AnimatePresence>
          <div className="testimonial-footer"><div><strong>{testimonials[testimonial].name}</strong><span>{testimonials[testimonial].role}</span></div>
            <div className="testimonial-controls"><button onClick={() => setTestimonial((testimonial + 2) % 3)} aria-label="Previous testimonial"><ChevronLeft /></button><span>0{testimonial + 1} / 03</span><button onClick={() => setTestimonial((testimonial + 1) % 3)} aria-label="Next testimonial"><ChevronRight /></button></div>
          </div>
        </Reveal>
      </section>

      <section className="booking section" id="booking">
        <Reveal className="booking-copy">
          <p className="eyebrow">Begin your journey</p><h2>Let&apos;s create your<br /><em>healthiest smile.</em></h2>
          <p>Tell us a little about what you need. This is a demonstration submission and does not confirm a real appointment.</p>
        </Reveal>
        <Reveal className="booking-form-wrap">
          {submitted ? (
            <motion.div className="success-state" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
              <div><Check /></div><h3>Thank you.</h3><p>Your demonstration request has been received. No real appointment has been booked.</p>
              <button onClick={() => setSubmitted(false)}>Make another request</button>
            </motion.div>
          ) : (
            <form className="booking-form" onSubmit={submitBooking} noValidate>
              <label><span>Full name</span><input name="name" placeholder="Your name" aria-invalid={!!errors.name} /><small>{errors.name}</small></label>
              <label><span>Email</span><input name="email" type="email" placeholder="you@example.com" aria-invalid={!!errors.email} /><small>{errors.email}</small></label>
              <label><span>Phone number</span><input name="phone" type="tel" placeholder="+355 00 000 000" aria-invalid={!!errors.phone} /><small>{errors.phone}</small></label>
              <label><span>Preferred service</span><select name="service" defaultValue="" aria-invalid={!!errors.service}><option value="" disabled>Select a treatment</option>{services.map(([, title]) => <option key={title}>{title}</option>)}</select><small>{errors.service}</small></label>
              <label><span>Preferred date</span><input name="date" type="date" aria-invalid={!!errors.date} /><small>{errors.date}</small></label>
              <label><span>Preferred time</span><select name="time" defaultValue="" aria-invalid={!!errors.time}><option value="" disabled>Select a time</option><option>09:00</option><option>11:00</option><option>13:30</option><option>16:00</option><option>18:00</option></select><small>{errors.time}</small></label>
              <label className="full-field"><span>Additional message</span><textarea name="message" rows={3} placeholder="Anything you'd like us to know?" /></label>
              <button className="primary-button form-submit" type="submit">Request Appointment <ArrowRight size={17} /></button>
            </form>
          )}
        </Reveal>
      </section>

      <section className="contact section" id="contact">
        <Reveal className="contact-map">
          <div className="map-placeholder"><div className="map-grid" /><div className="map-pin"><span>DENTISTI</span></div></div>
        </Reveal>
        <Reveal className="contact-details">
          <p className="eyebrow">Find us</p><h2>Visit DENTISTI</h2>
          <div className="contact-info"><div><span>Address</span><p>Rruga Demonstrative 10<br />Tiranë, Albania</p></div><div><span>Contact</span><p>+355 00 000 000<br />hello@dentisti.demo</p></div><div><span>Opening hours</span><p>Mon–Fri · 09:00–18:00<br />Sat · 09:00–14:00</p></div></div>
          <a className="whatsapp" href="https://wa.me/355000000000" target="_blank" rel="noreferrer"><Phone size={17} /> WhatsApp <ArrowRight size={16} /></a>
        </Reveal>
      </section>

      <footer>
        <div className="footer-top"><a href="#home" className="brand footer-brand">DENTISTI<span>.</span></a><p>Modern care.<br />Remarkably human.</p></div>
        <div className="footer-grid">
          <div><strong>Explore</strong>{navItems.slice(1).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
          <div><strong>Treatments</strong>{services.slice(0, 5).map(([, title]) => <a key={title} href="#treatments">{title}</a>)}</div>
          <div><strong>Contact</strong><p>Rruga Demonstrative 10<br />Tiranë, Albania</p><p>hello@dentisti.demo</p></div>
          <div className="footer-social"><strong>Follow</strong><div><a href="#" aria-label="Instagram"><Camera /></a><a href="#" aria-label="LinkedIn"><Briefcase /></a></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 DENTISTI · Demonstration project</span><a href="#">Privacy policy</a><CalendarDays size={14} /><span>Book a consultation</span></div>
      </footer>
    </main>
  );
}
