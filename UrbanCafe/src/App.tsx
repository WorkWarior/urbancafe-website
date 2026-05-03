import { useState, useEffect } from "react";
import {
  MapPin,
  Clock,
  Star,
  Coffee,
  ChevronDown,
  Menu,
  X,
  Wifi,
  Users,
  Laptop,
  ShoppingBag,
} from "lucide-react";

// Social media SVG icons
const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

// ── Types ──────────────────────────────────────────────────────────────────────
interface MenuItem {
  name: string;
  size?: string;
  desc?: string;
  price: string;
}

interface MenuCategory {
  title: string;
  icon?: string;
  items: MenuItem[];
}

interface Review {
  name: string;
  initials: string;
  badge?: string;
  stars: number;
  text: string;
  date: string;
  food?: number;
  service?: number;
  ambiance?: number;
}

// ── Data ───────────────────────────────────────────────────────────────────────
const menuData: Record<string, MenuCategory[]> = {
  espresso: [
    {
      title: "Espresso Single Origin – 100% Arabica",
      items: [
        { name: "Espresso", size: "25 ml", price: "10 lei" },
        { name: "Espresso Dublu", size: "50 ml", price: "12 lei" },
        { name: "Espresso Decaf", size: "25 ml", price: "10 lei" },
        { name: "Americano", size: "200 ml", price: "12 lei" },
        { name: "Filtru", size: "300 ml", price: "12 lei" },
        { name: "Macchiato", size: "40 ml", price: "10 lei" },
        { name: "Flat White", size: "300 ml", price: "14 lei" },
        { name: "Cortado", size: "100 ml", price: "12 lei" },
        { name: "Cappuccino", size: "300 ml", price: "12 lei" },
        { name: "Mochaccino", size: "300 ml", price: "15 lei" },
        { name: "Latte", size: "300 ml", price: "15 lei" },
        { name: "Vegan Latte", size: "300 ml", price: "18 lei" },
        { name: "Vegan Cappuccino", size: "200 ml", price: "15 lei" },
        { name: "Vegan Flat White", size: "200 ml", price: "15 lei" },
        { name: "Cold Brew", size: "200 ml", price: "20 lei" },
        { name: "Frappé", size: "360 ml", desc: "bază frappé, espresso, lapte, sirop, gheață, cremă vegetală, topping", price: "25 lei" },
      ],
    },
  ],
  hot: [
    {
      title: "Hot",
      items: [
        { name: "Ciocolată Caldă", size: "240 ml", desc: "pudră de ciocolată, lapte", price: "16 lei" },
        { name: "Ceai Althaus", size: "240 ml", desc: "althaus tea", price: "14 lei" },
        { name: "Spiced Chai Latte", size: "240 ml", desc: "spiced chai, lapte vegetal", price: "20 lei" },
        { name: "Matcha Latte", size: "240 ml", desc: "matcha, lapte vegetal", price: "20 lei" },
        { name: "Cinnamon Ginger Latte", size: "360 ml", desc: "espresso dublu, scorțișoară, ghimbir, sirop, lapte", price: "20 lei" },
      ],
    },
  ],
  soft: [
    {
      title: "Soft Drinks",
      items: [
        { name: "Fresh de Lămâie", size: "400 ml", price: "18 lei" },
        { name: "Fresh de Portocale", size: "300 ml", price: "18 lei" },
        { name: "Fentimans Drinks", size: "275 ml", price: "20 lei" },
        { name: "Mellow Drinks", size: "330 ml", price: "20 lei" },
        { name: "Fritz Drinks", size: "330 ml", price: "20 lei" },
        { name: "Red Bull", size: "250 ml", price: "12 lei" },
        { name: "Kinley", size: "330 ml", price: "12 lei" },
        { name: "Cola", size: "330 ml", price: "12 lei" },
        { name: "Apă Plată", size: "500 ml", price: "10 lei" },
        { name: "Apă Minerală", size: "500 ml", price: "10 lei" },
        { name: "Apă Minerală cu Arome", size: "330 ml", price: "12 lei" },
      ],
    },
  ],
  alcohol: [
    {
      title: "Alcohol Drinks",
      items: [
        { name: "Classic Drinks", size: "40 ml", desc: "vodka, cognac, whisky, jagermeister", price: "15 lei" },
        { name: "Premium Drinks", size: "40 ml", desc: "vodka, cognac, whisky, rom", price: "25 lei" },
        { name: "Corona", size: "330 ml", price: "20 lei" },
        { name: "Budweiser", size: "330 ml", price: "15 lei" },
        { name: "Prosecco", size: "200 ml", price: "25 lei" },
      ],
    },
  ],
  summer: [
    {
      title: "Summer",
      items: [],
    },
  ],
  chec: [
    {
      title: "Chec – 12 lei / bucată",
      items: [
        { name: "Chec cu lămâie, zmeură, ciocolată Ruby", price: "12 lei" },
        { name: "Chec cu cacao, portocale, chipsuri de ciocolată", price: "12 lei" },
        { name: "Chec cu nucă, prune", price: "12 lei" },
        { name: "Chec cu alune de pădure, ciocolată cu lapte", price: "12 lei" },
        { name: "Chec cu merișoare, ciocolată albă", price: "12 lei" },
      ],
    },
  ],
  shop: [
    {
      title: "Shop",
      items: [],
    },
  ],
};

