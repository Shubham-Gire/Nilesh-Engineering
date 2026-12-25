import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Factory,
  Flame,
  Gauge,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Settings2,
  ShieldCheck,
  Waves,
  Wrench,
  X,
} from "lucide-react";
import "./styles.css";
import BoilerManufacturingSection from "./BoilerManufacturingSection.jsx";
import HeroBoilerBackground from "./HeroBoilerBackground.jsx";

const products = [
  {
    number: "01",
    category: "IBR PACKAGED BOILER",
    title: "Oil & Gas-fired IBR Steam Boilers",
    description:
      "Three-pass, horizontal, smoke-tube, fully wetback packaged boiler conforming to the latest revisions of Indian Boiler Regulations (IBR).",
    image: "/images/products/oil-gas-boiler.png",
    imageAlt: "Oil and gas-fired three-pass horizontal smoke-tube IBR steam boiler",
    specs: [
      ["Capacity", "1,000 to 25,000 kg/h (F&A 100°C)"],
      ["Working Pressure", "10.54 / 14.5 / 17.5 kg/cm² (g) and above"],
      ["Fuel", "LDO / FO / Gas / Dual Fuel (Oil cum Gas)"],
      ["Thermal Efficiency", "88 ± 2% without HRU · 92 ± 2% with HRU (NCV)"],
    ],
    detail:
      "Class I fusion-welded construction with fully automatic pressure-jet burner (high-low / stepless modulation); indigenous or imported burners available.",
    icon: Flame,
  },
  {
    number: "02",
    category: "IBR SOLID FUEL BOILER",
    title: "Solid Fuel-fired IBR Steam Boilers",
    description:
      "Three-pass, horizontal, smoke-tube, fully wetback packaged boiler built for dependable steam generation across solid and agro-waste fuels.",
    image: "/images/products/solid-fuel-boiler.png",
    imageAlt: "Solid fuel-fired three-pass horizontal smoke-tube IBR steam boiler",
    specs: [
      ["Capacity", "600 to 10,000 kg/h (F&A 100°C)"],
      ["Working Pressure", "10.54 / 14.5 / 17.5 kg/cm² (g) and above"],
      ["Fuel", "Coal, lignite, petcoke, firewood, bagasse, husk / agro-waste"],
      ["Construction", "Three-pass, horizontal, smoke tube, fully wetback"],
    ],
    detail:
      "Packaged fully wetback solid fuel boiler conforming to the latest revisions of Indian Boiler Regulations (IBR).",
    icon: Factory,
  },
  {
    number: "03",
    category: "NON-IBR COIL BOILER",
    title: "Coil Type Oil / Gas Steam Boilers",
    description:
      "Four-pass, vertical, water-tube (coil type) packaged boiler delivering rapid steam output in a compact footprint.",
    image: "/images/products/coil-type-boiler.png",
    imageAlt: "Vertical four-pass coil-type oil and gas steam boiler",
    specs: [
      ["Capacity", "100 to 1,000 kg/h"],
      ["Working Pressure", "Standard up to 15 kg/cm² (g); higher possible"],
      ["Fuel", "HSD / LDO / FO / Gas / Dual Fuel (Oil cum Gas)"],
      ["Thermal Efficiency", "88 ± 2% based on NCV of fuels"],
    ],
    detail:
      "Presently outside the purview of Indian Boiler Regulations (IBR). Pressure-atomized high-velocity burner for clean performance and fluctuating loads.",
    icon: Gauge,
  },
  {
    number: "04",
    category: "SMALL INDUSTRIAL BOILER",
    title: "Horizontal 2 Pass / 3 Pass Industrial Boiler",
    description:
      "Compact horizontal two-pass or three-pass boiler designed for oil or solid fuel firing in small industrial steam applications.",
    image: "/images/products/small-industrial-boiler.png",
    imageAlt: "Horizontal two-pass / three-pass small industrial steam boiler",
    specs: [
      ["Capacity", "400 to 850 kg/h (F&A 100°C)"],
      ["Working Pressure", "7 kg/cm² (g)"],
      ["Fuel", "Oil / Coal / Wood / Bagasse / Agro Waste (Husk)"],
      ["Furnace", "Internal furnace"],
    ],
    detail:
      "Available in horizontal 2-pass and 3-pass configurations for versatile small-scale process steam demands.",
    icon: Settings2,
  },
];

