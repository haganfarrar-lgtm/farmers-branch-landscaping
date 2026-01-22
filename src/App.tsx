import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  CheckCircle2, 
  Phone,
  ArrowRight,
  Instagram,
  Facebook,
  Mail,
  Menu,
  X,
  Star,
  Users,
  ChevronDown,
  MessageSquare,
  HardHat,
  Hammer,
  Layout
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for cleaner tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const HeaderFont = "font-['Outfit'] font-black tracking-tight";

// --- Data ---

const ALL_SERVICES = [
  { 
    id: "full-service-landscaping",
    title: "Full-Service Landscaping", 
    image: "/assets/landscape design/dallas-texas-sustainable-landscaping-services-scaled.jpg",
    desc: "Complete landscape design and maintenance, including native plant selection and softscaping.",
    longDesc: "Transform your property with Farmers Branch's premier landscaping team. We specialize in creating cohesive outdoor environments that blend native Texas flora with modern design. Our full-service approach covers everything from initial concept to professional planting and long-term care, ensuring your yard stays vibrant year-round.",
    features: ["Custom Landscape Design", "Native Plant Selection", "Softscape Installation", "Bed Preparation", "Seasonal Color"],
    process: [
      { title: "Design Phase", desc: "Collaborative planning to match your aesthetic and maintenance preferences." },
      { title: "Soil Enrichment", desc: "Amending local soil with premium compost and nutrients for plant health." },
      { title: "Precision Planting", desc: "Expert installation following professional horticultural standards." }
    ]
  },
  { 
    id: "lawn-care-maintenance",
    title: "Lawn Care & Maintenance", 
    image: "/assets/cleanup/landscape-cleanup-service.jpg",
    desc: "Professional lawn maintenance, fertilization, and weed control for a pristine Farmers Branch lawn.",
    longDesc: "Keep your lawn the envy of the neighborhood. Our maintenance programs are specifically tailored to the soil and grass types found in Farmers Branch. From precision mowing and edging to advanced fertilization and pest control, we provide the consistent care your landscape needs to thrive in the North Texas climate.",
    features: ["Precision Mowing", "Weed Control", "Fertilization Programs", "Aeration & Over-seeding", "Edge & Trim"],
    process: [
      { title: "Site Audit", desc: "Evaluating grass health, soil pH, and potential pest issues." },
      { title: "Custom Program", desc: "Developing a seasonal schedule for feeding and maintenance." },
      { title: "Execution", desc: "Professional crews delivering consistent, high-quality results." }
    ]
  },
  { 
    id: "sod-installation",
    title: "Fresh Sod Installation", 
    image: "/assets/sod installtion/Sod-Installation-2.webp",
    desc: "Instant lawn transformation with premium Bermuda, St. Augustine, or Zoysia sod.",
    longDesc: "Get a lush, green lawn overnight. We provide expert sod installation using only the highest quality turf from local Texas farms. Our process includes thorough site preparation and grading to ensure your new lawn has the best possible foundation for root growth and long-term health.",
    features: ["Premium Turf Varieties", "Precision Grading", "Soil Preparation", "Roll Installation", "Post-Care Guide"],
    process: [
      { title: "Prep & Grade", desc: "Removing old grass and leveling the surface for optimal drainage." },
      { title: "Soil Prep", desc: "Tilling in amendments to ensure immediate root take." },
      { title: "Sod Lay", desc: "Hand-laying each roll for a seamless, instant green carpet." }
    ]
  },
  { 
    id: "irrigation-drainage",
    title: "Irrigation & Drainage", 
    image: "/assets/irrigation/irrigation-installation-5.webp",
    desc: "Smart sprinkler systems and professional drainage solutions to protect your property.",
    longDesc: "Water management is critical in Farmers Branch. We design and install efficient irrigation systems that save water while keeping your plants healthy. Additionally, our expert drainage solutions—including French drains and dry creek beds—protect your home's foundation from the heavy North Texas rains.",
    features: ["Smart Sprinkler Systems", "French Drain Install", "Surface Drainage", "System Repair", "Water Conservation"],
    process: [
      { title: "Hydro-Audit", desc: "Mapping water requirements and identifying drainage issues." },
      { title: "System Build", desc: "Precision installation of pipes, valves, and smart controllers." },
      { title: "Testing", desc: "Full system calibration for 100% coverage and zero waste." }
    ]
  },
  { 
    id: "cleanup-mulching",
    title: "Cleanup & Mulching", 
    image: "/assets/mulch/mulching.jpg",
    desc: "Complete seasonal cleanups and premium mulch installation for a polished look.",
    longDesc: "Revitalize your landscape with a professional cleanup. We handle the heavy lifting of leaf removal, shrub pruning, and bed clearing. We finish every project with premium, nutrient-rich mulch that protects your plants' roots, retains moisture, and provides that clean, professional aesthetic.",
    features: ["Leaf Removal", "Shrub Pruning", "Bed Edging", "Premium Mulch", "Debris Hauling"],
    process: [
      { title: "Deep Clean", desc: "Removal of organic debris and clearing of flower beds." },
      { title: "Pruning", desc: "Expert trimming of shrubs and small trees for health and shape." },
      { title: "Finishing", desc: "Applying a fresh layer of mulch for moisture retention and beauty." }
    ]
  },
  { 
    id: "landscape-lighting",
    title: "Landscape Lighting", 
    image: "/assets/outdoor lighting/outdoor-lighting-3.webp",
    desc: "Low-voltage LED lighting systems to highlight your home's beauty and increase security.",
    longDesc: "Bring your Farmers Branch landscape to life after the sun goes down. Our custom lighting designs highlight architectural features, illuminate pathways, and create a warm, inviting ambiance. We use professional-grade LED components that are energy-efficient and built to last in any weather.",
    features: ["Accent Lighting", "Path Lighting", "Security LED", "Smart Timers", "Low-Voltage Systems"],
    process: [
      { title: "Night Demo", desc: "Visualizing light placement and effects on your property." },
      { title: "System Install", desc: "Careful burial of wires and secure fixture mounting." },
      { title: "Aiming", desc: "Precision adjustment of every light for the perfect effect." }
    ]
  }
];

