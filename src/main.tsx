import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  Truck,
  MapPin,
  Globe2,
  ShieldCheck,
  Package,
  Menu,
  X,
  Check,
  ChevronDown,
  Phone,
  Mail,
  MessageCircle,
  Clock3,
  Building2,
  Route as RouteIcon,
  Headphones,
} from "lucide-react";
import {
  settings,
  services,
  industries,
  fleet,
  fleetCategories,
  faqs,
  testimonials,
} from "./data";
import { Coverage } from "./map";
import { Quote, ContactForm, Tracking } from "./forms";
import "./styles.css";
export const asset = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}.jpg`;
const nav = [
  ["/", "Home"],
  ["/about", "About us"],
  ["/services", "Our services"],
  ["/fleet", "Our fleet"],
  ["/routes", "Routes & destinations"],
  ["/industries", "Industries"],
  ["/contact", "Contact us"],
];
function Logo() {
  return (
    <Link to="/" className="brand" aria-label="AB Logistics home">
      <span className="brand-symbol">
        AB
        <span />
      </span>
      <span>
        AB LOGISTICS<small>MOVING GOODS. CONNECTING MARKETS.</small>
      </span>
    </Link>
  );
}
function App() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    const label =
      nav.find(([p]) => p === loc.pathname)?.[1] ??
      (
        {
          "/quote": "Request a quote",
          "/tracking": "Cargo tracking",
          "/privacy": "Privacy policy",
          "/terms": "Terms & conditions",
        } as Record<string, string>
      )[loc.pathname] ??
      "Freight services";
    document.title = `${label} | AB Logistics · Harare, Zimbabwe`;
  }, [loc.pathname]);
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="utility">
        <div className="container">
          <span>
            <MapPin size={14} /> HARARE, ZIMBABWE <i /> YOUR REGIONAL TRANSPORT
            PARTNER
          </span>
          <Link to="/tracking">
            <Package size={14} /> Track a shipment
          </Link>
        </div>
      </div>
      <header>
        <div className="container nav-wrap">
          <Logo />
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "open" : ""} aria-label="Main navigation">
            {nav.map(([p, label]) => (
              <NavLink key={p} to={p} end={p === "/"}>
                {label}
              </NavLink>
            ))}
            <Link className="button small" to="/quote">
              Get a quote
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route
            path="/routes"
            element={
              <>
                <PageHead
                  eyebrow="OUR REGIONAL NETWORK"
                  title="One base. A world of connections."
                  text="From Harare to regional markets. Explore destinations and discuss the right route for your cargo."
                />
                <Coverage full />
                <CTA />
              </>
            }
          />
          <Route path="/industries" element={<Industries />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/terms" element={<Legal terms />} />
          <Route
            path="*"
            element={
              <div className="container empty">
                <span className="eyebrow">PAGE NOT FOUND</span>
                <h1>Let’s get you back on route.</h1>
                <p>The page you requested could not be found.</p>
                <Link to="/" className="button">
                  Return home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <Link
        className="floating-contact"
        to="/contact"
        aria-label="Contact AB Logistics"
      >
        <MessageCircle size={23} />
        <span>Let’s talk cargo</span>
      </Link>
    </>
  );
}
export function PageHead({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-head">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={asset("hero")}
          alt="Illustrative heavy-duty freight truck on an open road"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow light">
            <span className="line" /> BUILT FOR THE ROAD AHEAD
          </span>
          <h1>
            Moving your goods.
            <br />
            Connecting
            <br />
            <em>Southern Africa.</em>
          </h1>
          <p>
            Reliable, professional freight transportation from Harare, Zimbabwe.
            Connecting your business to the markets that matter.
          </p>
          <div className="button-row">
            <Link to="/quote" className="button">
              Get a transport quote
            </Link>
            <Link to="/fleet" className="button outline">
              Explore our fleet
            </Link>
          </div>
          <div className="hero-tags">
            <span>
              <MapPin size={17} /> Harare-based operations
            </span>
            <span>
              <Globe2 size={17} /> Zimbabwe & regional freight
            </span>
          </div>
        </div>
        <span className="image-caption">
          Transport imagery for illustration
        </span>
      </section>
      <div className="promise-strip">
        <div className="container promises">
          {[
            [Truck, "Reliable transport", "Cargo movement with purpose"],
            [Globe2, "Regional connections", "Zimbabwe & SADC enquiries"],
            [ShieldCheck, "Professional operations", "Care at every stage"],
            [Headphones, "Customer focused", "Your business, our priority"],
          ].map(([Icon, title, sub]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={String(title)}>
                <I />
                <span>
                  <strong>{String(title)}</strong>
                  <small>{String(sub)}</small>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <section className="section container intro">
        <div className="intro-photo">
          <img
            src={asset("warehouse")}
            alt="Illustrative freight warehouse and logistics operations"
            loading="lazy"
          />
          <div className="photo-label">
            <MapPin />
            <span>
              ROOTED IN HARARE.<strong>Connected to the region.</strong>
            </span>
          </div>
        </div>
        <div>
          <span className="eyebrow">YOUR PARTNER IN EVERY MILE</span>
          <h2>
            Driving business forward.
            <br />
            <span className="muted">One delivery at a time.</span>
          </h2>
          <p>
            Goods move. Businesses grow. At AB Logistics, we help make that
            connection possible.
          </p>
          <p>
            Based in Harare, Zimbabwe, we coordinate dependable freight
            transportation for businesses, industries and agricultural
            operations — with practical solutions built around your cargo.
          </p>
          <div className="check-grid">
            {[
              "Regional freight coordination",
              "Flexible transport arrangements",
              "Business-to-business solutions",
              "Customer-focused service",
            ].map((x) => (
              <span key={x}>
                <Check />
                {x}
              </span>
            ))}
          </div>
          <Link to="/about" className="text-link">
            Get to know AB Logistics
          </Link>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT WE MOVE</span>
              <h2>
                Real transport solutions.
                <br />
                For the way you do business.
              </h2>
            </div>
            <Link to="/services" className="button secondary">
              Explore all services
            </Link>
          </div>
          <div className="service-grid">
            {services.slice(0, 3).map((s, i) => (
              <ServiceCard key={s.slug} service={s} icon={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="section container why">
        <div>
          <span className="eyebrow">THE AB LOGISTICS APPROACH</span>
          <h2>
            More than a journey.
            <br />A business partnership.
          </h2>
          <p>
            We understand what your cargo means to your business. Our approach
            brings together practical planning, clear communication and a
            commitment to professional service.
          </p>
          <Link className="text-link" to="/about">
            Our commitment to you
          </Link>
        </div>
        <div className="advantages">
          {[
            [
              RouteIcon,
              "Routes planned around you",
              "Cargo, destination and vehicle suitability considered together.",
            ],
            [
              ShieldCheck,
              "Care in every movement",
              "A commitment to applicable road transport and cargo safety requirements.",
            ],
            [
              Headphones,
              "People you can work with",
              "Responsive coordination from the first enquiry to delivery arrangements.",
            ],
            [
              Building2,
              "Built for business",
              "Flexible support for one-off consignments and ongoing transport needs.",
            ],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Truck;
            return (
              <article key={String(t)}>
                <I />
                <div>
                  <h3>{String(t)}</h3>
                  <p>{String(d)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <Coverage />
      <Process />
      <section className="section soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">POWERING YOUR INDUSTRY</span>
              <h2>
                Different industries.
                <br />
                One dependable connection.
              </h2>
            </div>
            <Link to="/industries" className="text-link">
              Explore industries
            </Link>
          </div>
          <div className="industry-feature">
            <img
              src={asset("cargo")}
              alt="Illustrative commercial cargo and freight terminal"
              loading="lazy"
            />
            <div>
              <span className="eyebrow">TRANSPORT THAT WORKS FOR YOU</span>
              <h3>
                From the supply chain
                <br />
                to the building site.
              </h3>
              <p>
                Commercial stock, agricultural inputs, industrial supplies and
                construction materials. Every load starts with understanding
                what you need to move.
              </p>
              <div className="industry-tags">
                {industries.slice(0, 6).map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR QUESTIONS, ANSWERED</span>
            <h2>A clearer road ahead.</h2>
          </div>
          <Link to="/contact" className="text-link">
            Talk to our team
          </Link>
        </div>
        <FAQ limit={5} />
      </section>
      <Testimonials />
      <CTA />
    </>
  );
}
function ServiceCard({
  service: s,
  icon = 0,
}: {
  service: (typeof services)[number];
  icon?: number;
}) {
  const I = [Truck, Globe2, Package][icon % 3];
  return (
    <article className="service-card">
      <Link to={`/services/${s.slug}`} tabIndex={-1} aria-hidden="true">
        <img
          src={asset(s.image)}
          alt={`Illustrative ${s.title.toLowerCase()}`}
          loading="lazy"
        />
      </Link>
      <div className="service-card-content">
        <span className="service-icon">
          <I />
        </span>
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <Link to={`/services/${s.slug}`} className="text-link">
          Explore service<span className="sr-only">: {s.title}</span>
        </Link>
      </div>
    </article>
  );
}
function Testimonials() {
  const [index, setIndex] = useState(0);
  if (!testimonials.length) return null;
  const t = testimonials[index % testimonials.length];
  return (
    <section className="section soft">
      <div className="container testimonial">
        <span className="eyebrow">CUSTOMER PERSPECTIVES</span>
        <h2>Good partnerships go the distance.</h2>
        <div aria-live="polite">
          <blockquote>{t.feedback}</blockquote>
          <strong>{t.name}</strong>
          <p>
            {t.company} · {t.industry}
          </p>
        </div>
        <div className="button-row">
          <button
            className="button secondary"
            aria-label="Previous customer testimonial"
            onClick={() =>
              setIndex(
                (i) => (i - 1 + testimonials.length) % testimonials.length,
              )
            }
          >
            Previous
          </button>
          <button
            className="button secondary"
            aria-label="Next customer testimonial"
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
function Process() {
  return (
    <section className="section container">
      <span className="eyebrow">FROM ENQUIRY TO DELIVERY</span>
      <h2>
        Good logistics starts
        <br />
        with a clear process.
      </h2>
      <div className="process">
        {[
          ["Request a quote", "Tell us what you need to move, and where."],
          [
            "Transport assessment",
            "We review the cargo, route and vehicle requirements.",
          ],
          [
            "Confirm the arrangement",
            "Receive a quotation and agree the transport details.",
          ],
          [
            "Collect & transport",
            "Your goods are collected under the confirmed arrangement.",
          ],
          [
            "Deliver & complete",
            "Delivery and the relevant confirmation are coordinated.",
          ],
        ].map(([t, d], i) => (
          <article key={t}>
            <span className="step">{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div>
          <span className="eyebrow light">YOUR NEXT MOVE STARTS HERE</span>
          <h2>
            Let’s move your
            <br />
            cargo forward.
          </h2>
          <p>
            Within Zimbabwe or across the region, let’s discuss
            <br className="desktop-break" /> a transport solution for your
            business.
          </p>
        </div>
        <div className="button-row">
          <Link to="/quote" className="button">
            Request a quote
          </Link>
          <Link to="/contact" className="button outline">
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <PageHead
        eyebrow="ABOUT AB LOGISTICS"
        title="Moving goods. Building connections."
        text="A Harare-based transport partner with a practical, customer-focused approach to regional logistics."
      />
      <section className="section container intro">
        <img
          className="rounded-image"
          src={asset("hero")}
          alt="Illustrative heavy commercial transport truck"
        />
        <div>
          <span className="eyebrow">WHO WE ARE</span>
          <h2>
            Rooted in Zimbabwe.
            <br />
            Looking to the road ahead.
          </h2>
          <p>
            AB Logistics is a transport and logistics company based in Harare,
            Zimbabwe, focused on goods transportation for commercial, industrial
            and agricultural customers.
          </p>
          <p>
            We bring transport planning and professional coordination together
            to support businesses moving cargo within Zimbabwe and exploring
            regional freight arrangements.
          </p>
          <p>
            Our operational approach starts with your requirements: the cargo,
            loading needs, route and delivery arrangements. Every booking is
            assessed before transport is confirmed.
          </p>
        </div>
      </section>
      <section className="soft section">
        <div className="container two-col">
          <article>
            <span className="eyebrow">OUR MISSION</span>
            <h2>
              Dependable movement.
              <br />
              Stronger connections.
            </h2>
            <p>
              To provide dependable, efficient and professional transportation
              services that connect businesses, industries and markets
              throughout Zimbabwe and the SADC region.
            </p>
          </article>
          <article>
            <span className="eyebrow">OUR VISION</span>
            <h2>
              A trusted partner
              <br />
              on the regional road.
            </h2>
            <p>
              To become a trusted regional logistics and transportation partner
              recognised for reliability, professionalism, operational
              excellence and customer satisfaction.
            </p>
          </article>
        </div>
      </section>
      <section className="container section">
        <span className="eyebrow">WHAT GUIDES US</span>
        <h2>Values that keep us moving.</h2>
        <div className="value-grid">
          {[
            "Reliability",
            "Integrity",
            "Professionalism",
            "Safety",
            "Accountability",
            "Efficiency",
            "Customer satisfaction",
          ].map((v) => (
            <div key={v}>
              <ShieldCheck />
              <h3>{v}</h3>
            </div>
          ))}
        </div>
        <p className="measure">
          Our commitment is to clear communication, accurate transport
          assessment and arrangements that reflect your business needs. Regional
          availability and vehicle suitability are always confirmed with you.
        </p>
      </section>
      <Process />
      <CTA />
    </>
  );
}
function Services() {
  const [filter, setFilter] = useState("All services");
  return (
    <>
      <PageHead
        eyebrow="OUR SERVICES"
        title="Your cargo. Our focus."
        text="Practical transportation solutions for businesses moving goods within Zimbabwe and across regional markets."
      />
      <section className="section container">
        <div className="filters" aria-label="Filter services">
          {["All services", "Regional", "Commercial", "Sector-specific"].map(
            (x) => (
              <button
                key={x}
                className={filter === x ? "selected" : ""}
                onClick={() => setFilter(x)}
                aria-pressed={filter === x}
              >
                {x}
              </button>
            ),
          )}
        </div>
        <div className="service-grid">
          {services
            .filter((s) => filter === "All services" || s.category === filter)
            .map((s, i) => (
              <ServiceCard key={s.slug} service={s} icon={i} />
            ))}
        </div>
        <p className="notice">
          All transport is subject to cargo assessment, vehicle suitability and
          route confirmation. Specialised cargo is accepted only where
          appropriate equipment and authorisations are verified.
        </p>
      </section>
      <CTA />
    </>
  );
}
function ServiceDetail() {
  const { slug } = useParams();
  const s = services.find((s) => s.slug === slug);
  if (!s)
    return (
      <PageHead
        eyebrow="SERVICE NOT FOUND"
        title="Let’s find the right service."
        text="Please explore our service catalogue or contact the team."
      />
    );
  return (
    <>
      <PageHead eyebrow="TRANSPORT SOLUTIONS" title={s.title} text={s.short} />
      <section className="section container intro">
        <img
          className="rounded-image"
          src={asset(s.image)}
          alt={`Illustrative ${s.title.toLowerCase()}`}
        />
        <div>
          <h2>Built around your requirements.</h2>
          <p>{s.description}</p>
          <h3>Suitable cargo</h3>
          <p>{s.cargo}</p>
          <h3>How we arrange your transport</h3>
          <p>
            Send collection and delivery details, cargo dimensions and estimated
            weight. Our team assesses handling needs, available vehicles,
            documentation and route suitability before providing a quotation.
          </p>
          <p>
            Based in Harare. Regional destinations and availability are
            confirmed per enquiry.
          </p>
          <Link
            to={`/quote?service=${encodeURIComponent(s.title)}`}
            className="button"
          >
            Request a quote
          </Link>
        </div>
      </section>
      <Process />
    </>
  );
}
function Fleet() {
  const [filter, setFilter] = useState("All vehicles");
  const [zoom, setZoom] = useState<string | null>(null);
  const shown = fleet.filter(
    (v) => filter === "All vehicles" || v.category === filter,
  );
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  return (
    <>
      <PageHead
        eyebrow="OUR FLEET"
        title="The right vehicle starts with the right assessment."
        text="Tell us about your cargo. We’ll discuss suitable vehicle and trailer arrangements, subject to verified availability."
      />
      <section className="container section">
        <div className="filters">
          {["All vehicles", ...fleetCategories].map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={c === filter}
              className={c === filter ? "selected" : ""}
            >
              {c}
            </button>
          ))}
        </div>
        {shown.length ? (
          <div className="service-grid">
            {shown.map((v) => (
              <article className="service-card" key={v.id}>
                <button
                  onClick={() => setZoom(v.image)}
                  aria-label={`Enlarge ${v.name} photo`}
                >
                  <img src={asset(v.image)} alt={v.name} />
                </button>
                <div className="service-card-content">
                  <h3>{v.name}</h3>
                  <p>{v.description}</p>
                  <p>Cargo suitability: {v.cargo}</p>
                  {v.capacity && <p>Verified capacity: {v.capacity}</p>}
                  {v.trailer && <p>Trailer: {v.trailer}</p>}
                  <p>
                    {v.available
                      ? "Enquire for availability"
                      : "Currently unavailable"}
                  </p>
                  <Link
                    className="button"
                    to={`/quote?vehicle=${encodeURIComponent(v.name)}`}
                  >
                    Request this vehicle
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="fleet-empty">
            <Truck size={40} />
            <h2>
              {filter === "All vehicles"
                ? "Fleet profiles are being prepared."
                : "No verified listings in this category."}
            </h2>
            <p>
              Actual vehicle photographs, specifications and availability will
              be published once verified by AB Logistics. We do not list
              unconfirmed vehicles or capacities.
            </p>
            <Link
              to={`/quote?vehicle=${encodeURIComponent(filter === "All vehicles" ? "Please advise" : filter)}`}
              className="button"
            >
              Discuss your vehicle requirements
            </Link>
          </div>
        )}
        <div className="illustrative-gallery">
          <div>
            <span className="eyebrow">TRANSPORT IN FOCUS</span>
            <h2>A view from the road.</h2>
            <p>
              Illustrative freight photography. These images do not represent
              verified AB Logistics vehicles.
            </p>
          </div>
          {["hero", "freight", "cargo"].map((im) => (
            <button
              key={im}
              onClick={() => setZoom(im)}
              aria-label={`Open illustrative ${im} photograph`}
            >
              <img
                src={asset(im)}
                alt="Illustrative transport photograph, not a verified AB Logistics vehicle"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </section>
      {zoom && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Illustrative freight photograph"
          onClick={() => setZoom(null)}
        >
          <button
            autoFocus
            aria-label="Close photograph"
            onClick={() => setZoom(null)}
            onKeyDown={(e) => {
              if (e.key === "Tab") e.preventDefault();
            }}
          >
            <X />
          </button>
          <img
            src={asset(zoom)}
            alt="Enlarged illustrative freight photograph"
          />
          <p>
            Illustrative imagery · AB Logistics fleet details await verification
          </p>
        </div>
      )}
      <CTA />
    </>
  );
}
function Industries() {
  return (
    <>
      <PageHead
        eyebrow="INDUSTRIES WE SERVE"
        title="Keeping your world moving."
        text="Every industry has different transport needs. We start by understanding yours."
      />
      <section className="section container">
        <div className="industry-grid">
          {industries.map((name, i) => (
            <article key={name}>
              <img
                src={asset(["road", "cargo", "warehouse"][i % 3])}
                alt={`Illustrative supply chain photography for ${name.toLowerCase()}`}
                loading="lazy"
              />
              <div>
                <h2>{name}</h2>
                <p>
                  {
                    [
                      "Transport suitable agricultural produce and inputs between farms, suppliers and markets.",
                      "Coordinate the movement of suitable mining supplies and equipment, subject to vehicle assessment.",
                      "Connect production operations, suppliers and commercial customers.",
                      "Plan transport for suitable construction materials and site supplies.",
                      "Move packaged inventory between suppliers, wholesalers and retail operations.",
                      "Discuss packaged consumer goods movements and recurring distribution requirements.",
                      "Support the movement of suitable industrial equipment and operating supplies.",
                      "Arrange practical freight solutions for everyday business needs.",
                      "Connect warehouses with suppliers and distribution destinations.",
                    ][i]
                  }
                </p>
                <Link
                  className="text-link"
                  to={`/quote?service=${encodeURIComponent(name)}`}
                >
                  Discuss your cargo
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
function FAQ({ limit }: { limit?: number }) {
  return (
    <div className="faq">
      {faqs.slice(0, limit).map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown size={20} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function Contact() {
  return (
    <>
      <PageHead
        eyebrow="CONTACT AB LOGISTICS"
        title="Let’s talk about your next move."
        text="Share your transportation requirements and help us understand what your business needs."
      />
      <section className="section container contact-grid">
        <aside>
          <span className="eyebrow">OUR OPERATING BASE</span>
          <h2>Harare, Zimbabwe.</h2>
          <p>
            Connecting businesses, industries and markets through professional
            transportation.
          </p>
          <div className="contact-detail">
            <MapPin />
            <div>
              <strong>Business location</strong>
              <p>
                {settings.streetAddress ||
                  "Harare, Zimbabwe · street address awaiting confirmation"}
              </p>
            </div>
          </div>
          <div className="contact-detail">
            <Phone />
            <div>
              <strong>Telephone & WhatsApp</strong>
              <p>
                {settings.phone ? (
                  <a href={`tel:${settings.phone}`}>{settings.phone}</a>
                ) : (
                  "Verified contact numbers to be published."
                )}
              </p>
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
          <div className="contact-detail">
            <Mail />
            <div>
              <strong>Email</strong>
              <p>
                {settings.email ? (
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                ) : (
                  "Verified email address to be published."
                )}
              </p>
            </div>
          </div>
          <div className="contact-detail">
            <Clock3 />
            <div>
              <strong>Business hours</strong>
              <p>{settings.businessHours || "Awaiting confirmation."}</p>
            </div>
          </div>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=Harare%2C%20Zimbabwe"
            target="_blank"
            rel="noreferrer"
          >
            View Harare on Google Maps
          </a>
          <p className="caption">
            City-level location only; this is not a verified office map pin.
          </p>
        </aside>
        <ContactForm />
      </section>
      <section className="container section">
        <span className="eyebrow">HELPFUL INFORMATION</span>
        <h2>Before we get moving.</h2>
        <FAQ />
      </section>
    </>
  );
}
function Legal({ terms = false }: { terms?: boolean }) {
  return (
    <>
      <PageHead
        eyebrow="WEBSITE INFORMATION"
        title={terms ? "Terms & conditions" : "Privacy policy"}
        text="Transparent information about using this website and requesting transport."
      />
      <article className="container section legal">
        <p>Effective 3 December 2026.</p>
        {terms ? (
          <>
            <h2>Transport enquiries</h2>
            <p>
              Website enquiries do not create a transport booking. Cargo
              acceptance, routes, vehicles, rates, insurance responsibilities
              and dates require assessment and written confirmation by AB
              Logistics.
            </p>
            <h2>Availability and information</h2>
            <p>
              Regional routes and fleet suitability must be confirmed for each
              consignment. Illustrative imagery does not establish ownership or
              vehicle availability. No live GPS service, fixed transit times or
              border clearance guarantees are offered by this website.
            </p>
            <h2>Cargo responsibilities</h2>
            <p>
              Provide accurate weights, dimensions, cargo descriptions and
              applicable documents. Specialised, hazardous, refrigerated or
              abnormal-load requirements need explicit assessment and verified
              authorisations.
            </p>
            <h2>Quotations and agreements</h2>
            <p>
              Transport-specific payment terms, liability, insurance and
              cancellation conditions are supplied with the quotation or service
              agreement and must be agreed before booking.
            </p>
          </>
        ) : (
          <>
            <h2>Information you choose to provide</h2>
            <p>
              Quotation and contact forms request the information needed to
              assess freight requirements, including contact details, addresses
              and cargo information. Please do not provide sensitive personal
              information or confidential vehicle registrations.
            </p>
            <h2>Current static website</h2>
            <p>
              Until a submission backend is configured, form data remains in the
              current page memory and is not sent to AB Logistics. Downloaded
              enquiry files are saved only on your device. Closing or refreshing
              the page clears the form. We do not store enquiries in browser
              local storage.
            </p>
            <h2>When online submissions are enabled</h2>
            <p>
              A configured enquiry endpoint receives the details you submit to
              respond to your request. The operator must publish its retention
              period, verified privacy contact and applicable processor details
              before enabling collection. Secure server-side validation, access
              controls and spam protection must be implemented by that operator.
            </p>
            <h2>External services</h2>
            <p>
              External map, WhatsApp and social links open third-party services
              with their own privacy terms. GitHub Pages hosts this website and
              may process technical access data under GitHub’s privacy
              statement. No analytics or marketing cookies are installed by this
              site.
            </p>
            <h2>Your enquiries and privacy requests</h2>
            <p>
              Use the verified company channels listed on the contact page when
              published to ask about your information.
            </p>
          </>
        )}
        <Link className="button secondary" to="/contact">
          Contact information
        </Link>
      </article>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>
            Professional freight transportation from Harare, connecting
            businesses to Zimbabwe and regional markets.
          </p>
          <span className="footer-slogan">
            MOVING GOODS.
            <br />
            CONNECTING MARKETS.
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.slice(1).map(([p, l]) => (
            <Link key={p} to={p}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h3>Transport solutions</h3>
          {services.slice(0, 5).map((s) => (
            <Link to={`/services/${s.slug}`} key={s.slug}>
              {s.title}
            </Link>
          ))}
          <Link to="/tracking">Cargo tracking</Link>
        </div>
        <div>
          <h3>Let’s connect</h3>
          <p>
            <MapPin size={16} /> Harare, Zimbabwe
          </p>
          {settings.email && (
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          )}
          {settings.phone && (
            <a href={`tel:${settings.phone}`}>{settings.phone}</a>
          )}
          {!settings.phone && !settings.email && (
            <p className="footer-note">
              Contact details awaiting confirmation.
            </p>
          )}
          <Link className="button small" to="/quote">
            Request a quote
          </Link>
          {settings.social.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} AB Logistics. All rights reserved.
        </span>
        <div>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms & conditions</Link>
        </div>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