// Exact 46 entries as listed in the company profile PDF (Pages 6–7).
const clients = [
  "Thermax India Pvt. Ltd., Pune",
  "Brinton Carpets Asia Pvt. Ltd., Pune",
  "Fresenius Kabi Pvt. Ltd., Pune",
  "Asia Pacific Breweries Ltd. (Aurangabad), MIDC Waluj, Aurangabad",
  "Frigorifico Allana Ltd., Gevrai, Tal. Paithan, Aurangabad",
  "Fortune Pharma Pvt. Ltd., MIDC Shendra, Aurangabad",
  "Bhakti Extraction, MIDC Jalna",
  "Harman Finochem Pvt. Ltd., MIDC Chikalthana, Aurangabad",
  "PepsiCo India Holdings Pvt. Ltd., Plot D-7, MIDC Paithan, Aurangabad",
  "Tilaknagar Industries Ltd., Tal. Shrirampur, Ahmednagar",
  "Balkrishna Tyres Ltd. (BKT), MIDC Waluj, Aurangabad",
  "Videocon Industries Ltd., 14 km Stone, Tal. Paithan, Aurangabad",
  "Lupin Limited, MIDC Chikalthana, Aurangabad",
  "Harisharman Tradlink Pvt. Ltd., Gut No. 67, Farola, Paithan, Aurangabad",
  "Kaygaon Paper Mills Pvt. Ltd., Kaygaon, Tal. Gangapur, Aurangabad",
  "Align Components Pvt. Ltd., MIDC Ranjangaon, Dist. Pune",
  "Concept Pharmaceuticals Ltd., A-28/3, MIDC Chikalthana, Aurangabad",
  "John Distilleries Pvt. Ltd., Chitali, Ahmednagar",
  "United Spirits Limited, MIDC Chikalthana, Aurangabad",
  "Wockhardt Infrastructure Dev. Ltd., SEZ Shendra, Aurangabad",
  "Innotech Pharma Ltd., MIDC Waluj, Aurangabad",
  "Paschim Chemical Pvt. Ltd., MIDC Waluj, Aurangabad",
  "Shalini Plywood, MIDC Waluj, Aurangabad",
  "Rameshwar S.S.K. Ltd., Bhokardan, Jalna",
  "Garware Polyester Ltd., MIDC Waluj, Aurangabad",
  "Carlsberg India Pvt. Ltd., Plot H-17/1/1, MIDC Waluj, Aurangabad",
  "Fresenius Kabi India Pvt. Ltd., Pune",
  "SAB Miller Breweries Ltd.",
  "Jain Irrigation Systems Ltd., Jalgaon",
  "Abhay Cotex Pvt. Ltd., Jalna",
  "Abhay Cotex Pvt. Ltd., Dhule",
  "Harman Finochem Pvt. Ltd., Shendra, Aurangabad",
  "Refkings Cottsoya Pvt. Ltd., Jalna",
  "Geeta Refinery Pvt. Ltd., Jalna",
  "Dilasa Agro Processors & Publishers Pvt. Ltd., Aurangabad",
  "Taiyo Lucid Pvt. Ltd., Waluj, Aurangabad",
  "Uttam Energy Pvt. Ltd., Gangapur, Aurangabad",
  "Powerlite Blocks Pvt. Ltd., Shendra, Aurangabad",
  "Pfizer India, Waluj, Aurangabad",
  "Fouress Engineering Ltd., Aurangabad",
  "Pidilite Industries Ltd., Taswade, Karad, Satara",
  "Mondelēz India Foods Pvt. Ltd., Mawal, Pune",
  "Jain Farm Fresh Foods Pvt. Ltd., Shirsoli, Jalgaon",
  "Ipca Laboratories Pvt. Ltd., Waluj, Aurangabad",
  "Laxmi Paper, Kolhar, Shrirampur",
  "Laxmi Organic Pvt. Ltd., Mahad",
];