const SERVICE_AREAS = [
  { name: "DFW", slug: "dfw" },
  { name: "Fort Worth", slug: "fort-worth" },
  { name: "Dallas", slug: "dallas" },
  { name: "Arlington", slug: "arlington" },
  { name: "Plano", slug: "plano" },
  { name: "Irving", slug: "irving" },
  { name: "Garland", slug: "garland" },
  { name: "Grand Prairie", slug: "grand-prairie" },
  { name: "McKinney", slug: "mckinney" },
  { name: "Frisco", slug: "frisco" },
  { name: "Carrollton", slug: "carrollton" },
  { name: "Denton", slug: "denton" },
  { name: "Richardson", slug: "richardson" },
  { name: "Lewisville", slug: "lewisville" },
  { name: "Addison", slug: "addison" },
  { name: "Allen", slug: "allen" },
  { name: "Southlake", slug: "southlake" },
  { name: "Colleyville", slug: "colleyville" },
  { name: "Grapevine", slug: "grapevine" },
  { name: "Coppell", slug: "coppell" },
  { name: "Flower Mound", slug: "flower-mound" },
  { name: "Keller", slug: "keller" },
  { name: "Haslet", slug: "haslet" },
  { name: "Roanoke", slug: "roanoke" },
  { name: "Argyle", slug: "argyle" },
  { name: "Mansfield", slug: "mansfield" },
  { name: "Burleson", slug: "burleson" },
  { name: "Crowley", slug: "crowley" },
  { name: "Aledo", slug: "aledo" },
  { name: "Weatherford", slug: "weatherford" },
  { name: "Granbury", slug: "granbury" },
  { name: "Cleburne", slug: "cleburne" },
  { name: "Joshua", slug: "joshua" },
  { name: "Kennedale", slug: "kennedale" },
  { name: "Everman", slug: "everman" },
  { name: "Saginaw", slug: "saginaw" },
  { name: "Lake Worth", slug: "lake-worth" },
  { name: "Azle", slug: "azle" },
  { name: "Springtown", slug: "springtown" },
  { name: "Justin", slug: "justin" },
  { name: "North Richland Hills", slug: "north-richland-hills" },
  { name: "Haltom City", slug: "haltom-city" },
  { name: "Richland Hills", slug: "richland-hills" },
  { name: "Bedford", slug: "bedford" },
  { name: "Euless", slug: "euless" },
  { name: "Hurst", slug: "hurst" },
  { name: "The Colony", slug: "the-colony" },
  { name: "Little Elm", slug: "little-elm" },
  { name: "Corinth", slug: "corinth" },
  { name: "Highland Village", slug: "highland-village" },
  { name: "Trophy Club", slug: "trophy-club" }
];

