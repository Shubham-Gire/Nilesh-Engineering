import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Clock3,
  Factory,
  Flame,
  Gauge,
  Mail,
  MapPin,
  Menu,
  Phone,
  Settings2,
  ShieldCheck,
  Waves,
  Wrench,
  X,
} from "lucide-react";
import "./styles.css";

const products = [
  {
    number: "01",
    title: "Oil & gas-fired IBR steam boilers",
    description:
      "Three-pass, horizontal smoke-tube, fully wetback packaged boilers, built to the latest Indian Boiler Regulations.",
    image: "/images/products/oil-gas-boiler.png",
    imageAlt: "Large industrial boiler and manufacturing equipment",
    specs: [
      ["Capacity", "1,000–25,000 kg/h (F&A at 100°C)"],
      ["Pressure", "10.54 / 14.5 / 17.5 kg/cm² (g) and above"],
      ["Fuel", "LDO, FO, gas or dual fuel (oil + gas)"],
      ["Efficiency", "88 ± 2%; up to 92 ± 2% with heat recovery"],
    ],
    detail:
      "Fully automatic pressure-jet burner with high-low or stepless modulation. Class I fusion-welded construction; indigenous or imported burners available.",
    icon: Flame,
  },
  {
    number: "02",
    title: "Solid fuel-fired IBR steam boilers",
    description:
      "Robust, fully wetback packaged boilers designed for dependable performance across a broad range of solid fuels.",
    image: "/images/products/solid-fuel-boiler.png",
    imageAlt: "Industrial plant equipment and pipework",
    specs: [
      ["Capacity", "600–10,000 kg/h"],
      ["Pressure", "10.54 / 14.5 / 17.5 kg/cm² and above"],
      ["Fuel", "Coal, lignite, petcoke, firewood, bagasse and agro-waste"],
      ["Construction", "Three-pass, horizontal smoke tube"],
    ],
    detail:
      "Packaged, fully wetback design built to the latest revisions of Indian Boiler Regulations (IBR). Suitable for husk and other agro-waste fuels.",
    icon: Factory,
  },
  {
    number: "03",
    title: "Coil-type oil & gas steam boilers",
    description:
      "Compact vertical water-tube boilers deliver fast steam and flexible operation for a variety of industrial applications.",
    image: "/images/products/coil-type-boiler.png",
    imageAlt: "Engineer at work in an industrial facility",
    specs: [
      ["Capacity", "100–1,000 kg/h"],
      ["Pressure", "Up to 15 kg/cm²; higher on request"],
      ["Fuel", "HSD, LDO, FO, gas or dual fuel"],
      ["Efficiency", "88 ± 2% based on fuel NCV"],
    ],
    detail:
      "Four-pass vertical water-tube coil design. The brochure describes this boiler range as outside the purview of IBR.",
    icon: Gauge,
  },
  {
    number: "04",
    title: "Small industrial boilers",
    description:
      "Space-conscious horizontal two- or three-pass boilers for smaller process steam requirements.",
    image: "/images/products/small-industrial-boiler.png",
    imageAlt: "Industrial machinery in a fabrication workshop",
    specs: [
      ["Capacity", "400–850 kg/h"],
      ["Working pressure", "7 kg/cm²"],
      ["Fuel", "Oil, coal, wood, bagasse or agro-waste"],
      ["Furnace", "Internal furnace"],
    ],
    detail:
      "Horizontal two- or three-pass configuration, available for oil or solid fuels.",
    icon: Settings2,
  },
];