const clientLogos = [
  { name: "IPCA", image: "brochure-logo-01.png" },
  { name: "Jain Irrigation Systems", image: "brochure-logo-02.png" },
  { name: "Harman", image: "brochure-logo-03.png" },
  { name: "Brintons", image: "brochure-logo-04.png" },
  { name: "Fresenius Kabi", image: "brochure-logo-05.png" },
  { name: "Allana", image: "brochure-logo-06.png" },
  { name: "AB InBev", image: "brochure-logo-07.png" },
  { name: "Taiyo", image: "brochure-logo-08.png" },
  { name: "PepsiCo", image: "brochure-logo-09.png" },
  { name: "BKT", image: "brochure-logo-10.png" },
  { name: "Lupin", image: "brochure-logo-11.png" },
  { name: "John Distilleries", image: "brochure-logo-12.png" },
  { name: "UB Group", image: "brochure-logo-13.png" },
  { name: "Concept Group", image: "brochure-logo-14.png" },
  { name: "Pidilite", image: "brochure-logo-15.png" },
  { name: "Carlsberg", image: "brochure-logo-16.png" },
  { name: "SAB Miller", image: "brochure-logo-17.png" },
  { name: "Garware", image: "brochure-logo-18.png" },
  { name: "Wockhardt", image: "brochure-logo-24.png" },
  { name: "Mondelēz International", image: "brochure-logo-19.png" },
  { name: "Laxmi Organic", image: "brochure-logo-20.png" },
  { name: "Jain Farm Fresh", image: "brochure-logo-21.png" },
  { name: "Align Components", image: "brochure-logo-22.png" },
  { name: "Pfizer", image: "brochure-logo-23.png" },
];

const credentials = [
  { value: "Class I", label: "IBR-approved manufacturer & repairer" },
  { value: "125 kg/cm²", label: "Pressure-part working pressure approval" },
  { value: "Est. 1996", label: "Waluj MIDC, Aurangabad facility" },
  { value: "46 Listings", label: "Industrial client installations" },
];

const approvals = [
  "Boiler Manufacturer",
  "Pressure Part Manufacturer",
  "Boiler & Economizer Repairer",
  "Pipe Fabricator",
];

const timeline = [
  { period: "1986–1990", role: "Supervisor, Utility Department", org: "RajHance Paper Manufacturer" },
  { period: "1990–1995", role: "Utility Engineer", org: "Rahuri Sugar Industries" },
  { period: "1995–1998", role: "Power Generation Engineer", org: "Nath Pulp & Paper Mill" },
  { period: "1996 / 1998", role: "Founded Nilesh Fabrication · IBR Boiler Services", org: "Waluj MIDC, Aurangabad" },
  { period: "2004–Present", role: "Boiler Pressure-Part Manufacturing", org: "Approved up to 125 kg/cm²" },
];

const systemTypes = [
  "Steam Boilers",
  "Thermic Fluid Heaters",
  "Water Heaters",
  "Hot Air Generators",
];

const WHATSAPP_NUMBER = "919923096940";
const MAPS_URL =
  "https://www.google.com/maps/place/Nilesh+Fabrication+and+Engineering+Services/@19.8377811,75.2492292,17z/data=!4m6!3m5!1s0x3bdb992030cbf333:0xbf81b58cc257d357!8m2!3d19.8377811!4d75.2492292!16s%2Fg%2F11f322r3k9";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=19.8377811,75.2492292&z=16&output=embed";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const galleryPhotos = [
  {
    src: "/images/gallery/workshop-04.jpg",
    title: "Finished boiler with NF nameplate",
    caption: "Nilesh Fabrication & Engineering Services badge on packaged boiler",
  },
  {
    src: "/images/gallery/workshop-05.jpg",
    title: "Dual packaged boilers in workshop",
    caption: "Two completed horizontal smoke-tube boilers at Waluj MIDC",
  },
  {
    src: "/images/gallery/workshop-02.jpg",
    title: "Boiler assembly & machining bay",
    caption: "Horizontal wetback boiler fabrication at Plot No. C-267, Waluj MIDC",
  },
  {
    src: "/images/gallery/workshop-03.jpg",
    title: "Front smoke-box door fabrication",
    caption: "Heavy-duty hinged front doors for accessible tube cleaning",
  },
  {
    src: "/images/gallery/workshop-01.jpg",
    title: "Insulated steam piping installation",
    caption: "Aluminum-cladded industrial steam header & valve piping on site",
  },
  {
    src: "/images/gallery/workshop-06.jpg",
    title: "Flanged pipe & chimney fabrication",
    caption: "Custom flanged piping fabricated alongside boiler shell",
  },
];