const FAQS = [
  {
    q: "Do you offer free landscaping estimates in Farmers Branch?",
    a: "Yes! We provide free on-site consultations and detailed project estimates for all landscaping, lawn care, and design projects across Farmers Branch and surrounding areas."
  },
  {
    q: "How often should I mow my lawn in North Texas?",
    a: "During the peak growing season (Spring/Summer), we recommend weekly mowing to maintain optimal grass health and prevent weed growth. In the off-season, this can often be reduced to every two weeks."
  },
  {
    q: "When is the best time to plant new shrubs or trees?",
    a: "The best time for planting in Farmers Branch is typically during the Fall or early Spring. This allows the root systems to establish before the intense summer heat arrives."
  },
  {
    q: "What type of grass is best for Farmers Branch?",
    a: "Bermuda and St. Augustine are the most popular choices. Bermuda is great for high-sun areas and durability, while St. Augustine handles shade better. We can help you choose based on your specific yard conditions."
  },
  {
    q: "Do you offer organic fertilization options?",
    a: "Yes, we have several eco-friendly and organic fertilization programs that are safe for pets and children while still providing excellent results for your lawn."
  },
  {
    q: "Can you help with drainage issues in my backyard?",
    a: "Absolutely. We specialize in solving North Texas drainage problems using French drains, catch basins, and proper site grading to move water away from your foundation."
  },
  {
    q: "How much does professional landscaping cost?",
    a: "Costs vary depending on the scope of the project. We offer everything from simple bed refreshes to complete landscape overhauls. Contact us for a free, no-obligation quote."
  },
  {
    q: "Do you handle seasonal flower rotations?",
    a: "Yes! We can provide seasonal color installations twice a year (Spring and Fall) to keep your flower beds looking vibrant and fresh throughout the seasons."
  },
  {
    q: "Is your company insured?",
    a: "Yes, Farmers Branch Landscaping is fully insured for both residential and commercial work, giving you peace of mind while we transform your property."
  },
  {
    q: "How do I schedule a consultation?",
    a: "Simply fill out our lead form below or call us at 682-244-4610 to speak with one of our landscape experts!"
  }
];

const TESTIMONIALS = [
  {
    name: "James W.",
    location: "Farmers Branch",
    text: "Farmers Branch Landscaping transformed our overgrown backyard into a beautiful oasis. Their weekly maintenance team is always on time and professional.",
    stars: 5
  },
  {
    name: "Linda M.",
    location: "Farmers Branch",
    text: "We had a major drainage issue that was flooding our patio. They installed a French drain system that works perfectly. Highly recommend their expertise!",
    stars: 5
  },
  {
    name: "Robert S.",
    location: "Farmers Branch",
    text: "The new sod and flower beds look amazing. It's like we have a brand new house. Great communication throughout the entire process.",
    stars: 5
  }
];

const RECENT_PROJECTS = [
  { title: "Lush Lawn Makeover", category: "Sod Installation", image: "/assets/sod installtion/Sod-Installation-2.webp" },
  { title: "Modern Garden Design", category: "Landscaping", image: "/assets/landscape design/dallas-texas-sustainable-landscaping-services-scaled.jpg" },
  { title: "Smart Irrigation Install", category: "Irrigation", image: "/assets/irrigation/irrigation-installation-5.webp" },
  { title: "French Drain Solution", category: "Drainage", image: "/assets/drainage/french-drain-installation.jpg" },
  { title: "Premium Mulch Refresh", category: "Maintenance", image: "/assets/mulch/mulching.jpg" },
  { title: "Nightscape Lighting", category: "Lighting", image: "/assets/outdoor lighting/outdoor-lighting-3.webp" }
];

// --- Scroll to Top Component ---
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
};

// --- Service Areas Page ---

const ServiceAreasPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 "
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-slate-700 font-bold uppercase tracking-widest text-sm mb-4 block">Our Metroplex Reach</span>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">Service Areas</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            We provide elite hardscaping and outdoor living construction to DFW and over 50 surrounding cities across the North Texas area.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SERVICE_AREAS.map((area) => (
            <motion.div
              key={area.slug}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                to={`/location/${area.slug}`}
                className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-slate-600 hover:-translate-y-1 transition-all flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-slate-600 transition-colors">
                  <MapPin className="w-6 h-6 text-slate-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-slate-700 transition-colors">{area.name}</h3>
                <span className="text-xs font-bold text-gray-400 uppercase mt-2 group-hover:text-slate-600 transition-colors">View Services</span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Local SEO Content Block */}
        <div className="mt-24 bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm">
          <h2 className="text-3xl font-black mb-6">Searching for a Top-Rated Hardscaping Company in DFW?</h2>
          <p className="text-gray-600 leading-relaxed font-medium mb-6">
            If you're looking for professional DFW hardscaping companies, you've come to the right place. We are a premier outdoor living company in DFW, TX, serving residential and commercial clients with high-end stone work, masonry, and custom structures.
          </p>
          <p className="text-gray-600 leading-relaxed font-medium">
            Our team specialized in durable, engineered builds that handle the unique soil and climate conditions of North Texas. Whether you need a paver patio in Plano or a retaining wall in Fort Worth, we are the experts you can trust for quality that lasts.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          <Link to="/" onClick={handleHomeClick} className="flex items-center gap-3 group">
            <div className="bg-green-700 p-2.5 rounded-full group-hover:rotate-12 transition-all shadow-lg border-2 border-white">
              <Layout className="text-white w-7 h-7" />
            </div>
            <div className="flex flex-col leading-none">
              <span className={cn("text-3xl tracking-tight text-gray-900 uppercase", HeaderFont)}>Farmers Branch</span>
              <span className="text-[10px] font-black tracking-[0.3em] text-green-700 uppercase ml-0.5">Landscaping</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-10 text-[13px] font-black uppercase tracking-widest">
            <Link to="/" onClick={handleHomeClick} className="text-gray-500 hover:text-slate-600 transition-colors">Home</Link>
            <a href="/#services" className="text-gray-500 hover:text-slate-600 transition-colors">Services</a>
            <Link to="/service-areas" onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-slate-600 transition-colors">Areas</Link>
            <a href="/#gallery" className="text-gray-500 hover:text-slate-600 transition-colors">Portfolio</a>
            <a href="/#about" className="text-gray-500 hover:text-slate-600 transition-colors">About</a>
            <div className="flex items-center gap-6 pl-6 border-l border-gray-100">
              <a href="tel:682-244-4610" className="text-gray-900 font-black flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-600" /> 682-244-4610
              </a>
              <a href="/#contact" className="px-8 py-3 bg-slate-600 text-white rounded-lg hover:bg-gray-900 transition-all shadow-xl shadow-slate-100">
                Get Quote
              </a>
            </div>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 p-2">
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="p-6 space-y-6 font-black uppercase tracking-widest text-sm">
              <Link to="/" onClick={handleHomeClick} className="block text-gray-900">Home</Link>
              <a href="/#services" onClick={() => setIsOpen(false)} className="block text-gray-900">Services</a>
              <Link to="/service-areas" onClick={() => setIsOpen(false)} className="block text-gray-900">Service Areas</Link>
              <a href="/#gallery" onClick={() => setIsOpen(false)} className="block text-gray-900">Portfolio</a>
              <a href="/#about" onClick={() => setIsOpen(false)} className="block text-gray-900">About Us</a>
              <a href="tel:682-244-4610" className="block text-slate-600 text-lg">682-244-4610</a>
              <a href="/#contact" onClick={() => setIsOpen(false)} className="block w-full py-4 bg-slate-600 text-white rounded-xl text-center">
                Get A Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-48 pb-24 px-4 overflow-visible">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 lg:max-w-xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-black tracking-[0.2em] text-green-800 uppercase bg-green-50 rounded-md">
            <Star className="w-3 h-3 fill-green-700" /> Elite Farmers Branch Landscaping
          </div>
          <h1 className={cn("text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] xl:text-8xl mb-10 leading-[1.1] text-gray-900 uppercase tracking-tighter", HeaderFont)}>
            Natural <br />
            <span className="text-green-700 italic">Perfection</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-xl mb-12 font-medium leading-relaxed">
            Farmers Branch's destination for professional landscaping and lawn care. From custom garden design to weekly maintenance, we cultivate the beauty of your outdoor living space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="px-12 py-6 bg-gray-900 text-white rounded-xl font-black uppercase tracking-widest hover:bg-slate-600 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 shadow-2xl">
              Get Quote <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#gallery" className="px-12 py-6 bg-white border-2 border-gray-200 text-gray-900 rounded-xl font-black uppercase tracking-widest hover: transition-all shadow-sm">
              Our Projects
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-10 items-center opacity-50 font-black uppercase tracking-tighter text-sm">
            <div className="flex items-center gap-2"><Users className="w-5 h-5 text-slate-600"/> 500+ Built</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-slate-600"/> Licensed</div>
            <div className="flex items-center gap-2"><Star className="w-5 h-5 text-slate-600"/> 5.0 Rating</div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-0"
        >
          <div className="absolute inset-0 bg-slate-600 translate-x-4 translate-y-4 rounded-[2.5rem]"></div>
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[650px]">
            <img 
              src="/assets/hardscaping/hardscaping-services-in-colleyville-tx-scaled.jpg" 
              alt="DFW Professional Hardscaping" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const AboutUs = () => (
  <section id="about" className="py-32 bg-white overflow-visible">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <div className="grid grid-cols-2 gap-4">
            <img src="/assets/hardscaping/hardscaping-mobile-img.webp" className="rounded-3xl shadow-xl h-80 w-full object-cover mt-12" alt="Hardscaping 1" />
            <img src="/assets/brick work/Brick-Stone-Wall-2.jpg" className="rounded-3xl shadow-xl h-80 w-full object-cover" alt="Hardscaping 2" />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <span className="text-green-700 font-black uppercase tracking-[0.3em] text-sm mb-6 block">Local Experts</span>
          <h2 className={cn("text-6xl md:text-7xl text-gray-900 mb-8 leading-tight uppercase tracking-tighter", HeaderFont)}>Premier <br/><span className="text-green-700">Landscaping</span></h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed font-medium">
            Farmers Branch Landscaping specializes in the health and beauty of your outdoor environment. We don't just mow lawns; we engineer sustainable, vibrant landscapes that thrive in our local Farmers Branch soil.
          </p>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed font-medium">
            Every project we take on is handled with professional care. From fresh sod installation to complex irrigation repairs, we are Farmers Branch's choice for reliable, high-quality landscaping.
          </p>
          <div className="flex gap-12">
            <div>
              <div className="text-5xl font-black text-gray-900 mb-2 italic">10+</div>
              <div className="text-xs font-black text-slate-600 uppercase tracking-widest">Years Expertise</div>
            </div>
            <div>
              <div className="text-5xl font-black text-gray-900 mb-2 italic">100%</div>
              <div className="text-xs font-black text-slate-600 uppercase tracking-widest">Built To Spec</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const RecentWork = () => (
  <section id="gallery" className="py-32 bg-gray-900 text-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div>
          <span className="text-slate-500 font-black uppercase tracking-[0.3em] text-sm mb-6 block">Our Portfolio</span>
          <h2 className={cn("text-6xl md:text-8xl uppercase tracking-tighter", HeaderFont)}>Recent Projects</h2>
        </div>
        <button className="px-10 py-5 border-2 border-white/20 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-all">
          View Full Gallery
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {RECENT_PROJECTS.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative h-[500px] overflow-hidden rounded-2xl transition-all duration-500"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent p-10 flex flex-col justify-end">
              <span className="text-slate-500 font-black text-xs uppercase tracking-widest mb-3">{project.category}</span>
              <h4 className="text-3xl font-black uppercase tracking-tighter leading-none">{project.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-32 bg-white">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-20 uppercase tracking-tighter">Client Reviews</h2>
      <div className="grid md:grid-cols-3 gap-12 text-left">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="border-l-4 border-slate-600 pl-10 py-4"
          >
            <div className="flex gap-1 mb-6">
              {[...Array(t.stars)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-slate-600 text-slate-600" />
              ))}
            </div>
            <p className="text-xl text-gray-600 font-medium leading-relaxed mb-8 italic">"{t.text}"</p>
            <div>
              <h4 className="font-black text-gray-900 text-lg uppercase tracking-widest">{t.name}</h4>
              <span className="text-slate-600 font-black text-xs uppercase">{t.location}, TX</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 ">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid lg:grid-cols-5">
          <div className="lg:col-span-2 bg-gray-900 p-12 lg:p-20 text-white">
            <h2 className="text-5xl font-black mb-10 leading-none uppercase tracking-tighter">Start Your <br/><span className="text-green-700">Landscape</span></h2>
            <p className="text-gray-400 text-lg font-medium mb-12 leading-relaxed">
              Contact our team to schedule your on-site consultation in Farmers Branch.
            </p>
            <div className="space-y-10">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                  <Phone className="w-7 h-7 text-green-700" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Call Us</div>
                  <a href="tel:682-244-4610" className="text-2xl font-black hover:text-green-700 transition-colors tracking-tighter">682-244-4610</a>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                  <MapPin className="w-7 h-7 text-green-700" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Service Area</div>
                  <div className="text-2xl font-black tracking-tighter">Farmers Branch, TX</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 p-0 h-[800px] lg:h-auto border-l border-gray-100">
            {/* GHL Form Integration */}
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/lid6V9CQCh38fTyxiQ1M"
              style={{ width: '100%', height: '100%', border: 'none' }}
              id="inline-lid6V9CQCh38fTyxiQ1M" 
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivated"
              data-deactivation-value=""
              data-form-name="Farmers Branch Landscaping Lead Form"
              data-height="800"
              data-layout-iframe-id="inline-lid6V9CQCh38fTyxiQ1M"
              data-form-id="lid6V9CQCh38fTyxiQ1M"
              title="Farmers Branch Landscaping Lead Form"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { icon: MessageSquare, title: "Consultation", desc: "On-site meeting to discuss your landscape vision and site needs." },
    { icon: Layout, title: "Design Plan", desc: "Technical layout and plant selection tailored to your property." },
    { icon: HardHat, title: "Transformation", desc: "Professional installation by our experienced landscape crews." },
    { icon: CheckCircle2, title: "Final Walk", desc: "Ensuring every plant and detail meets our quality standards." }
  ];

  return (
    <section className="py-32  overflow-hidden border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-20 uppercase tracking-tighter italic">Our Project Workflow</h2>
        <div className="grid md:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div className="w-24 h-24 bg-gray-900 text-green-700 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:bg-green-700 group-hover:text-white transition-all duration-500 rotate-3 group-hover:rotate-0">
                <step.icon size={40} />
              </div>
              <h3 className="text-xl font-black mb-4 uppercase tracking-widest italic">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-bold">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">DFW Hardscaping FAQ</h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className=" rounded-2xl overflow-hidden border border-gray-100">
              <button 
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full px-8 py-8 flex items-center justify-between text-left hover: transition-colors"
              >
                <span className="font-black text-lg text-gray-900 uppercase tracking-widest">{faq.q}</span>
                <ChevronDown className={cn("w-6 h-6 text-slate-600 transition-transform", activeIndex === i && "rotate-180")} />
              </button>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 text-gray-600 font-bold leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-32 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-xl mb-24">
          <span className="text-green-700 font-black uppercase tracking-[0.3em] text-sm mb-6 block">Capabilities</span>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">Landscape <br/>Expertise</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ALL_SERVICES.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="h-72 overflow-hidden relative">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="p-10">
                <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter italic">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 font-bold">{s.desc}</p>
                <Link 
                  to={`/location/dfw/${s.id}`}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-gray-900 text-white font-black uppercase text-[10px] tracking-widest rounded-lg hover:bg-slate-600 transition-colors"
                >
                  View Detail <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceAreas = () => {
  return (
    <section id="areas" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-slate-600 font-black uppercase tracking-[0.3em] text-sm mb-6 block">Locations</span>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">DFW & Beyond</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {SERVICE_AREAS.slice(0, 20).map((area) => (
            <motion.div
              key={area.slug}
              whileHover={{ y: -5 }}
            >
              <Link 
                to={`/location/${area.slug}`}
                className="p-6  rounded-xl font-black text-gray-900 uppercase tracking-tighter text-sm hover:bg-slate-600 hover:text-white transition-all text-center block shadow-sm border border-gray-100"
              >
                {area.name}
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/service-areas" className="font-black uppercase tracking-widest text-xs text-slate-600 border-b-2 border-slate-600 pb-1 hover:text-gray-900 hover:border-gray-900 transition-colors">
            See All 50+ Cities
          </Link>
        </div>
      </div>
    </section>
  );
};

// --- Dynamic Location Page ---

const LocationPage = () => {
  const { city } = useParams();
  const location = SERVICE_AREAS.find(a => a.slug === city);
  const cityName = location?.name || city?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-40"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-4xl mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-black tracking-[0.2em] text-slate-700 uppercase bg-slate-100 rounded-md">
              Serving {cityName}, TX
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] uppercase tracking-tighter">
              Landscape Experts <br/><span className="text-green-700">{cityName}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-medium">
              Professional residential landscaping, lawn maintenance, and outdoor living design services in {cityName}.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-12">
              {["Full-Service Care", "Native Planting", "Irrigation Repair", "Local Experts"].map(t => (
                <div key={t} className="flex items-center gap-4 font-black text-gray-900 uppercase text-xs tracking-widest italic border-l-2 border-green-700 pl-4">
                  {t}
                </div>
              ))}
            </div>
            <a href="#contact" className="inline-block px-12 py-6 bg-gray-900 text-white rounded-xl font-black uppercase tracking-widest hover:bg-green-700 transition-all shadow-2xl">
              Request {cityName} Consultation
            </a>
          </motion.div>
        </div>

        <div className="mb-32">
          <h2 className="text-5xl font-black mb-16 text-center uppercase tracking-tighter italic">Landscape Solutions for {cityName}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ALL_SERVICES.map((s, i) => (
              <Link to={`/location/${city}/${s.id}`} key={i}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all group h-full flex flex-col"
                >
                  <div className="h-72 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  </div>
                  <div className="p-10 flex-grow">
                    <h3 className="text-2xl font-black mb-4 uppercase tracking-widest italic">{s.title}</h3>
                    <p className="text-gray-500 text-sm font-bold mb-8 leading-relaxed">{s.desc}</p>
                    <div className="text-slate-600 font-black text-xs uppercase tracking-widest flex items-center gap-3 group-hover:gap-5 transition-all">
                      View Service Specs <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <ContactSection />
    </motion.div>
  );
};

// --- SEO Content Generator Component ---

const ServiceSEOContent = ({ serviceId, cityName }: { serviceId: string, cityName: string }) => {
  const content: Record<string, React.ReactNode> = {
    "full-service-landscaping": (
      <div className="prose prose-lg max-w-none text-gray-600 font-bold leading-relaxed space-y-8 text-justify">
        <h2 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tighter italic text-left">Professional Landscaping in {cityName}, TX Near Me</h2>
        <p>
          Elevating your property with professional **landscape design in {cityName}, TX** is a journey that blends horticultural expertise with artistic vision. At Farmers Branch Landscaping, we recognize that {cityName} residents expect nothing less than excellence. Our specialized services are crafted to meet the unique challenges of the North Texas environment while reflecting the sophisticated aesthetic of our local communities.
        </p>
        <h3 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-widest italic text-left">Why Professional Design Matters in {cityName}</h3>
        <p>
          Searching for a **landscaping company near me** often yields many results, but true landscape architecture requires a deep understanding of site orientation, soil composition, and plant biology. In {cityName}, our designs focus on creating functional "outdoor rooms" that extend your living space. We prioritize high-quality, "Texas Tough" plants that can withstand the intense summer heat and unpredictable winters of the DFW area.
        </p>
      </div>
    ),
    "lawn-care-maintenance": (
      <div className="prose prose-lg max-w-none text-gray-600 font-bold leading-relaxed space-y-8 text-justify">
        <h2 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tighter italic text-left">Expert Lawn Care & Maintenance in {cityName}, TX</h2>
        <p>
          A pristine lawn is the foundation of a world-class outdoor environment. For **lawn maintenance in {cityName}, TX**, discerning homeowners trust Farmers Branch Landscaping to deliver consistent, professional care. From precision mowing and edging to advanced fertilization and weed control, we specialize in high-end maintenance that keeps your property looking its best year-round.
        </p>
        <h3 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-widest italic text-left">Tailored Programs for North Texas Turf</h3>
        <p>
          One of the primary challenges for any **landscaper in {cityName}** is the variable climate and soil conditions. Without a professional maintenance schedule, lawns can quickly become stressed or overrun by weeds. At Farmers Branch Landscaping, we provide custom programs designed to feed your grass exactly what it needs at the right time, ensuring a lush, healthy lawn that resists pests and disease.
        </p>
      </div>
    ),
    "sod-installation": (
      <div className="prose prose-lg max-w-none text-gray-600 font-bold leading-relaxed space-y-8 text-justify">
        <h2 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tighter italic text-left">Premium Sod Installation in {cityName}, TX</h2>
        <p>
          Instant curb appeal starts with professional **sod installation in {cityName}, TX**. We provide high-quality turf varieties including Bermuda, St. Augustine, and Zoysia, sourced directly from local Texas sod farms. Our team handles everything from site clearing and grading to precision laying and initial watering, ensuring your new lawn has the perfect start.
        </p>
      </div>
    ),
    "irrigation-drainage": (
      <div className="prose prose-lg max-w-none text-gray-600 font-bold leading-relaxed space-y-8 text-justify">
        <h2 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tighter italic text-left">Irrigation Repair & Drainage Solutions in {cityName}, TX</h2>
        <p>
          Protect your investment with professional **sprinkler repair and drainage in {cityName}, TX**. Our smart irrigation systems ensure your landscape receives the precise amount of water it needs, while our custom drainage solutions—including French drains and catch basins—keep water away from your foundation. As a leading **landscaping company in {cityName}**, we specialize in solving complex water management issues for North Texas properties.
        </p>
      </div>
    ),
    "cleanup-mulching": (
      <div className="prose prose-lg max-w-none text-gray-600 font-bold leading-relaxed space-y-8 text-justify">
        <h2 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tighter italic text-left">Seasonal Cleanup & Mulch Installation in {cityName}, TX</h2>
        <p>
          Keep your property polished with expert **landscape cleanup in {cityName}, TX**. We provide thorough leaf removal, shrub pruning, and flower bed clearing, finished with premium, nutrient-rich mulch. This not only enhances your home's appearance but also protects your plants' roots and improves soil health throughout the year.
        </p>
      </div>
    ),
    "landscape-lighting": (
      <div className="prose prose-lg max-w-none text-gray-600 font-bold leading-relaxed space-y-8 text-justify">
        <h2 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tighter italic text-left">Custom Landscape Lighting in {cityName}, TX</h2>
        <p>
          Illuminate the beauty of your property with professional **outdoor lighting in {cityName}, TX**. We design and install low-voltage LED systems that highlight architectural features, improve security, and create a warm ambiance. Our high-grade components are built to withstand the {cityName} climate while providing energy-efficient beauty every night.
        </p>
      </div>
    )
  };

  return content[serviceId] || <div className="p-12 text-center  rounded-3xl font-bold text-gray-400 uppercase tracking-widest">Service details coming soon for {cityName}...</div>;
};

// --- Dynamic Service Location Page ---

const ServiceLocationPage = () => {
  const { city, serviceId } = useParams();
  const service = ALL_SERVICES.find(s => s.id === serviceId);
  const location = SERVICE_AREAS.find(a => a.slug === city);
  const cityName = location?.name || city?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'DFW';

  if (!service || !serviceId) return <div>Service not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-40 pb-32"
    >
      <div className="max-w-7xl mx-auto px-4">
        <Link to={`/location/${city}`} className="inline-flex items-center gap-3 text-slate-600 font-black uppercase text-xs tracking-widest mb-12 hover:gap-5 transition-all">
          <ArrowRight className="w-5 h-5 rotate-180" /> Back to {cityName}
        </Link>
        
        <div className="grid lg:grid-cols-3 gap-24 items-start mb-32">
          <div className="lg:col-span-2">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl md:text-8xl font-black mb-12 leading-[0.9] uppercase tracking-tighter"
            >
              {service.title} <br/>
              <span className="text-slate-600">in {cityName}, TX</span>
            </motion.h1>
            
            <div className="mt-16">
              <ServiceSEOContent serviceId={serviceId} cityName={cityName} />
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-16">
              {service.features.map(f => (
                <div key={f} className="flex items-center gap-4 text-xs font-black text-gray-900 uppercase tracking-widest  p-6 rounded-2xl border border-gray-100 italic">
                  <CheckCircle2 className="text-slate-600 w-5 h-5" /> {f}
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-10 lg:sticky lg:top-40">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl   transition-all duration-700">
              <img src={service.image} className="w-full h-full object-cover" alt={`${service.title} in ${cityName}`} />
            </div>

            <div className="bg-gray-900 p-12 rounded-[3rem] shadow-2xl text-white">
              <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter italic">Site Consultation</h3>
              <p className="text-gray-400 font-bold mb-10 leading-relaxed">Schedule your {cityName} build specs today.</p>
              <a href="#contact" className="w-full py-6 bg-slate-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white hover:text-gray-900 transition-all flex items-center justify-center gap-4 shadow-xl">
                Get My Estimate <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
      <ContactSection />
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-gray-900 selection:bg-slate-100 selection:text-slate-900 font-sans tracking-tight">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Hero />
                <Process />
                <AboutUs />
                <Services />
                <FAQSection />
                <RecentWork />
                
                <section className="py-32 bg-gray-900 text-white border-y border-white/5">
                  <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
                    <div>
                      <div className="text-6xl font-black text-green-700 mb-4 italic leading-none">500+</div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Local Projects</div>
                    </div>
                    <div>
                      <div className="text-6xl font-black text-green-700 mb-4 italic leading-none">10+</div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Years Serving FB</div>
                    </div>
                    <div>
                      <div className="text-6xl font-black text-green-700 mb-4 italic leading-none">100%</div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Service Guaranteed</div>
                    </div>
                    <div>
                      <div className="text-6xl font-black text-green-700 mb-4 italic leading-none">FB</div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Landscaping Experts</div>
                    </div>
                  </div>
                </section>

                <Testimonials />
                <ServiceAreas />
                
                <ContactSection />
              </motion.div>
            } />
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            <Route path="/location/:city" element={<LocationPage />} />
            <Route path="/location/:city/:serviceId" element={<ServiceLocationPage />} />
          </Routes>
        </AnimatePresence>
        
        <footer className="bg-gray-900 text-white py-32 px-4 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-20">
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-4 mb-10 group">
                <div className="bg-green-700 p-2.5 rounded-full border-2 border-white/20">
                  <Layout className="text-white w-8 h-8" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-3xl font-black tracking-tighter text-white uppercase">Farmers Branch</span>
                  <span className="text-[11px] font-black tracking-[0.3em] text-green-700 uppercase ml-0.5">Landscaping</span>
                </div>
              </Link>
              <p className="text-gray-400 max-w-sm mb-12 font-bold text-lg leading-relaxed">
                Elite landscaping and lawn care for Farmers Branch since 2014.
              </p>
              <div className="flex gap-8">
                {[Instagram, Facebook, Mail].map((Icon, i) => (
                  <div key={i} className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-green-700 transition-all cursor-pointer border border-white/10 group">
                    <Icon className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors"/>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-black text-sm uppercase tracking-[0.3em] text-green-700 mb-10">Directory</h4>
              <ul className="space-y-6 text-gray-400 font-black uppercase tracking-widest text-[11px]">
                <li><Link to="/" className="hover:text-white transition-colors">Home Base</Link></li>
                <li><a href="/#services" className="hover:text-white transition-colors">Capabilities</a></li>
                <li><Link to="/service-areas" className="hover:text-white transition-colors">Service Areas</Link></li>
                <li><a href="/#gallery" className="hover:text-white transition-colors">The Work</a></li>
                <li><a href="/#contact" className="hover:text-white transition-colors">Get Estimate</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-sm uppercase tracking-[0.3em] text-green-700 mb-10">Dispatch</h4>
              <ul className="space-y-8 text-gray-400 font-black uppercase text-xs tracking-widest">
                <li className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    <Phone size={20} className="text-green-700" />
                  </div>
                  <a href="tel:682-244-4610" className="hover:text-white transition-colors italic">682-244-4610</a>
                </li>
                <li className="flex items-center gap-5 text-[11px]">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    <MapPin size={20} className="text-green-700" />
                  </div>
                  Farmers Branch, TX
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/5 text-center text-gray-600 text-[10px] font-black uppercase tracking-[0.5em]">
            <p>&copy; {new Date().getFullYear()} Farmers Branch Landscaping. Natural Perfection.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