const menuTabs = [
  { key: "espresso", label: "Espresso & Cafea" },
  { key: "hot", label: "Hot Drinks" },
  { key: "soft", label: "Soft Drinks" },
  { key: "alcohol", label: "Alcohol Drinks" },
  { key: "summer", label: "Summer ☀️" },
  { key: "chec", label: "Chec" },
  { key: "shop", label: "Shop 🛍️" },
];

const reviews: Review[] = [
  {
    name: "Evy Mărginean",
    initials: "EM",
    badge: "Local Guide",
    stars: 5,
    text: "Am rămas plăcut surprinsă. Cafeaua – wow. Îți schimbă ziua. Nu mă așteptam să fie chiar atât de bună. Localul micuț, intim și foarte plăcut 🤎",
    date: "acum 9 luni",
    food: 5,
    service: 5,
    ambiance: 5,
  },
  {
    name: "George Onofrei",
    initials: "GO",
    badge: "Local Guide",
    stars: 5,
    text: "Cafea de cea mai bună calitate, servicii excelente de la echipă și prețuri foarte mici pentru ce ți se oferă. Recomand!",
    date: "acum un an",
    food: 5,
    service: 5,
    ambiance: 5,
  },
  {
    name: "Iulia B",
    initials: "IB",
    badge: "Local Guide",
    stars: 5,
    text: "Cafeaua este delicioasă și personalul prietenos.",
    date: "acum 8 luni",
    food: 5,
    service: 5,
    ambiance: 5,
  },
  {
    name: "Catalin Chicet",
    initials: "CC",
    badge: "Local Guide",
    stars: 5,
    text: "Cafea de calitate și personal foarte amabil. Nu se așteaptă deloc – servire rapidă și eficientă.",
    date: "acum 2 luni",
    service: 5,
  },
  {
    name: "Vasilică Zaharia",
    initials: "VZ",
    badge: "Local Guide",
    stars: 5,
    text: "O cafenea drăguță cu produse de calitate și gustoase, felicitări! 😊❤️🤝 Numeroase locuri de parcare în zonă.",
    date: "acum 2 luni",
    service: 5,
    ambiance: 5,
  },
  {
    name: "Vizitator Urban Cafe",
    initials: "UC",
    stars: 5,
    text: "O cafenea bună pentru a savura un extract de calitate cu origini exotice. Bine de știut: deschisă încă de la ora 7:30! Update vara 2025 – același loc minunat de a începe o zi frumoasă!",
    date: "vara 2025",
    food: 5,
    service: 5,
    ambiance: 5,
  },
];