const clients = [
  "Thermax India Pvt. Ltd., Pune",
  "Brinton Carpets Asia Pvt. Ltd., Pune",
  "Fresenius Kabi India Pvt. Ltd., Pune",
  "Asia Pacific Breweries Ltd., Waluj",
  "Frigorifico Allana Ltd., Paithan",
  "Fortune Pharma Pvt. Ltd., Shendra",
  "Bhakti Extraction, Jalna",
  "Harman Finochem Pvt. Ltd., Aurangabad",
  "PepsiCo India Holdings Pvt. Ltd., Paithan",
  "Tilaknagar Industries Ltd., Shrirampur",
  "Balkrishna Industries Ltd., Waluj",
  "Videocon Industries Ltd., Paithan",
  "Lupin Limited, Chikalthana",
  "Harisharman Tradlink Pvt. Ltd., Paithan",
  "Kaygaon Paper Mills Pvt. Ltd., Gangapur",
  "Align Components Pvt. Ltd., Ranjangaon",
  "Concept Pharmaceuticals Ltd., Chikalthana",
  "John Distilleries Pvt. Ltd., Ahmednagar",
  "United Spirits Ltd., Chikalthana",
  "Wockhardt Infrastructure Dev. Ltd., Shendra",
  "Innotech Pharma Ltd., Waluj",
  "Paschim Chemical Pvt. Ltd., Waluj",
  "Shalini Plywood, Waluj",
  "Rameshwar S.S.K. Ltd., Bhokardan",
  "Garware Polyester Ltd., Waluj",
  "Carlsberg India Pvt. Ltd., Waluj",
  "SAB Miller Breweries Ltd.",
  "Jain Irrigation Systems Ltd., Jalgaon",
  "Abhay Cotex Pvt. Ltd., Jalna",
  "Abhay Cotex Pvt. Ltd., Dhule",
  "Harman Finochem Pvt. Ltd., Shendra",
  "Refkings Cottsoya Pvt. Ltd., Jalna",
  "Geeta Refinery Pvt. Ltd., Jalna",
  "Dilasa Agro Processors & Publishers Pvt. Ltd., Aurangabad",
  "Taiyo Lucid Pvt. Ltd., Waluj",
  "Uttam Energy Pvt. Ltd., Gangapur",
  "Powerlite Blocks Pvt. Ltd., Shendra",
  "Pfizer India, Waluj",
  "Fouress Engineering Ltd., Aurangabad",
  "Pidilite Industries Ltd., Taswade",
  "Mondelēz India Foods Pvt. Ltd., Mawal",
  "Jain Farm Fresh Foods Pvt. Ltd., Jalgaon",
  "Ipca Laboratories Pvt. Ltd., Waluj",
  "Laxmi Paper, Kolhar",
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
  { value: "Class I", label: "IBR-approved manufacturer" },
  { value: "125 kg/cm²", label: "Pressure-part approval" },
  { value: "46", label: "Customers named in our brochure" },
];

const systemTypes = [
  "Steam boilers",
  "Thermic fluid heaters",
  "Water heaters",
  "Hot air generators",
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Nilesh Fabrication home">
      <span className="brand-mark"><Factory size={21} strokeWidth={2.2} /></span>
      <span className="brand-copy">
        <strong>NILESH</strong>
        <span>FABRICATION &amp; ENGINEERING</span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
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
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#products" onClick={closeMenu}>Our products</a>
          <a href="#clients" onClick={closeMenu}>Our clients</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Talk to our team <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img
        className="hero-image"
        src="/images/products/oil-gas-boiler.png"
        alt="Oil and gas-fired packaged steam boiler from the Nilesh product range"
      />
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-content page-width">
        <div className="eyebrow hero-eyebrow"><span /> IBR APPROVED · CLASS I</div>
        <h1>Boilers built for<br /><span>your process.</span></h1>
        <p className="hero-description">
          Nilesh Fabrication &amp; Engineering Services manufactures and repairs industrial boilers, pressure parts and piping in Waluj MIDC, Aurangabad.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#products">
            Explore our solutions <ArrowRight size={18} />
          </a>
          <a className="button button-outline" href="tel:+919923096940">
            <Phone size={17} /> Call our team
          </a>
        </div>
        <div className="hero-note">
          <ShieldCheck size={18} />
          <span>Boiler manufacturer <i /> Pressure-part approval up to 125 kg/cm²</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about us">
        <ArrowDown size={16} />
      </a>
      <div className="hero-side-label">WALUJ MIDC&nbsp; · &nbsp;AURANGABAD, INDIA</div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="credential-band" aria-label="Company credentials">
      <div className="credential-inner page-width">
        {credentials.map((item, index) => (
          <div className="credential" key={item.value}>
            <div className="credential-icon">
              {index === 0 ? <BadgeCheck size={21} /> : index === 1 ? <Gauge size={21} /> : <Factory size={21} />}
            </div>
            <div><strong>{item.value}</strong><span>{item.label}</span></div>
          </div>
        ))}
        <a href="#contact" className="band-link">A partner from design to commissioning <ArrowRight size={17} /></a>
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
        </div>
        <div className="about-copy">
          <p className="lead">
            Industrial boiler experience, from utility operations to pressure-part manufacturing.
          </p>
          <p>
            Nilesh Fabrication &amp; Engineering Services was established in 1996 as a proprietorship, with its manufacturing facility at Waluj MIDC, Aurangabad. Boiler service work began in 1998; pressure-part manufacturing followed in 2004.
          </p>
          <p>
            Proprietor Balasaheb Asaram Pawar began as a utility supervisor at RajHance Paper Manufacturer (1986–1990), then worked as a utility engineer at Rahuri Sugar Industries (1990–1995) and a power-generation engineer at Nath Pulp &amp; Paper Mill (1995–1998). His experience includes boiler projects and erection in accordance with IBR rules.
          </p>
          <div className="about-signoff">
            <span className="signoff-rule" />
            <div><strong>Balasaheb Asaram Pawar</strong><span>Proprietor, Nilesh Fabrication &amp; Engineering Services</span></div>
          </div>
        </div>
      </div>
      <div className="page-width approval-note">
        <ShieldCheck size={19} />
        <p><strong>Manufacturer &amp; repairer approvals</strong><span>IBR Class I Boiler Manufacturer · Pressure-part approval up to 125 kg/cm² from the Director of Steam Boilers, Maharashtra · Boiler and economizer repairer · Pipe fabricator</span></p>
      </div>
      <div className="about-foot page-width">
        <span><Waves size={16} /> Practical process expertise</span>
        <span><ShieldCheck size={16} /> IBR-focused workmanship</span>
        <span><Clock3 size={16} /> Support through the lifecycle</span>
      </div>
    </section>
  );
}