function BrandEmblem({ size = 38 }) {
  return (
    <span className="brand-emblem" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none" className="brand-monogram">
        <rect x="2" y="2" width="36" height="36" rx="4" fill="#183644" stroke="#df8246" strokeWidth="1.75" />
        <path d="M11 29V11h3.2l6.6 11.4V11h3v18h-3.1l-6.7-11.5V29H11Z" fill="#ffffff" />
        <path d="M26.5 11H33v2.6h-3.8v4.8h3.4v2.6h-3.4V29h-2.7V11Z" fill="#df8246" />
      </svg>
    </span>
  );
}

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Nilesh Fabrication & Engineering Services home">
      <BrandEmblem size={38} />
      <span className="brand-copy">
        <strong>NILESH</strong>
        <span>FABRICATION &amp; ENGINEERING</span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="header-topbar">
        <div className="header-topbar-inner">
          <span className="topbar-badge">
            <ShieldCheck size={13} /> IBR Approved Class I Manufacturer · Waluj MIDC, Aurangabad
          </span>
          <div className="topbar-contacts">
            <a href="tel:+919923096940"><Phone size={12} /> +91 99230 96940</a>
            <span className="topbar-sep" aria-hidden="true" />
            <a href="mailto:nilesh.boiler@gmail.com"><Mail size={12} /> nilesh.boiler@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="header-inner">
        <Logo />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#manufacturing" onClick={closeMenu}>Manufacturing</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#gallery" onClick={closeMenu}>Workshop</a>
          <a href="#clients" onClick={closeMenu}>Clients</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Request Quote <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <HeroBoilerBackground />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="page-width hero-layout hero-layout-single">
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span /> IBR APPROVED · CLASS I</div>
          <h1>Precision Steam Boilers.<br /><span>Engineered to IBR Class I.</span></h1>
          <p className="hero-description">
            Nilesh Fabrication &amp; Engineering Services designs, manufactures and repairs IBR steam boilers, pressure parts, economizers and industrial piping in Waluj MIDC, Aurangabad.
          </p>
          <div className="hero-tags" aria-label="Core approvals">
            {approvals.map((item) => (
              <span key={item}><Check size={13} />{item}</span>
            ))}
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#manufacturing">
              How it&apos;s made <ArrowRight size={18} />
            </a>
            <a
              className="button button-whatsapp"
              href={whatsappLink("Hello Nilesh Fabrication, I would like to enquire about your boilers and engineering services.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} /> WhatsApp enquiry
            </a>
            <a className="button button-outline" href="tel:+919923096940">
              <Phone size={17} /> +91 99230 96940
            </a>
          </div>
          <div className="hero-note">
            <ShieldCheck size={18} />
            <span>Pressure-part approval up to 125 kg/cm² · Director of Steam Boilers, Maharashtra</span>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#manufacturing" aria-label="Scroll to boiler manufacturing process">
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

function Credentials() {
  return (
    <section className="credential-band" aria-label="Company credentials">
      <div className="credential-inner page-width">
        {credentials.map((item, index) => {
          const icons = [BadgeCheck, Gauge, Clock3, Factory];
          const Icon = icons[index];
          return (
            <div className="credential" key={item.value}>
              <div className="credential-icon">
                <Icon size={20} />
              </div>
              <div>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-width about-grid">
        <div className="about-heading">
          <div className="eyebrow"><span /> ABOUT NILESH</div>
          <h2>Built on experience.<br /><span>Driven by good engineering.</span></h2>
          <p className="about-summary">
            A team of qualified engineers experienced in designing, manufacturing and servicing steam boilers, thermic fluid heaters, water heaters and hot air generators for varied fuels.
          </p>
          <div className="approval-note">
            <ShieldCheck size={20} />
            <div>
              <strong>IBR Class I Approvals</strong>
              <p>
                Approved as Boiler Manufacturer, Pressure Part Manufacturer (up to 125 kg/cm²), Boiler &amp; Economizer Repairer, and Pipe Fabricator by the Director of Steam Boilers, Maharashtra State, Mumbai.
              </p>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <p className="lead">
            Industrial boiler expertise spanning utility operations, project erection and pressure-part manufacturing.
          </p>
          <p>
            Nilesh Fabrication &amp; Engineering Services was established in 1996 as a proprietorship with its manufacturing facility at Waluj MIDC, Aurangabad. Boiler service operations as per IBR rules began in 1998, followed by boiler pressure-part manufacturing in 2004.
          </p>
          <p>
            Proprietor Shri. Balasaheb Asaram Pawar brings hands-on project and erection experience in boilers and pressure parts under IBR Rules 1962 across paper, sugar and power generation industries.
          </p>

          <div className="timeline" aria-label="Experience timeline">
            {timeline.map((step) => (
              <div className="timeline-item" key={step.period}>
                <span className="timeline-period">{step.period}</span>
                <div>
                  <strong>{step.role}</strong>
                  <em>{step.org}</em>
                </div>
              </div>
            ))}
          </div>

          <div className="about-signoff">
            <span className="signoff-rule" />
            <div>
              <strong>Shri. Balasaheb Asaram Pawar</strong>
              <span>Proprietor, Nilesh Fabrication &amp; Engineering Services</span>
            </div>
          </div>
        </div>
      </div>
      <div className="about-foot page-width">
        <span><Waves size={16} /> Practical utility &amp; process expertise</span>
        <span><ShieldCheck size={16} /> IBR Rules 1962 &amp; Class I workmanship</span>
        <span><Clock3 size={16} /> Support across the full boiler lifecycle</span>
      </div>
    </section>
  );
}

function ServiceStrip() {
  return (
    <section className="service-strip">
      <div className="page-width service-strip-inner">
        <div>
          <div className="eyebrow eyebrow-light"><span /> END-TO-END SUPPORT</div>
          <h2>From boiler-house layout to commissioning &amp; spares.</h2>
        </div>
        <p>
          “We assist you in the selection of the right type and size of boiler and heating system; boiler house layout, supply and erection of boiler house auxiliaries, supply of spares as well as commissioning, maintenance and operation.”
        </p>
        <a className="service-link" href="#contact" aria-label="Discuss boiler house services">
          <ArrowUpRight size={21} />
        </a>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const Icon = product.icon;
  const mailtoSubject = encodeURIComponent(`Enquiry: ${product.title}`);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="product-number">{product.number}</span>
      </div>
      <div className="product-info">
        <div className="eyebrow product-eyebrow"><Icon size={15} /> {product.category}</div>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <dl className="spec-list">
          {product.specs.map(([label, value]) => (
            <div className="spec-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="product-detail">{product.detail}</p>
        <div className="product-card-actions">
          <a
            href={whatsappLink(`Hello Nilesh Fabrication, I would like to enquire about the ${product.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="product-link product-link-wa"
          >
            <MessageCircle size={15} /> WhatsApp enquiry
          </a>
          <a href={`mailto:nilesh.boiler@gmail.com?subject=${mailtoSubject}`} className="product-link">
            Email quote <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}

function Products() {
  return (
    <section className="products-section section-pad" id="products">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> OUR PRODUCTS</div>
            <h2>Steam solutions for<br />real-world demands.</h2>
          </div>
          <p>
            Four proven industrial boiler ranges built around your process pressure, steam capacity and fuel availability.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.number} product={product} />)}
        </div>
        <div className="system-types">
          <div>
            <div className="eyebrow"><span /> HEATING SYSTEMS</div>
            <h3>Complete thermal equipment range.</h3>
          </div>
          <div className="system-type-list">
            {systemTypes.map((type) => <span key={type}><Check size={16} />{type}</span>)}
          </div>
        </div>
        <p className="product-disclaimer">
          Specifications shown are standard ranges. Final configuration, auxiliaries and operating parameters are tailored to each project.
        </p>
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = React.useState(null);

  React.useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> WORKSHOP &amp; INSTALLATIONS</div>
            <h2>Real fabrication.<br />Built at Waluj MIDC.</h2>
          </div>
          <p>
            Actual boiler manufacturing, smoke-box doors, flanged piping and site installations from our Aurangabad workshop.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryPhotos.map((photo) => (
            <button
              type="button"
              className="gallery-card"
              key={photo.src}
              onClick={() => setActive(photo)}
              aria-label={`View larger image: ${photo.title}`}
            >
              <div className="gallery-image-wrap">
                <img src={photo.src} alt={photo.title} loading="lazy" />
              </div>
              <div className="gallery-meta">
                <strong>{photo.title}</strong>
                <span>{photo.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActive(null)}
              aria-label="Close image preview"
            >
              <X size={22} />
            </button>
            <img src={active.src} alt={active.title} />
            <div className="lightbox-caption">
              <strong>{active.title}</strong>
              <span>{active.caption}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function BoilerFeatures() {
  const features = [
    {
      title: "High radiant & convective heat transfer",
      text: "Generously proportioned furnace (first pass) maximizes radiant heat absorption, while hot flue gases pass through the internal wetback reversing chamber and second- and third-pass smoke tubes.",
      icon: Flame,
    },
    {
      title: "Large furnace volume & longer life",
      text: "Ample furnace geometry helps avoid flame impingement on the rear of the furnace, prevents clinker formation and delivers enhanced furnace service life.",
      icon: ShieldCheck,
    },
    {
      title: "Eccentric furnace & easy inspection",
      text: "Smoke tubes are staggered on one side of an eccentrically located furnace, offering direct access to the outer furnace surface for inspection and scale removal.",
      icon: Wrench,
    },
    {
      title: "Single smoke box & burner clearance",
      text: "A single smoke box opens all smoke tubes for cleaning. With the burner mounted directly in front of the furnace, the front door opens for tube cleaning without disturbing the burner.",
      icon: Factory,
    },
    {
      title: "Steady steam under fluctuating loads",
      text: "Adequate water and steam spaces meet fluctuating process loads without appreciable pressure drop—preventing priming, foaming and carryover while delivering high dryness fraction steam.",
      icon: Waves,
    },
    {
      title: "Automatic controls & Mobrey safety",
      text: "Burner programmer manages start-up, firing, shutdown and restart with safety interlocks, high-pressure cut-out and modulation switch. External Mobrey-type dual float controller operates the feed pump and triggers low-water burner lockout with alarm.",
      icon: Settings2,
    },
  ];

  const coilAdvantages = [
    "Presently exempted from Indian Boiler Regulations (IBR)",
    "No qualified or full-time boiler attendant required",
    "Full-pressure steam within three minutes from a cold start",
    "Compact design with minimum space and weight",
    "Explosion-proof coil construction",
    "Fully automatic operation after a manual start",
    "High efficiency with low operating cost",
    "High-velocity pressure-atomized burner for clean performance",
    "Capable of meeting fluctuating steam loads",
    "Steam produced on demand as it is used",
  ];

  return (
    <section className="features-section section-pad" id="engineering">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> ENGINEERING &amp; SALIENT FEATURES</div>
            <h2>Considered details.<br />Dependable operation.</h2>
          </div>
          <p>Design advantages and safety controls engineered into our packaged IBR and coil-type steam boilers.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ title, text, icon: Icon }) => (
            <article className="feature-card" key={title}>
              <span className="feature-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="coil-advantages">
          <div>
            <div className="eyebrow eyebrow-light"><span /> COIL-TYPE BOILER ADVANTAGES</div>
            <h3>Quick steam.<br />A compact footprint.</h3>
            <p className="coil-note">
              Designed for rapid process heat-up in facilities where floor space and start-up time matter.
            </p>
          </div>
          <ul>
            {coilAdvantages.map((advantage) => (
              <li key={advantage}><Check size={16} />{advantage}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const [query, setQuery] = React.useState("");
  const [showList, setShowList] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return clients.map((name, idx) => ({ num: idx + 1, name }));
    return clients
      .map((name, idx) => ({ num: idx + 1, name }))
      .filter(({ name }) => name.toLowerCase().includes(q));
  }, [query]);

  return (
    <section className="clients-section section-pad" id="clients">
      <div className="page-width">
        <div className="clients-top">
          <div>
            <div className="eyebrow"><span /> OUR HAPPY CUSTOMERS</div>
            <h2>Trusted by leading<br />industrial teams.</h2>
          </div>
          <p>
            Serving 46 listed client installations across pharmaceuticals, food &amp; beverage, breweries, paper, textiles, chemicals, tyres and engineering.
          </p>
        </div>
        <div className="client-grid" aria-label="Featured customer logos">
          {clientLogos.map((client) => (
            <div className="client-logo" key={client.name} title={client.name}>
              <img
                src={`/images/clients/${client.image}`}
                alt={client.name}
                className={client.image === "brochure-logo-22.png" ? "logo-boost" : undefined}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="client-directory">
          <button
            type="button"
            className="directory-toggle"
            aria-expanded={showList}
            onClick={() => setShowList((prev) => !prev)}
          >
            <span>View complete list of all 46 customers</span>
            <ChevronDown size={18} className={showList ? "is-rotated" : ""} />
          </button>

          {showList && (
            <div className="directory-panel">
              <div className="directory-search">
                <Search size={16} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by company or location (e.g. Waluj, Pune, Pharma)..."
                  aria-label="Filter customer list"
                />
                {query && (
                  <button type="button" className="clear-search" onClick={() => setQuery("")} aria-label="Clear filter">
                    <X size={14} />
                  </button>
                )}
              </div>
              <ol className="directory-list">
                {filtered.map(({ num, name }) => (
                  <li key={`${num}-${name}`} value={num}>{name}</li>
                ))}
              </ol>
              {filtered.length === 0 && (
                <p className="directory-empty">No customers matched “{query}”.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="page-width contact-inner">
        <div className="contact-copy">
          <div className="eyebrow eyebrow-light"><span /> WE ARE LOOKING FOR YOUR ENQUIRIES</div>
          <h2>Have a process<br />to keep running?</h2>
          <p>
            Share your steam capacity, working pressure, fuel type or repair requirement. Our team will help you select the right solution.
          </p>
          <div className="contact-cta-group">
            <a
              href={whatsappLink("Hello Nilesh Fabrication, I would like to enquire about boilers / repairs / pressure parts.")}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-whatsapp"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a href="mailto:nilesh.boiler@gmail.com?subject=Boiler%20Enquiry" className="button button-light">
              Send email <ArrowRight size={18} />
            </a>
          </div>
          <div className="gst-badge">
            <span>GST No.</span>
            <strong>27AGTPP6558P1Z3</strong>
          </div>
        </div>
        <div className="contact-details">
          <a
            className="contact-card contact-card-wa"
            href={whatsappLink("Hello Nilesh Fabrication, please share details regarding boiler / engineering services.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon contact-icon-wa"><MessageCircle size={19} /></span>
            <span>
              <small>WHATSAPP CALL &amp; ENQUIRY</small>
              <strong>+91 99230 96940</strong>
              <em>Instant chat for quotes, specs &amp; service bookings</em>
            </span>
            <ArrowUpRight className="contact-arrow" size={18} />
          </a>
          <div className="contact-card">
            <span className="contact-icon"><Phone size={19} /></span>
            <span>
              <small>CALL OUR TEAM</small>
              <span className="phone-links">
                <a href="tel:+919923096940"><strong>+91 99230 96940</strong></a>
                <a href="tel:+919665953535">+91 96659 53535</a>
                <a href="tel:+912402489759">0240-2489759</a>
              </span>
            </span>
          </div>
          <a className="contact-card" href="mailto:nilesh.boiler@gmail.com">
            <span className="contact-icon"><Mail size={19} /></span>
            <span>
              <small>EMAIL US</small>
              <strong>nilesh.boiler@gmail.com</strong>
              <em>Boiler sales, pressure parts, repairs &amp; spares</em>
            </span>
            <ArrowUpRight className="contact-arrow" size={18} />
          </a>
          <div className="contact-card address-card">
            <span className="contact-icon"><MapPin size={19} /></span>
            <span>
              <small>FACTORY / WORKS · PLUS CODE R6QX+4M</small>
              <strong>Plot No. C-267, MIDC Waluj</strong>
              <em>Waladgaon, Aurangabad – 431136, Maharashtra, India</em>
            </span>
          </div>
          <div className="contact-card address-card">
            <span className="contact-icon"><MapPin size={19} /></span>
            <span>
              <small>OFFICE</small>
              <strong>Shop No. G6, Vishal Towers, Vasundhara Colony</strong>
              <em>Near Garware Stop, N-7, CIDCO, Aurangabad – 431003</em>
            </span>
          </div>
        </div>
      </div>

      <EnquiryForm />

      <div className="page-width map-wrap">
        <div className="map-header">
          <div>
            <div className="eyebrow eyebrow-light"><span /> FIND OUR WORKSHOP</div>
            <h3>MIDC Waluj, Aurangabad</h3>
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-outline map-link-btn"
          >
            <MapPin size={16} /> Open in Google Maps <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="map-frame">
          <iframe
            title="Nilesh Fabrication and Engineering Services location on Google Maps"
            src={MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function EnquiryForm() {
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    requirement: "Oil & Gas-fired IBR Steam Boiler",
    capacity: "",
    message: "",
  });
  const [copied, setCopied] = React.useState(false);

  const buildSummary = () => {
    const lines = [
      `Hello Nilesh Fabrication & Engineering Services,`,
      ``,
      `Name / Company: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Requirement: ${form.requirement}`,
    ];
    if (form.capacity.trim()) lines.push(`Capacity / Pressure: ${form.capacity.trim()}`);
    if (form.message.trim()) lines.push(`Details: ${form.message.trim()}`);
    return lines.join("\n");
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    window.open(whatsappLink(buildSummary()), "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page-width rfq-wrap">
      <div className="rfq-intro">
        <div className="eyebrow eyebrow-light"><span /> QUICK RFQ / ENQUIRY</div>
        <h3>Request a Quote</h3>
        <p>
          Fill in your basic requirement and send it directly via WhatsApp or copy the summary to share with your team.
        </p>
      </div>
      <form className="rfq-form" onSubmit={handleWhatsAppSubmit}>
        <label>
          <span>Name / Company *</span>
          <input
            type="text"
            required
            placeholder="e.g. Rajesh Patil, ABC Pharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label>
          <span>Phone Number *</span>
          <input
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </label>
        <label>
          <span>Boiler / Service Type</span>
          <select
            value={form.requirement}
            onChange={(e) => setForm({ ...form, requirement: e.target.value })}
          >
            <option>Oil &amp; Gas-fired IBR Steam Boiler</option>
            <option>Solid Fuel-fired IBR Steam Boiler</option>
            <option>Coil Type Oil / Gas Steam Boiler</option>
            <option>Horizontal 2 / 3 Pass Small Industrial Boiler</option>
            <option>Pressure Parts / Economizer Repair</option>
            <option>Industrial Pipe Fabrication &amp; Erection</option>
            <option>Spares / Maintenance / Commissioning</option>
          </select>
        </label>
        <label>
          <span>Capacity / Working Pressure</span>
          <input
            type="text"
            placeholder="e.g. 2,000 kg/h · 10.54 kg/cm² (g)"
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          />
        </label>
        <label className="rfq-full">
          <span>Additional Details</span>
          <textarea
            rows={2}
            placeholder="Fuel type, site location, timeline or repair notes..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </label>
        <div className="rfq-actions rfq-full">
          <button type="submit" className="button button-whatsapp">
            <MessageCircle size={17} /> Send Enquiry on WhatsApp
          </button>
          <a
            className="button button-outline"
            href={`mailto:nilesh.boiler@gmail.com?subject=${encodeURIComponent(`RFQ: ${form.requirement}`)}&body=${encodeURIComponent(buildSummary())}`}
          >
            <Mail size={16} /> Open in Email
          </a>
          <button type="button" className="button button-outline" onClick={handleCopy}>
            {copied ? <Check size={16} /> : null}
            {copied ? "Copied!" : "Copy Summary"}
          </button>
        </div>
      </form>
    </div>
  );
}

function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink("Hello Nilesh Fabrication, I have an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nilesh Fabrication on WhatsApp"
      title="WhatsApp Enquiry (+91 99230 96940)"
    >
      <svg className="whatsapp-float-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M16 3.2A12.8 12.8 0 0 0 5.7 23l-1.5 5.5 5.6-1.4A12.8 12.8 0 1 0 16 3.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text
          x="16"
          y="21"
          fill="currentColor"
          fontFamily="Arial, sans-serif"
          fontSize="17"
          fontWeight="700"
          textAnchor="middle"
        >
          W
        </text>
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <Logo />
        <p>IBR Class I Boiler &amp; Pressure Part Manufacturer · Economizer Repairer · Pipe Fabricator</p>
        <div className="footer-links">
          <a href="#engineering">Engineering</a>
          <a href="#gallery">Workshop</a>
          <a href="#clients">Clients</a>
          <span>GSTIN&nbsp; 27AGTPP6558P1Z3</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BoilerManufacturingSection />
        <Credentials />
        <About />
        <ServiceStrip />
        <Products />
        <Gallery />
        <BoilerFeatures />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>,
);
