import { useState } from "react";
import { ArrowDown, ArrowRight, Accessibility, Activity, Baby, BedDouble, Check, Clock3, HeartPulse, MapPin, Menu, Phone, ShieldCheck, Stethoscope, Syringe, TestTube2, Wheelchair, X } from "lucide-react";

const phones = ["7887070722", "7618811670", "9140506094"];
const hospitalAddress = "JK City, Sunahara, near Chhat Pooja Ghat, Krishna Nagar, Lucknow, UP 226023";
const pharmacyAddress = "KH 689 SA, J.K. City, Puliya no.-5, Sunahra, Sarojini Nagar, Lucknow, U.P. - 226008";
const specialities = [
  { name: "General Medicine", icon: Stethoscope, note: "Care for everyday health and wellbeing." },
  { name: "Cardiology", icon: HeartPulse, note: "Heart care with a focus on you." },
  { name: "Pediatrics", icon: Baby, note: "Thoughtful care for little ones." },
  { name: "Orthopedics", icon: Activity, note: "Support for bones, joints and movement." },
  { name: "Pathology", icon: TestTube2, note: "Reliable diagnostic testing." },
];
const services = ["24×7 Emergency", "I.C.U & Critical Care", "Advanced Surgery", "Diagnostics Lab", "Pharmacy", "Compassionate Care"];
const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function mapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const handleAppointment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = ["Hello Darsh Hospital, I would like to book an appointment.", `Name: ${data.get("name")}`, `Contact: ${data.get("contact")}`, `Preferred date: ${data.get("date")}`, data.get("details") ? `Details: ${data.get("details")}` : ""].filter(Boolean).join("\n");
    setSubmitted(true);
    window.open(`https://wa.me/917887070722?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return <main className="site-shell">
    <div className="topline"><span><Clock3 size={14}/> Open 24 hours · Every day</span><span className="topline-sep">Care is always close by</span><a href={`tel:${phones[0]}`}><Phone size={14}/> Emergency: {phones[0]}</a></div>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Darsh Hospital home"><img src="/darsh-logo.jpeg" alt="Darsh Hospital logo"/><span>Darsh <b>Hospital</b><small>Care that feels like family</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} onClick={() => setMenuOpen(false)}><a href="#care">Our care</a><a href="#specialities">Specialities</a><a href="#locations">Find us</a><a className="nav-cta" href="#appointment">Book an appointment <ArrowRight size={16}/></a></nav>
    </header>

    <section className="hero" id="home" style={{ backgroundImage: "linear-gradient(90deg, rgba(7,44,47,.88) 0%, rgba(7,44,47,.68) 48%, rgba(7,44,47,.15) 100%), url('/darsh-hospital.jpeg')" }}>
      <div className="hero-content"><div className="eyebrow light"><span/> YOUR NEIGHBOURHOOD HOSPITAL</div><h1>Here for your<br/><em>health. Always.</em></h1><p>Trusted care, skilled hands and a team that treats you like family.</p><div className="hero-actions"><a className="button button-saffron" href="#appointment">Book an appointment <ArrowRight size={17}/></a><a className="button button-ghost" href={`tel:${phones[0]}`}><Phone size={17}/> Call emergency</a></div><div className="hero-proof"><span><Check size={15}/> 35-bed hospital</span><span><Check size={15}/> 24/7 emergency care</span></div></div>
      <a href="#care" className="scroll-cue" aria-label="Scroll to care"><ArrowDown size={18}/></a>
    </section>

    <div className="quick-facts"><div><span className="fact-icon"><BedDouble/></span><span><b>35 beds</b><small>Dedicated hospital care</small></span></div><div><span className="fact-icon"><Clock3/></span><span><b>Open 24 hours</b><small>Monday to Sunday</small></span></div><div><span className="fact-icon"><ShieldCheck/></span><span><b>Cashless facility</b><small>Major TPA & insurance accepted</small></span></div></div>

    <section className="section care-section" id="care"><div className="section-heading"><div><div className="eyebrow">CARE WHEN IT MATTERS</div><h2>Good care. <em>All in one place.</em></h2></div><p>From urgent needs to everyday health, our team is here for you around the clock.</p></div><div className="service-grid">{services.map((service, i) => { const Icon = [HeartPulse, Activity, Syringe, TestTube2, ShieldCheck, Accessibility][i]; return <article className="service-card" key={service}><span className="service-icon"><Icon/></span><h3>{service}</h3><span className="service-index">0{i + 1}</span></article>; })}</div>
      <div className="accessibility-note"><Wheelchair size={22}/><p><b>Care made accessible.</b> Wheelchair-accessible entrance, car park and toilet.</p></div>
    </section>

    <section className="specialties-section" id="specialities"><div className="specialties-image"><img src="/darsh-departments.jpeg" alt="Darsh Hospital department list"/><span className="image-caption">Many specialties. One caring team.</span></div><div className="specialties-copy"><div className="eyebrow">EXPERTISE WITH A HUMAN TOUCH</div><h2>Care for every<br/><em>stage of life.</em></h2><p>Our specialties bring focused expertise closer to home.</p><div className="specialty-list">{specialities.map(({name, icon: Icon, note}) => <div className="specialty-item" key={name}><span className="specialty-icon"><Icon/></span><span><b>{name}</b><small>{note}</small></span><ArrowRight size={16}/></div>)}</div></div></section>

    <section className="assurance-band"><div className="assurance-copy"><div className="eyebrow light">QUALITY CARE, MADE ACCESSIBLE</div><h2>Care should be<br/><em>within reach.</em></h2><p>Cashless facility available. All major T.P.A & insurance accepted. Treatment through Ayushman Bharat card is also available.</p><a className="button button-white" href="#appointment">Talk to our team <ArrowRight size={17}/></a></div><div className="assurance-image"><img src="/ayushman-bharat.png" alt="Ayushman Bharat PM-JAY"/><div><Check size={17}/> Ayushman Bharat card accepted</div></div></section>

    <section className="appointment-section" id="appointment"><div className="appointment-intro"><div className="eyebrow">YOUR NEXT STEP</div><h2>Let’s get you<br/><em>the care you need.</em></h2><p>Share your preferred date and our team will help arrange your visit on WhatsApp.</p><div className="appointment-call"><span><Phone size={17}/></span><div><small>Need urgent help?</small><a href={`tel:${phones[0]}`}>{phones[0]}</a></div></div><div className="open-note"><Clock3 size={18}/><span><b>Always open, always here.</b><small>Monday – Sunday, 24 hours</small></span></div></div><form className="appointment-form" onSubmit={handleAppointment}><div className="form-title"><span>01</span><div><h3>Request an appointment</h3><p>We’ll continue your request in WhatsApp.</p></div></div><label>Your name<input name="name" placeholder="e.g. Priya Sharma" required autoComplete="name"/></label><div className="form-row"><label>Contact number<input name="contact" type="tel" placeholder="10-digit mobile number" required pattern="[0-9+() -]{8,18}" autoComplete="tel"/></label><label>Preferred date<input name="date" type="date" required min={new Date().toISOString().split("T")[0]}/></label></div><label>Details <span className="optional">OPTIONAL</span><textarea name="details" placeholder="Anything you’d like us to know?" rows={3}/></label><button className="button button-teal form-submit" type="submit">{submitted ? "Send another request" : "Book via WhatsApp"}<ArrowRight size={17}/></button><p className="form-privacy">Your details will be shared with Darsh Hospital on WhatsApp.</p></form></section>

    <section className="locations-section" id="locations"><div className="section-heading"><div><div className="eyebrow">VISIT US</div><h2>Two locations. <em>Always here.</em></h2></div><p>Open every day, around the clock. Call any of our numbers for assistance.</p></div><div className="location-grid"><article className="location-card hospital-location"><div className="location-photo"><img src="/darsh-hospital.jpeg" alt="Darsh Hospital exterior"/><span>HOSPITAL · 35 BEDS</span></div><div className="location-details"><div className="location-heading"><span className="location-pin"><MapPin/></span><div><h3>Darsh Hospital</h3><p>{hospitalAddress}</p></div></div><div className="schedule"><div className="schedule-head"><span><Clock3 size={15}/> Weekly schedule</span><b>Open 24 hours</b></div><div className="schedule-days">{week.map(day => <span key={day}>{day}<b>24 hrs</b></span>)}</div></div><a className="button button-outline" href={mapsUrl(hospitalAddress)} target="_blank" rel="noreferrer">Get directions <ArrowRight size={16}/></a></div></article><article className="location-card clinic-location"><div className="location-photo"><img src="/tender-palm-clinic.jpeg" alt="Darsh Medical Store and Tender Palm Clinic"/><span>24-HOUR PHARMACY & CLINIC</span></div><div className="location-details"><div className="location-heading"><span className="location-pin"><MapPin/></span><div><h3>Darsh Medical Store <small>& Tender Palm Clinic</small></h3><p>{pharmacyAddress}</p></div></div><div className="clinic-open"><span className="live-dot"/> Pharmacy & clinic open 24 hours</div><a className="button button-outline" href={mapsUrl(pharmacyAddress)} target="_blank" rel="noreferrer">Get directions <ArrowRight size={16}/></a></div></article></div></section>

    <section className="contact-strip"><div><span className="contact-icon"><Phone/></span><div><small>One team, three numbers</small><b>We’re ready to help.</b></div></div><div className="phone-links">{phones.map(phone => <a key={phone} href={`tel:${phone}`}>{phone}<ArrowRight size={14}/></a>)}</div></section>
    <footer><a className="footer-brand" href="#home"><img src="/darsh-logo.jpeg" alt=""/><span>Darsh Hospital<small>Care that feels like family</small></span></a><p>Compassionate care for our community, every hour of every day.</p><a href="#home" className="back-top">Back to top ↑</a><div className="footer-bottom"><span>© {new Date().getFullYear()} Darsh Hospital</span><span>JK City, Lucknow, Uttar Pradesh</span></div></footer>
  </main>;
};

export default Index;