function ServiceStrip() {
  return (
    <section className="service-strip">
      <div className="page-width service-strip-inner">
        <div>
          <div className="eyebrow eyebrow-light"><span /> MORE THAN A BOILER</div>
          <h2>From the boiler house to the last weld.</h2>
        </div>
        <p>
          We assist with boiler selection and sizing, boiler-house layout, auxiliary supply and erection, spares, commissioning, maintenance and operation.
        </p>
        <a className="service-link" href="#contact" aria-label="Ask about our services">
          <ArrowUpRight size={21} />
        </a>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const Icon = product.icon;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="product-number">{product.number}</span>
        <span className="product-image-icon"><Icon size={20} /></span>
      </div>
      <div className="product-info">
        <div className="eyebrow product-eyebrow">INDUSTRIAL BOILER</div>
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
        <a href="#contact" className="product-link">Discuss this boiler <ChevronRight size={17} /></a>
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
            Four proven boiler ranges. Built around your process, fuel and operating requirements.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.number} product={product} />)}
        </div>
        <div className="system-types">
          <div>
            <div className="eyebrow"><span /> HEATING SYSTEMS</div>
            <h3>More ways to put heat to work.</h3>
          </div>
          <div className="system-type-list">
            {systemTypes.map((type) => <span key={type}><Check size={15} />{type}</span>)}
          </div>
        </div>
        <p className="product-disclaimer">
          Specifications shown are indicative. Final configuration and operating parameters are confirmed for each project.
        </p>
      </div>
    </section>
  );
}

