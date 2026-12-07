import { useState } from "react";
import { Accessibility, ArrowRight, BadgeCheck, CalendarDays, Check, Clock3, HeartPulse, MapPin, Menu, Phone, ShieldCheck, Stethoscope, X } from "lucide-react";

const phoneNumbers = ["7887070722", "7618811670", "9140506094"];
const specialties = ["General Medicine", "Cardiology", "Pediatrics", "Orthopedics", "Pathology"];
const services = [
  { icon: HeartPulse, title: "24×7 emergency", text: "Urgent care, whenever you need us." },
  { icon: Stethoscope, title: "ICU & critical care", text: "Around-the-clock support for critical needs." },
  { icon: BadgeCheck, title: "Advanced surgery", text: "Modern surgical care from our team." },
  { icon: ShieldCheck, title: "Diagnostics lab", text: "Essential diagnostics, close to home." },
  { icon: Check, title: "Pharmacy", text: "A 24-hour medical store on your side." },
  { icon: HeartPulse, title: "Compassionate care", text: "Thoughtful care for every patient." },
];
const hospitalAddress = "JK City, Sunahara, near Chhat Pooja Ghat, Krishna Nagar, Lucknow, UP 226023";
const clinicAddress = "KH 689 SA, J.K. City, Puliya no.-5, Sunahra, Sarojini Nagar, Lucknow, U.P. - 226008";
const mapLink = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