// ── Components ─────────────────────────────────────────────────────────────────

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#despre", label: "Despre noi" },
    { href: "#meniu", label: "Meniu" },
    { href: "#galerie", label: "Galerie" },
    { href: "#testimoniale", label: "Recenzii" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0d0d0d]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-amber-700 flex items-center justify-center">
              <Coffee size={18} className="text-white" />
            </div>
            <div className="leading-none">
              <span className="block text-white font-bold tracking-widest text-sm uppercase">Urban</span>
              <span className="block text-amber-400 font-light tracking-[0.3em] text-xs uppercase">Café</span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-amber-400 text-sm uppercase tracking-widest transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white text-sm uppercase tracking-widest rounded-full transition-colors duration-200"
            >
              Vino la cafea
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#0d0d0d]/98 backdrop-blur-md border-t border-white/10">
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-amber-400 text-sm uppercase tracking-widest transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 px-5 py-3 bg-amber-700 hover:bg-amber-600 text-white text-sm uppercase tracking-widest rounded-full text-center transition-colors"
              onClick={() => setOpen(false)}
            >
              Vino la cafea
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-coffee.jpg')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <MapPin size={14} className="text-amber-400" />
          <span className="text-white/80 text-xs uppercase tracking-widest">Strada Vlahuță, Brașov</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
          Cafeaua care<br />
          <span className="text-amber-400 italic">îți definește</span> ziua
        </h1>

        <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Cafea de specialitate 100% Arabica, atmosferă urbană și caldă,
          perfectă pentru relaxare, lucru sau socializare.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#meniu"
            className="px-8 py-4 bg-amber-700 hover:bg-amber-600 text-white font-medium uppercase tracking-widest text-sm rounded-full transition-all duration-200 hover:scale-105"
          >
            Vezi meniul
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-white/40 hover:border-amber-400 text-white hover:text-amber-400 font-medium uppercase tracking-widest text-sm rounded-full transition-all duration-200"
          >
            Vino la cafea
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { value: "100%", label: "Arabica" },
            { value: "7:30", label: "Deschis dimineața" },
            { value: "5⭐", label: "Recenzii Google" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-amber-400">{s.value}</div>
              <div className="text-white/60 text-xs uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#despre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-amber-400 transition-colors animate-bounce"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}