function BoilerFeatures() {
  const features = [
    {
      title: "Designed for heat transfer",
      text: "The oil- and gas-fired IBR boiler uses a generously proportioned furnace for radiant heat absorption, followed by second- and third-pass tubes for convective heat transfer.",
      icon: Flame,
    },
    {
      title: "Access for inspection",
      text: "The eccentrically located furnace and staggered smoke tubes provide access for inspection and cleaning. The front door can be opened to clean tubes without disturbing the burner.",
      icon: Wrench,
    },
    {
      title: "Steady steam under changing loads",
      text: "Adequate water and steam spaces are designed to handle fluctuating loads while helping prevent priming, foaming and boiler-water carryover into steam pipelines.",
      icon: Waves,
    },
    {
      title: "Automatic burner controls",
      text: "A burner programmer controls start-up, firing, shutdown and restart based on boiler pressure. Interlocks, a high-pressure cut-out and high/low or modulating pressure control are provided.",
      icon: Settings2,
    },
    {
      title: "Water-level protection",
      text: "The brochure specifies a Mobrey-type dual controller: one switch controls the feed pump, while the other locks out the burner and activates a low-water alarm.",
      icon: Waves,
    },
  ];

  const coilAdvantages = [
    "Full-pressure steam within three minutes from a cold start",
    "Compact design with minimum space and weight",
    "No qualified or full-time boiler attendant required, as stated in the brochure",
    "Fully automatic operation after manual start",
    "Pressure-atomized burner and capability to meet fluctuating loads",
    "Steam produced as it is used; high efficiency and low operating cost",
    "The brochure describes the coil boiler as explosion-proof",
  ];

  return (
    <section className="features-section section-pad">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> ENGINEERING &amp; OPERATION</div>
            <h2>Considered details.<br />Dependable operation.</h2>
          </div>
          <p>Features and operating details described in the company brochure for its boiler ranges.</p>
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
            <div className="eyebrow"><span /> COIL-TYPE BOILER</div>
            <h3>Quick steam.<br />A compact footprint.</h3>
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
  return (
    <section className="clients-section section-pad" id="clients">
      <div className="page-width">
        <div className="clients-top">
          <div>
            <div className="eyebrow"><span /> TRUSTED IN GOOD COMPANY</div>
            <h2>Trusted by teams<br />that make things matter.</h2>
          </div>
          <p>
            The company brochure lists 46 customers across pharmaceuticals, food and beverage, paper, textiles, chemicals and manufacturing.
          </p>
        </div>
        <div className="client-grid" aria-label="Customer logos featured in the company brochure">
          {clientLogos.map((client) => (
            <div className="client-logo" key={client.name}>
              <img src={`/images/clients/${client.image}`} alt={client.name} loading="lazy" />
            </div>
          ))}
        </div>
        <details className="client-list">
          <summary>View all 46 customers named in the brochure</summary>
          <ol>
            {clients.map((client) => <li key={client}>{client}</li>)}
          </ol>
        </details>
        <div className="client-note"><Check size={16} /> Customer logos are reproduced from the company brochure</div>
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
          <div className="eyebrow eyebrow-light"><span /> LET'S GET TO WORK</div>
          <h2>Have a process<br />to keep running?</h2>
          <p>Tell us what you need. We’ll help you find the right boiler or engineering support for your operation.</p>
          <a href="mailto:nilesh.boiler@gmail.com" className="button button-light">
            Start an enquiry <ArrowRight size={18} />
          </a>
        </div>
        <div className="contact-details">
          <a className="contact-card" href="tel:+919923096940">
            <span className="contact-icon"><Phone size={19} /></span>
            <span><small>CALL OUR TEAM</small><strong>+91 99230 96940</strong><em>Also: +91 96659 53535 · 0240-2489759</em></span>
            <ArrowUpRight className="contact-arrow" size={18} />
          </a>
          <a className="contact-card" href="mailto:nilesh.boiler@gmail.com">
            <span className="contact-icon"><Mail size={19} /></span>
            <span><small>EMAIL US</small><strong>nilesh.boiler@gmail.com</strong><em>We welcome your enquiries</em></span>
            <ArrowUpRight className="contact-arrow" size={18} />
          </a>
          <div className="contact-card address-card">
            <span className="contact-icon"><MapPin size={19} /></span>
            <span><small>FACTORY / WORKS</small><strong>Plot No. C-267, Waluj MIDC</strong><em>Aurangabad 431136, Maharashtra, India</em></span>
          </div>
          <div className="contact-card address-card">
            <span className="contact-icon"><MapPin size={19} /></span>
            <span><small>OFFICE</small><strong>Shop G6, Vishal Towers, Vasundhara Colony</strong><em>Near Garware Stop, N-7, CIDCO, Aurangabad 431003</em></span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <Logo />
        <p>IBR-approved boiler manufacturing &amp; engineering · Aurangabad, India</p>
        <span>GSTIN&nbsp; 27AGTPP6558P1Z3</span>
        <a href="#home">Back to top ↑</a>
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
        <Credentials />
        <About />
        <ServiceStrip />
        <Products />
        <BoilerFeatures />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>,
);