function Appointments() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Hello Darsh Hospital, I would like to book an appointment.%0AName: ${encodeURIComponent(name)}%0AContact: ${encodeURIComponent(contact)}%0APreferred date: ${encodeURIComponent(date)}${details ? `%0ADetails: ${encodeURIComponent(details)}` : ""}`;
    window.open(`https://wa.me/917887070722?text=${message}`, "_blank", "noopener,noreferrer");
  };
  return <form onSubmit={submit} className="appointment-form">
    <label>Your name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name" /></label>
    <label>Contact number<input required type="tel" value={contact} onChange={e => setContact(e.target.value)} placeholder="Your phone number" /></label>
    <label>Preferred date<input required type="date" min={new Date().toISOString().split("T")[0]} value={date} onChange={e => setDate(e.target.value)} /></label>
    <label>Anything we should know <span className="optional">Optional</span><textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="Symptoms, preferred department, or other details" rows={3} /></label>
    <button className="button button-gold submit-button" type="submit">Book on WhatsApp <ArrowRight size={17} /></button>
    <p className="form-note">Your request opens in WhatsApp, ready to send.</p>
  </form>;
}

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main>
    <div className="topbar"><div className="wrap topbar-inner"><span><Clock3 size={14} /> Open 24 hours · Every day</span><div className="topbar-phones"><Phone size={14} /> <a href="tel:7887070722">78870 70722</a><span className="dot">·</span><a href="tel:7618811670">76188 11670</a><span className="dot">·</span><a href="tel:9140506094">91405 06094</a></div></div></div>
    <header className="site-header"><div className="wrap nav-inner"><a className="brand" href="#home"><img src="/darsh-logo.jpeg" alt="Darsh Hospital" /></a><button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button><nav className={menuOpen ? "nav-links open" : "nav-links"} onClick={() => setMenuOpen(false)}><a href="#care">Care</a><a href="#specialties">Specialties</a><a href="#locations">Locations</a><a href="#appointment" className="nav-cta">Appointment <ArrowRight size={15} /></a></nav></div></header>
    <section className="hero" id="home"><div className="hero-image" /><div className="wrap hero-content"><div className="hero-copy"><span className="eyebrow hero-eyebrow">DARSH HOSPITAL · LUCKNOW</span><h1>Care, close<br/>to <em>home.</em></h1><p>A 35-bed hospital providing trusted care for you and your family, 24 hours a day.</p><div className="hero-actions"><a href="#appointment" className="button button-gold">Book an appointment <ArrowRight size={17} /></a><a href="tel:7887070722" className="button button-outline"><Phone size={16} /> Call hospital</a></div></div></div></section>
    <div className="trust-strip"><div className="wrap trust-inner"><div><Clock3/><span><strong>Open 24 hours</strong><small>Monday to Sunday</small></span></div><div><HeartPulse/><span><strong>35-bed hospital</strong><small>Care close to home</small></span></div><div><ShieldCheck/><span><strong>Cashless facility</strong><small>Insurance & Ayushman Bharat</small></span></div><div><Accessibility/><span><strong>Accessible care</strong><small>Entrance, parking & toilet</small></span></div></div></div>
    <section className="section care-section" id="care"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">HERE WHEN IT MATTERS</span><h2>Hospital services</h2></div><p>Round-the-clock support and everyday health services, delivered with compassion.</p></div><div className="service-grid">{services.map(({icon: Icon,title,text})=><article className="service-card" key={title}><span className="service-icon"><Icon size={21}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="specialties-section" id="specialties"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">OUR SPECIALTIES</span><h2>Care under one roof.</h2></div><p>Experienced teams across the departments that matter.</p></div><div className="specialties-layout"><div className="specialty-photo"><img src="/hospital-departments.jpeg" alt="Darsh Hospital department information"/></div><div className="specialty-list">{specialties.map((s,i)=><div key={s}><span>0{i+1}</span><strong>{s}</strong><ArrowRight size={16}/></div>)}</div></div></div></section>
    <section className="payment-section"><div className="wrap payment-inner"><div className="payment-copy"><span className="eyebrow">CARE, MADE MORE ACCESSIBLE</span><h2>Focus on getting well.</h2><p>Cashless facility available. All major TPA and insurance accepted. Treatment through Ayushman Bharat card is also available.</p><div className="payment-points"><span><Check size={16}/> Cashless facility</span><span><Check size={16}/> Major TPA & insurance</span><span><Check size={16}/> Ayushman Bharat card</span></div></div><div className="ayushman-card"><img src="/ayushman-bharat.png" alt="Ayushman Bharat PM-JAY"/><div className="accepting"><span className="accept-dot"/> Accepted here</div></div></div></section>
    <section className="appointment-section" id="appointment"><div className="wrap appointment-layout"><div className="appointment-copy"><span className="eyebrow">ONLINE APPOINTMENT</span><h2>Let’s get you<br/><em>the care you need.</em></h2><p>Share your preferred date and our team will help with your appointment over WhatsApp.</p><div className="appointment-hours"><Clock3 size={18}/><div><strong>Here around the clock</strong><small>Open 24 hours, every day.</small></div></div></div><div className="form-card"><div className="form-heading"><div><h3>Request an appointment</h3><p>We’ll connect with you shortly.</p></div><CalendarDays size={23}/></div><Appointments /></div></div></section>
    <section className="locations-section" id="locations"><div className="wrap"><div className="section-heading locations-heading"><div><span className="eyebrow">VISIT US</span><h2>Two nearby locations.</h2></div><p>Darsh Hospital, plus our 24-hour pharmacy and clinic.</p></div><div className="location-grid"><article className="location-card"><div className="location-image"><img src="/darsh-hospital-front.jpeg" alt="Darsh Hospital exterior"/></div><div className="location-content"><span className="eyebrow">35-BED HOSPITAL · OPEN 24 HOURS</span><h3>Darsh Hospital</h3><p><MapPin size={17}/>{hospitalAddress}</p><div className="schedule"><strong>Weekly schedule</strong><span>Monday – Sunday <b>24 hours</b></span></div><a className="button button-teal map-button" href={mapLink(hospitalAddress)} target="_blank" rel="noreferrer">Google Maps <ArrowRight size={16}/></a></div></article><article className="location-card"><div className="location-image clinic-image"><img src="/tender-palm-clinic.jpeg" alt="Darsh Medical Store and Tender Palm Clinic"/></div><div className="location-content"><span className="eyebrow">24-HOUR PHARMACY & CLINIC</span><h3>Darsh Medical Store & Tender Palm Clinic</h3><p><MapPin size={17}/>{clinicAddress}</p><div className="schedule"><strong>Weekly schedule</strong><span>Monday – Sunday <b>24 hours</b></span></div><a className="button button-teal map-button" href={mapLink(clinicAddress)} target="_blank" rel="noreferrer">Google Maps <ArrowRight size={16}/></a></div></article></div></div></section>
    <section className="accessibility-band"><div className="wrap accessibility-inner"><div><Accessibility/><span><strong>Accessible by design</strong><small>Wheelchair-accessible entrance, car park and toilet.</small></span></div><a href="tel:7887070722"><Phone size={17}/> Need help? Call <strong>78870 70722</strong></a></div></section>
    <footer className="footer"><div className="wrap footer-main"><div className="footer-brand"><img src="/darsh-logo.jpeg" alt="Darsh Hospital"/><p>Thoughtful, round-the-clock care for Lucknow.</p></div><div className="footer-column"><span className="eyebrow">EXPLORE</span><a href="#care">Services</a><a href="#specialties">Specialties</a><a href="#locations">Locations</a><a href="#appointment">Appointments</a></div><div className="footer-column footer-contact"><span className="eyebrow">CALL US · 24/7</span>{phoneNumbers.map(n=><a key={n} href={`tel:${n}`}><Phone size={14}/>{n}</a>)}</div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Darsh Hospital · Lucknow, Uttar Pradesh</span><span>Open 24 hours · Monday to Sunday</span></div></footer>
    <a className="mobile-call" href="tel:7887070722"><Phone size={17}/> Call Darsh Hospital</a>
  </main>;
};

export default Index;