function AboutSection() {
  const features = [
    { icon: <Coffee size={22} />, title: "Cafea de Specialitate", desc: "Single origin 100% Arabica cu origini exotice, preparată cu pasiune." },
    { icon: <Wifi size={22} />, title: "Work-Friendly", desc: "WiFi rapid, prize disponibile – spațiul ideal pentru lucru remote." },
    { icon: <Users size={22} />, title: "Atmosferă Prietenoasă", desc: "Personal amabil, servire rapidă fără timp de așteptare." },
    { icon: <Laptop size={22} />, title: "Cozy & Urban", desc: "Design modern și intim, perfect pentru întâlniri sau momente solo." },
  ];

  return (
    <section id="despre" className="bg-[#111] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="/images/about-cafe.jpg"
                alt="Interior Urban Cafe"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 bg-amber-700 rounded-2xl p-6 shadow-2xl">
              <div className="text-white text-center">
                <div className="text-3xl font-bold">7:30</div>
                <div className="text-amber-200 text-xs uppercase tracking-widest mt-1">Deschis zilnic</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium">Despre noi</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Un loc urban<br />
              <span className="text-amber-400">cu suflet cald</span>
            </h2>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              Urban Cafe este mai mult decât o cafenea. Este un spațiu unde cafeaua bună se întâlnește cu atmosfera
              perfectă – modern, intim și primitor. Situat pe Strada Vlahuță din Brașov, ne bucurăm să fim alegerea
              ta pentru fiecare dimineață sau pauză de zi.
            </p>
            <p className="mt-4 text-gray-500 leading-relaxed">
              Folosim exclusiv boabe de cafea 100% Arabica, cu origini exotice, pentru a-ți oferi un extract care
              chiar îți schimbă ziua. Personalul nostru amabil și servirea rapidă completează experiența.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-amber-700/30 flex items-center justify-center text-amber-400 shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{f.title}</div>
                    <div className="text-gray-500 text-sm mt-0.5">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [activeTab, setActiveTab] = useState("espresso");

  const currentCategories = menuData[activeTab] || [];

  return (
    <section id="meniu" className="bg-[#0d0d0d] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium">Meniu</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-white">
            Descoperă savoarea
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto">
            De la espresso single origin la băuturi reci, hot drinks și delicatese – ceva pentru fiecare moment al zilei.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {menuTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm uppercase tracking-widest transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-amber-700 text-white shadow-lg shadow-amber-900/30"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Content */}
        {activeTab === "summer" ? (
          <div className="max-w-2xl mx-auto text-center py-20">
            <div className="text-6xl mb-6">☀️</div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Summer Menu</h3>
            <p className="text-gray-500 text-lg">
              Meniul de vară va fi disponibil în curând. Urmărește-ne pe social media pentru noutăți!
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-medium hover:opacity-90 transition-opacity">
                <InstagramIcon size={16} /> Instagram
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors">
                <FacebookIcon size={16} /> Facebook
              </a>
            </div>
          </div>
        ) : activeTab === "shop" ? (
          <div className="max-w-2xl mx-auto text-center py-20">
            <div className="text-6xl mb-6">🛍️</div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Shop Urban Cafe</h3>
            <p className="text-gray-500 text-lg">
              Produsele noastre de shop vor fi disponibile în curând. Rămâi aproape!
            </p>
            <div className="mt-8">
              <ShoppingBag size={48} className="text-amber-700/40 mx-auto" />
            </div>
          </div>
        ) : activeTab === "chec" ? (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 text-center">
              <span className="inline-block bg-amber-700/20 border border-amber-700/30 text-amber-400 text-sm px-4 py-2 rounded-full">
                12 lei / bucată
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuData.chec[0].items.map((item) => (
                <div
                  key={item.name}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-amber-700/50 hover:bg-white/8 transition-all group"
                >
                  <div className="text-white font-medium group-hover:text-amber-300 transition-colors">{item.name}</div>
                  <div className="mt-3 text-amber-400 font-semibold">{item.price}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto">
            {currentCategories.map((cat) => (
              <div key={cat.title} className="mb-10">
                <h3 className="text-lg font-serif text-amber-400 mb-6 pb-3 border-b border-white/10 uppercase tracking-widest">
                  {cat.title}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/8 hover:border-amber-700/40 hover:bg-white/8 transition-all group"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-medium group-hover:text-amber-200 transition-colors">
                            {item.name}
                          </span>
                          {item.size && (
                            <span className="text-gray-600 text-xs">{item.size}</span>
                          )}
                        </div>
                        {item.desc && (
                          <div className="text-gray-600 text-xs mt-1 italic">{item.desc}</div>
                        )}
                      </div>
                      <span className="text-amber-400 font-semibold whitespace-nowrap shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="galerie" className="bg-[#111] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium">Galerie</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-white">
            O privire în interior
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto">
            Atmosphere urbană, cafea de calitate și delicatese artizanale care îți fac ziua mai bună.
          </p>
        </div>

        {/* Main gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="col-span-2 md:col-span-2 row-span-2 rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[400px]">
            <img src="/images/hero-coffee.jpg" alt="Urban Cafe" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square">
            <img src="/images/coffee-art.jpg" alt="Latte Art" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square">
            <img src="/images/about-cafe.jpg" alt="Atmosferă Cafe" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        {/* Chec gallery */}
        <div>
          <h3 className="text-white font-serif text-xl mb-5 text-center">Checuri Artizanale</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { bg: "#f5c5b8", label: "Lămâie, zmeură,\nciocolată Ruby", emoji: "🩷" },
              { bg: "#4a2c1a", label: "Cacao, portocale,\nchips ciocolată", emoji: "🍊" },
              { bg: "#d4a96a", label: "Nucă,\nprune", emoji: "🌰" },
              { bg: "#7b4f2e", label: "Alune pădure,\nciocolată lapte", emoji: "🍫" },
              { bg: "#f0ece4", label: "Merișoare,\nciocolată albă", emoji: "🤍" },
            ].map((cake, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden aspect-square flex flex-col items-center justify-center p-4 text-center"
                style={{ backgroundColor: cake.bg }}
              >
                <span className="text-4xl mb-2">{cake.emoji}</span>
                <span className="text-xs font-medium leading-tight whitespace-pre-line"
                  style={{ color: cake.bg === "#f0ece4" ? "#333" : "#fff", textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}>
                  {cake.label}
                </span>
                <span className="mt-2 text-sm font-bold"
                  style={{ color: cake.bg === "#f0ece4" ? "#8B6914" : "#fde68a" }}>
                  12 lei
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimoniale" className="bg-[#0d0d0d] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium">Recenzii</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-white">
            Ce spun clienții noștri
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <StarRating />
            <span className="text-gray-400 text-sm">5.0 pe Google Maps</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 hover:border-amber-700/40 hover:bg-white/8 transition-all"
            >
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center text-white font-bold text-sm">
                  {r.initials}
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{r.name}</div>
                  {r.badge && (
                    <div className="text-amber-500/70 text-xs">{r.badge}</div>
                  )}
                </div>
              </div>

              <StarRating count={r.stars} />

              <p className="text-gray-400 text-sm leading-relaxed flex-1">"{r.text}"</p>

              {/* Sub-ratings */}
              {(r.food || r.service || r.ambiance) && (
                <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                  {r.food && (
                    <span className="text-xs text-gray-600">Mâncare: <span className="text-amber-500">★ {r.food}</span></span>
                  )}
                  {r.service && (
                    <span className="text-xs text-gray-600">Servire: <span className="text-amber-500">★ {r.service}</span></span>
                  )}
                  {r.ambiance && (
                    <span className="text-xs text-gray-600">Ambianță: <span className="text-amber-500">★ {r.ambiance}</span></span>
                  )}
                </div>
              )}

              <div className="text-gray-600 text-xs">{r.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-[#111] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium">Contact & Locație</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-white">
            Vino să ne vizitezi
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto">
            Te așteptăm zilnic începând cu ora 7:30 pe Strada Vlahuță din Brașov.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <div className="space-y-8">
            {/* Info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-full bg-amber-700/30 flex items-center justify-center text-amber-400 mb-4">
                  <MapPin size={20} />
                </div>
                <div className="text-white font-medium mb-1">Adresă</div>
                <div className="text-gray-400 text-sm">Strada Vlahuță</div>
                <div className="text-gray-400 text-sm">Brașov, România</div>
                <div className="mt-3 text-xs text-gray-600">Numeroase locuri de parcare în zonă</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-full bg-amber-700/30 flex items-center justify-center text-amber-400 mb-4">
                  <Clock size={20} />
                </div>
                <div className="text-white font-medium mb-1">Program</div>
                <div className="text-gray-400 text-sm">Luni – Vineri</div>
                <div className="text-amber-400 font-semibold">07:30 – 20:00</div>
                <div className="text-gray-400 text-sm mt-2">Sâmbătă – Duminică</div>
                <div className="text-amber-400 font-semibold">08:00 – 21:00</div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="text-white font-medium mb-4">Urmărește-ne</div>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <InstagramIcon size={16} />
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-blue-700 hover:bg-blue-600 text-white text-sm font-medium transition-colors"
                >
                  <FacebookIcon size={16} />
                  Facebook
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-amber-900/40 to-amber-700/20 border border-amber-700/30 rounded-2xl p-8 text-center">
              <Coffee size={32} className="text-amber-400 mx-auto mb-3" />
              <h3 className="text-white font-serif text-xl font-bold mb-2">
                Te așteptăm dimineața!
              </h3>
              <p className="text-gray-400 text-sm mb-5">
                Deschis zilnic de la 07:30 – perfect pentru a-ți începe ziua cu un espresso de excepție.
              </p>
              <a
                href="https://maps.google.com/?q=Strada+Vlahuță,+Brașov"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 hover:bg-amber-600 text-white text-sm uppercase tracking-widest rounded-full transition-colors"
              >
                <MapPin size={15} />
                Deschide în Maps
              </a>
            </div>
          </div>

          {/* Google Maps embed */}
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-[500px]">
            <iframe
              title="Urban Cafe Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2786.123456789!2d25.5837!3d45.6579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b35b8c9f6e6e6f%3A0x0!2sStrada+Vlahu%C8%9B%C4%83%2C+Bra%C8%99ov!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-700 flex items-center justify-center">
              <Coffee size={16} className="text-white" />
            </div>
            <div>
              <span className="text-white font-bold tracking-widest text-sm uppercase">Urban</span>
              <span className="text-amber-400 font-light tracking-[0.3em] text-xs uppercase ml-1">Café</span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600 text-xs">
              © 2025 Urban Cafe Brașov – Strada Vlahuță, Brașov
            </p>
            <p className="text-gray-700 text-xs mt-1">Cafea de specialitate 100% Arabica</p>
          </div>

          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-amber-700 transition-all">
              <InstagramIcon size={15} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
              <FacebookIcon size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0d0d]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
