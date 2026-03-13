import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate
} from 'react-router-dom';
import ShortCoursesPage from './pages/ShortCourses';
import CourseDetailPage from './pages/CourseDetail';
import {
  Target,
  Droplets,
  Activity,
  GraduationCap,
  ArrowRight,
  PlayCircle,
  Mail,
  Phone,
  MapPin,
  Globe,
  Github,
  Users,
  Leaf,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Menu,
  X,
  Instagram,
  Facebook,
  Lightbulb,
  Share2,
  Ticket,
  Contact,
  BookOpen,
  Brain,
  CloudRain,
  ShoppingCart,
  Beef,
  Handshake,
  Construction,
  ClipboardList,
  ShieldCheck,
  Sprout,
  Award,
  TrendingUp,
  Search,
  Zap,
  Image as ImageIcon,
  Heart,
  Shield,
  Video,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react'; // Changed from 'framer-motion' to 'motion/react'

const YoutubeLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LOGO_URL = "/images/Ranks_logo.png";
const HERO_IMAGE = "/images/Hero_Section_photo.jpeg";
const SUSTAINABLE_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuB0RefzSoUfX-YWNndZpzi2azH-4ONQxY21MLHetr-tvn3Iy2ZAjbsB3gKmMXX6Cyd2Sc3NgZb3Rypm_HmPxE0pp4V3ZDDRT--YEgwlaMXVxnTAtOl4AX_ul-Qz9SEUudJkMqrSCQarvLtpwOtkLaBF25PlhSkdoXju_TYZ0J7og7aaRqtNwOQT6wFuakFC5uy2DUJil4-ht2kUGqkIDSTWhDs-G6sMvreDqAxZCenntkLMPwchZN48am1ayfZNShu9aRhYNWjWOMc";
const FOOTER_LOGO = LOGO_URL;

const SOLUTIONS = [
  {
    id: "precision-agriculture",
    title: "Precision Agriculture Solutions",
    icon: <Target className="w-10 h-10" />,
    image: "/images/Precision_Agriculture_Solutions.jpg",
    description: "Delivering tools that help farmers make accurate, data driven decisions.",
    includes: [
      "Soil sensors & nutrient monitoring",
      "Smart irrigation controllers",
      "Drone based crop health analysis",
      "GPS guided planting & spraying",
      "Weather based advisory systems"
    ],
    value: "Higher yields, reduced waste, and optimized resource use."
  },
  {
    id: "smart-irrigation",
    title: "Smart Irrigation & Water Management",
    icon: <Droplets className="w-10 h-10" />,
    image: "/images/smart_irrigation_and_water_management.jpg",
    description: "Helping farmers use water efficiently and sustainably.",
    includes: [
      "Automated drip irrigation systems",
      "IoT enabled water flow monitoring",
      "Water usage analytics dashboards",
      "Rainwater harvesting optimization"
    ],
    value: "Lower water costs, improved crop resilience, and climate smart farming."
  },
  {
    id: "ai-intelligence",
    title: "AI & Data Driven Farm Intelligence",
    icon: <Brain className="w-10 h-10" />,
    image: "/images/AI_and_Data_Driven_Farm_Intelligence.jpg",
    description: "Transforming raw data into actionable insights.",
    includes: [
      "AI powered yield prediction",
      "Pest & disease early warning systems",
      "Farm performance analytics",
      "Resource optimization algorithms"
    ],
    value: "Better planning, reduced losses, and improved profitability."
  },
  {
    id: "climate-smart",
    title: "Climate Smart Agriculture Solutions",
    icon: <CloudRain className="w-10 h-10" />,
    image: "/images/Climate_Smart_Agriculture_Solutions.jpg",
    description: "Supporting farmers to adapt to climate change.",
    includes: [
      "Climate resilient crop advisory",
      "Carbon efficient farming practices",
      "Drought resistant farming solutions",
      "Climate risk assessment tools"
    ],
    value: "Stronger resilience, sustainable production, and long term food security."
  },
  {
    id: "training-consultancy",
    title: "Training, Capacity Building & Consultancy",
    icon: <GraduationCap className="w-10 h-10" />,
    image: "/images/Training_Capacity_Bulding_and_Consutancy.jpg",
    description: "Bridging the gap between traditional and modern agriculture.",
    includes: [
      "Farmer training programs",
      "Agri tech adoption workshops",
      "Digital literacy for rural communities",
      "Agribusiness consultancy services"
    ],
    value: "Empowered farmers, improved adoption rates, and stronger communities."
  },
  {
    id: "market-access",
    title: "Market Access & Digital Supply Chain Solutions",
    icon: <ShoppingCart className="w-10 h-10" />,
    image: "/images/Market_Access_and_Digital_Supply_chain.jpg",
    description: "Connecting farmers to buyers and improving market efficiency.",
    includes: [
      "Digital marketplace platforms",
      "Produce aggregation & collective marketing",
      "Supply chain traceability tools",
      "Logistics coordination systems"
    ],
    value: "Better prices, reduced exploitation, and expanded market reach."
  },
  {
    id: "livestock-management",
    title: "Livestock & Farm Management Systems",
    icon: <Beef className="w-10 h-10" />,
    image: "/images/Livestock_Farm_Management_Systems.jpg",
    description: "Tech enabled solutions for livestock health and productivity.",
    includes: [
      "Livestock tracking & monitoring",
      "Smart feeding systems",
      "Disease detection tools",
      "Farm management software"
    ],
    value: "Healthier animals, reduced losses, and improved farm efficiency."
  },
  {
    id: "gardening-landscaping",
    title: "Gardening and Landscaping",
    icon: <Sprout className="w-10 h-10" />,
    image: "/images/Gardening_and_Landscaping.jpeg",
    description: "Creating beautiful, sustainable, and productive green spaces.",
    includes: [
      "Landscape design & planning",
      "Sustainable garden installation",
      "Edible landscaping solutions",
      "Garden maintenance & care",
      "Indoor plant installations"
    ],
    value: "Enhanced aesthetics, increased biodiversity, and therapeutic green spaces."
  },
  {
    id: "innovation-rd",
    title: "Innovation & R&D Solutions",
    icon: <Lightbulb className="w-10 h-10" />,
    image: "/images/Innovation_and_R_and_D_Solutions.webp",
    description: "Continuously developing new technologies for agriculture.",
    includes: [
      "Prototype development",
      "Field testing & pilot programs",
      "Research partnerships",
      "Custom agritech solutions"
    ],
    value: "Cutting edge tools that solve real agricultural challenges."
  },
  {
    id: "partnerships-investment",
    title: "Partnerships & Investment Solutions",
    icon: <Handshake className="w-10 h-10" />,
    image: "/images/Partnership_and_Investment_Solutions.jpg",
    description: "Collaborating with organizations to scale impact.",
    includes: [
      "Joint ventures",
      "Public–private partnerships",
      "NGO & donor funded projects",
      "Investment in agritech startups"
    ],
    value: "Scaling innovation through strategic collaboration."
  },
  {
    id: "infrastructure-design",
    title: "Agricultural Infrastructure Design & Engineering",
    icon: <Construction className="w-10 h-10" />,
    image: "/images/Agricultural_Infrastructure_Design_and_Engineering.jpeg",
    description: "Designing modern, efficient, and climate resilient agricultural infrastructure that supports productivity and sustainability.",
    includes: [
      "Farm layout planning & land use optimization",
      "Greenhouse design & construction",
      "Irrigation infrastructure (dams, boreholes, drip systems)",
      "Post harvest handling facilities (drying yards, cold rooms)",
      "Renewable energy powered farm systems (solar pumps)"
    ],
    value: "Reduced post harvest losses, efficient land use, and long term sustainability."
  },
  {
    id: "project-management",
    title: "Agricultural Project Management & Implementation",
    icon: <ClipboardList className="w-10 h-10" />,
    image: "/images/Agricultural_Project_Management_and_Implementation.jpg",
    description: "End to end management of agricultural and agritech projects to ensure timely, cost effective, and high quality delivery.",
    includes: [
      "Feasibility studies & project scoping",
      "Budgeting, cost control & resource planning",
      "Procurement & contractor supervision",
      "Monitoring & evaluation (M&E)",
      "Stakeholder coordination"
    ],
    value: "Smooth project execution, reduced delays, and scalable agricultural projects."
  }
];

// --- Constants ---

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'What We Do', path: '/solutions' },
  { name: 'Initiative', path: '/initiative' },
  { name: 'Short Courses', path: '/courses' },
];

// --- Components ---

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isInitiativeOpen, setIsInitiativeOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);


  return (
    <header className="sticky top-0 z-50 glass shadow-sm no-print">
      {/* Top Bar */}
      <div className="bg-white/50 border-b border-slate-100 py-2 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end gap-5">
          <a href="https://www.instagram.com/ranksagritech?igsh=MXJ3cjdiajVzZ2V4Zw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="#" className="text-slate-400 hover:text-primary transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="https://wa.me/447920084961" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
            <WhatsAppIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center">
              <img
                src={LOGO_URL}
                alt="Ranks AgriTech Limited - Innovative Agri-Tech Solutions Logo"
                className="h-16 w-auto"
                referrerPolicy="no-referrer"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map((link) => (
              <div key={link.name} className="relative group">
                {link.name === 'What We Do' ? (
                  <div
                    onMouseEnter={() => setIsSolutionsOpen(true)}
                    onMouseLeave={() => setIsSolutionsOpen(false)}
                    className="py-4"
                  >
                    <Link
                      to={link.path}
                      className={`text-sm font-medium transition-colors flex items-center gap-1 ${location.pathname === link.path ? 'text-primary' : 'text-slate-600 hover:text-primary'
                        }`}
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
                    </Link>

                    <AnimatePresence>
                      {isSolutionsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-[calc(100%-10px)] left-0 w-72 bg-white rounded-lg shadow-2xl border border-slate-100 py-4 z-[60]"
                        >
                          {/* Triangle Pointer */}
                          <div className="absolute -top-1.5 left-6 w-3 h-3 bg-white border-t border-l border-slate-100 rotate-45" />

                          <div className="flex flex-col">
                            {SOLUTIONS.map((solution) => (
                              <Link
                                key={solution.id}
                                to={`/solutions#${solution.id}`}
                                className="px-6 py-3 hover:bg-slate-50 transition-colors group/item"
                                onClick={() => setIsSolutionsOpen(false)}
                              >
                                <p className="text-[15px] font-medium text-slate-700 group-hover:text-primary transition-colors">
                                  {solution.title}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : link.name === 'Initiative' ? (
                  <div
                    onMouseEnter={() => setIsInitiativeOpen(true)}
                    onMouseLeave={() => setIsInitiativeOpen(false)}
                    className="py-4"
                  >
                    <Link
                      to={link.path}
                      className={`text-sm font-medium transition-colors flex items-center gap-1 ${location.pathname.startsWith('/initiative') ? 'text-primary' : 'text-slate-600 hover:text-primary'
                        }`}
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${isInitiativeOpen ? 'rotate-180' : ''}`} />
                    </Link>

                    <AnimatePresence>
                      {isInitiativeOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-[calc(100%-10px)] left-0 w-64 bg-white rounded-lg shadow-2xl border border-slate-100 py-4 z-[60]"
                        >
                          <div className="absolute -top-1.5 left-6 w-3 h-3 bg-white border-t border-l border-slate-100 rotate-45" />
                          <div className="flex flex-col">
                            <Link
                              to="/initiative#invest"
                              className="px-6 py-3 hover:bg-slate-50 transition-colors"
                              onClick={() => setIsInitiativeOpen(false)}
                            >
                              <p className="text-[15px] font-medium text-slate-700 hover:text-primary transition-colors">Ranks Invest</p>
                            </Link>
                            <Link
                              to="/initiative#support"
                              className="px-6 py-3 hover:bg-slate-50 transition-colors"
                              onClick={() => setIsInitiativeOpen(false)}
                            >
                              <p className="text-[15px] font-medium text-slate-700 hover:text-primary transition-colors">Support a Farmer</p>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`text-sm font-medium transition-colors ${location.pathname === link.path ? 'text-primary' : 'text-slate-600 hover:text-primary'
                      }`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link to="/contact" className="hidden sm:block text-sm font-bold text-secondary hover:text-primary px-4 py-2 transition-colors">
              Contact
            </Link>
            <button className="px-6 xl:px-8 py-3 xl:py-4 bg-primary border-2 border-primary/20 text-secondary font-black uppercase tracking-tighter text-sm xl:text-base hover:bg-primary/90 transition-all shadow-sm">
              Get Started
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-secondary"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <div key={link.name}>
                  {link.name === 'What We Do' ? (
                    <div className="space-y-1">
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg"
                      >
                        {link.name}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                      <div className="pl-4 space-y-1 border-l-2 border-slate-100 ml-3">
                        {SOLUTIONS.slice(0, 5).map((solution) => (
                          <Link
                            key={solution.id}
                            to={`/solutions#${solution.id}`}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-3 text-sm font-medium text-slate-500 hover:text-primary"
                          >
                            {solution.title}
                          </Link>
                        ))}
                        <Link
                          to="/solutions"
                          onClick={() => setIsOpen(false)}
                          className="block px-3 py-3 text-sm font-bold text-primary"
                        >
                          View All Solutions
                        </Link>
                      </div>
                    </div>
                  ) : link.name === 'Initiative' ? (
                    <div className="space-y-1">
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg"
                      >
                        {link.name}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                      <div className="pl-4 space-y-1 border-l-2 border-slate-100 ml-3">
                        <Link
                          to="/initiative#invest"
                          onClick={() => setIsOpen(false)}
                          className="block px-3 py-3 text-sm font-medium text-slate-500 hover:text-primary"
                        >
                          Ranks Invest
                        </Link>
                        <Link
                          to="/initiative#support"
                          onClick={() => setIsOpen(false)}
                          className="block px-3 py-3 text-sm font-medium text-slate-500 hover:text-primary"
                        >
                          Support a Farmer
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-16 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <img
                src={FOOTER_LOGO}
                alt="Ranks AgriTech - Sustainable Agri-Tech and Precision Farming"
                className="h-16 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Nourishing nations through data-driven innovation and sustainable technology solutions for the modern farmer.
            </p>
          </div>

          <div>
            <h4 className="text-secondary font-bold mb-6">Solutions</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              {['Precision Farming', 'IoT Sensors', 'Smart Irrigation', 'Data Analytics'].map(link => (
                <li key={link}><a href="#" className="hover:text-primary transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-secondary font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-secondary font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                info@ranksagritech.com
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                +256 781077760
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1" />
                <span>96 Pomeroy Street London SE14 5BT</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">© 2026 Ranks AgriTech Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/ranksagritech?igsh=MXJ3cjdiajVzZ2V4Zw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="https://wa.me/447920084961" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors"><WhatsAppIcon className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SolutionCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5"
    >
      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-secondary mb-3">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

// --- Pages ---

function PhotoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    {
      url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&h=600&auto=format&fit=crop",
      title: "Smart Farming Technology",
      description: "Implementing IoT sensors for real-time crop monitoring."
    },
    {
      url: "/images/Precision Irrigation.png",
      title: "Precision Irrigation",
      description: "Optimizing water usage with automated drip systems."
    },
    {
      url: "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1200&h=600&auto=format&fit=crop",
      title: "Sustainable Agriculture",
      description: "Nourishing nations through eco-friendly farming practices."
    },
    {
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&h=600&auto=format&fit=crop",
      title: "Data-Driven Insights",
      description: "Transforming raw data into actionable agricultural intelligence."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative group">
          <div className="relative h-[400px] md:h-[600px] w-full overflow-hidden rounded-3xl shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <img
                  src={images[currentIndex].url}
                  alt={images[currentIndex].title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-5xl font-black mb-4"
                  >
                    {images[currentIndex].title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-slate-200 max-w-2xl"
                  >
                    {images[currentIndex].description}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40 z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40 z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkGallery() {
  const items = [
    { type: 'image', url: '/images/WIA_Field_Monitoring.jpeg', title: 'Field Monitoring', category: 'Technology' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=800&h=1000&auto=format&fit=crop', title: 'Smart Greenhouse', category: 'Infrastructure' },
    { type: 'image', url: '/images/WIA_IOT_Sensors.jpg', title: 'IoT Sensors', category: 'Hardware' },
    { type: 'image', url: '/images/WIA_Irrigation_Control.jpg', title: 'Irrigation Control', category: 'Automation' },
    { type: 'image', url: '/images/WIA_Data-Analytics.webp', title: 'Data Analysis', category: 'Software' },
    { type: 'video', url: '/images/WIA_Farm_Overview.mp4', title: 'Farm Overview', category: 'Operations' },
    { type: 'image', url: '/images/WIA_Community_Training.jpeg', title: 'Community Training', category: 'Education' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4"
          >
            <ImageIcon className="text-primary w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Portfolio</span>
          </motion.div>
          <h2 className="text-secondary text-4xl font-black mb-4">Our Work in Action</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">Take a look at how we're transforming agricultural landscapes across the continent.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                {item.type === 'video' ? (
                  <video
                    src={item.url}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                )}
                {item.type === 'video' && (
                  <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-sm p-2 rounded-full text-white z-10">
                    <Video className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent transition-opacity duration-300 flex flex-col justify-end p-8 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{item.category}</span>
                <h3 className="text-white text-2xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-6 pb-20 lg:pt-10 lg:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-8 z-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit"
              >
                <Leaf className="text-primary w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Future of Farming</span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-secondary text-5xl lg:text-7xl font-black leading-tight tracking-tight"
              >
                Cultivating <span className="text-primary">Innovation</span>, Nourishing Nations
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="text-lg text-slate-600 max-w-xl leading-relaxed"
              >
                Empowering farmers with cutting-edge agri-tech and agri-advisory technology to ensure global food security. Ranks AgriTech Limited leverages IoT, precision agriculture, and data analytics to transform farming practices.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/solutions" className="px-10 py-5 bg-primary border-2 border-primary/20 text-secondary font-black uppercase tracking-tighter text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 text-center">
                  Learn More
                </Link>
                <a href="#gallery" className="bg-white border border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <ImageIcon className="w-5 h-5" /> View Gallery
                </a>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <img
                src={HERO_IMAGE}
                alt="Ranks AgriTech - Advanced Agri-Tech precision farming demonstration"
                className="relative w-full h-auto rounded-3xl object-cover shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <PhotoCarousel />

      {/* Mission Section */}
      <section className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 dot-pattern"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-6 block">Our Mission</span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
              Transforming agriculture through IoT, AI, and expert agri-advisory and data-driven solutions inspired by the realities of African farmers.
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We merge traditional agricultural wisdom with cutting-edge technology to create smarter, more resilient, and more profitable farming systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Preview */}
      <section className="py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-16"
          >
            <div className="max-w-2xl">
              <h2 className="text-secondary text-4xl font-black mb-4">Our Innovative Solutions</h2>
              <p className="text-slate-600 text-lg">Transforming the future of farming through precision, automation, and real-time intelligence.</p>
            </div>
            <Link to="/solutions" className="text-primary font-bold flex items-center gap-2 hover:underline group">
              View all services <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Target className="w-8 h-8" />, title: "Precision Agriculture", desc: "Tools that help farmers make accurate, data-driven decisions for higher yields." },
              { icon: <Droplets className="w-8 h-8" />, title: "Smart Irrigation", desc: "Automated systems that use water efficiently and sustainably across your farm." },
              { icon: <Brain className="w-8 h-8" />, title: "Farm Intelligence", desc: "Transforming raw data into actionable insights with AI-powered yield prediction." },
              { icon: <CloudRain className="w-8 h-8" />, title: "Climate Resilience", desc: "Supporting farmers to adapt to climate change with resilient crop advisory." }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <SolutionCard
                  icon={card.icon}
                  title={card.title}
                  description={card.desc}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WorkGallery />

      {/* Sustainability Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden h-[450px] relative group"
        >
          <img
            src={SUSTAINABLE_IMAGE}
            alt="Sustainable Farm"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/40 to-transparent flex items-center p-8 lg:p-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-md"
            >
              <h2 className="text-white text-3xl lg:text-4xl font-bold mb-4">Building a Sustainable Future</h2>
              <p className="text-slate-200 text-lg mb-8">Our technology isn't just about yield; it's about preserving the land for generations to come.</p>
              <Link to="/about" className="px-8 py-4 bg-primary border-2 border-primary/20 text-secondary font-black uppercase tracking-tighter text-base hover:bg-primary/90 transition-all shadow-sm inline-block">
                Learn More
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <TestimonialCarousel />


      <DonateSection />
      <MediaGallery />
    </>
  );
}

function MediaGallery() {
  const [filter, setFilter] = useState<'all' | 'photos' | 'videos'>('all');
  const [selectedMedia, setSelectedMedia] = useState<{ type: 'photo' | 'video', url: string } | null>(null);

  const mediaItems = [
    { type: 'photo', url: '/images/Gallery_1.jpeg', title: 'Agri-Tech Field Visit' },
    { type: 'video', url: 'https://www.youtube.com/embed/x1I_lPxS1NA', title: 'Impact Story 1' },
    { type: 'photo', url: '/images/Gallery_2.jpeg', title: 'Sustainable Farming' },
    { type: 'video', url: 'https://www.youtube.com/embed/q84Tj6vv0os', title: 'Technology in Action' },
    { type: 'photo', url: '/images/Gallery_3.jpeg', title: 'Community Training' },
    { type: 'video', url: 'https://www.youtube.com/embed/9F9ABBekwZ4', title: 'Farmer Empowerment' },
    { type: 'photo', url: '/images/Gallery_4.jpeg', title: 'Smart Irrigation' },
    { type: 'video', url: 'https://www.youtube.com/embed/oCD4y_Ts8_M', title: 'Future of Agriculture' },
    { type: 'photo', url: '/images/Gallery_5.jpeg', title: 'Crop Health Monitoring' },
    { type: 'video', url: 'https://www.youtube.com/embed/yWMkh0dp264', title: 'Innovation Showcase' },
    { type: 'photo', url: '/images/Gallery_6.jpeg', title: 'Precision Farming' },
    { type: 'video', url: 'https://www.youtube.com/embed/KAbTbPj_LqE', title: 'Global Vision' },
    { type: 'photo', url: '/images/Gallery_9.jpeg', title: 'Digital Tools' },
    { type: 'photo', url: '/images/Gallery_10.jpeg', title: 'Farm Management' },
    { type: 'photo', url: '/images/Gallery_11.jpeg', title: 'Youth in Agri' },
    { type: 'photo', url: '/images/Gallery_12.jpeg', title: 'Sustainable Future' },
  ];

  const filteredItems = mediaItems.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'photos') return item.type === 'photo';
    if (filter === 'videos') return item.type === 'video';
    return true;
  });

  const getYouTubeId = (url: string) => {
    return url.split('/').pop();
  };

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4"
          >
            <Video className="text-primary w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Media Hub</span>
          </motion.div>
          <h2 className="text-secondary text-4xl lg:text-6xl font-black mb-6">Visual Journey</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">Explore our impact through the lens of our farmers and the innovation driving change across Uganda.</p>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center gap-4 mb-12">
          {['all', 'photos', 'videos'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-8 py-2 rounded-full font-bold text-sm uppercase tracking-widest transition-all ${
                filter === f 
                  ? 'bg-primary text-secondary' 
                  : 'bg-white text-slate-400 hover:text-secondary border border-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.url}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedMedia({ type: item.type as any, url: item.url })}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-3xl bg-secondary shadow-xl"
              >
                {item.type === 'video' ? (
                  <div className="relative w-full h-full">
                    <img 
                      src={`https://img.youtube.com/vi/${getYouTubeId(item.url)}/maxresdefault.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-secondary/40 flex items-center justify-center">
                      <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center text-secondary shadow-2xl group-hover:scale-110 transition-transform">
                        <PlayCircle className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                {item.type === 'video' && (
                  <div className="absolute top-4 left-4 z-10">
                    <div className="bg-red-600 text-white px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg scale-90 origin-top-left">
                      <YoutubeLogo className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-tighter">YouTube</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Media Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMedia(null)}
              className="absolute inset-0 bg-secondary/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black"
            >
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              {selectedMedia.type === 'video' ? (
                <iframe
                  src={`${selectedMedia.url}?autoplay=1`}
                  title="Video Review"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img
                  src={selectedMedia.url}
                  alt="Gallery Preview"
                  className="w-full h-full object-contain"
                />
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DonateSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);


  useEffect(() => {
    if (isModalOpen) {
      const initButton = () => {
        const container = document.getElementById("paypal-container-88PJKK2AWBQMQ");
        if (container && (window as any).paypal) {
          container.innerHTML = '';
          (window as any).paypal.HostedButtons({
            hostedButtonId: "88PJKK2AWBQMQ",
          }).render("#paypal-container-88PJKK2AWBQMQ");
        } else {
          // If script not loaded yet or container not ready, retry
          setTimeout(initButton, 100);
        }
      };
      initButton();
    }
  }, [isModalOpen]);

  const impactItems = [
    {
      amount: "£5",
      desc: "Provides essential seeds to a farmer in need."
    },
    {
      amount: "£10",
      desc: "Covers technical farming advisory for one farmer."
    },
    {
      amount: "£25",
      desc: "Delivers tools and training to a farming family."
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-sm">
              <Leaf className="w-4 h-4" />
              <span>Support Farmers</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-secondary">Help Farmers Grow and Thrive</h2>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <p className="text-xl text-slate-600 leading-relaxed">
              Our mission is to empower farmers with free technical farming advice and access to subsidized seeds.
            </p>
          </div>


          {/* Impact Area */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-secondary">Your Impact:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {impactItems.map((item, i) => (
                <motion.div
                  key={i}
                  layout
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-primary/30 transition-colors"
                >
                  <p className="text-2xl font-black text-primary mb-1">{item.amount}</p>
                  <p className="text-sm text-slate-600 font-medium leading-tight">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="pt-8 max-w-md mx-auto">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-primary text-secondary px-8 py-5 rounded-none font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_10px_30px_rgba(156,231,1,0.3)] hover:shadow-[0_15px_40px_rgba(156,231,1,0.5)] flex items-center justify-center gap-3"
            >
              <Sprout className="w-6 h-6" />
              Support a Farmer Now
            </button>
            <p className="mt-4 text-sm text-slate-500 font-medium">
              Join our mission to transform agriculture across Africa.
            </p>
          </div>
        </motion.div>

        {/* Donation Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="absolute inset-0 bg-secondary/80 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
              >
                <div className="bg-primary p-6 text-center relative shrink-0">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 p-2 text-secondary/60 hover:text-secondary hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-full mb-3">
                    <Heart className="w-6 h-6 text-secondary" fill="currentColor" />
                  </div>
                  <h3 className="text-2xl font-black text-secondary">Complete Your Donation</h3>
                  <p className="text-secondary/80 font-bold text-sm mt-1">Empowering farmers, one seed at a time.</p>
                </div>

                <div className="overflow-y-auto flex-1 p-8 space-y-6 custom-scrollbar">
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 italic text-slate-600 text-center">
                    "Your contribution goes directly towards providing technical farming advice and subsidized seeds to farmers in need."
                  </div>

                  <div className="min-h-[150px] flex flex-col items-center justify-center space-y-4">
                    <div id="paypal-container-88PJKK2AWBQMQ" className="w-full"></div>
                    <p className="text-xs text-slate-400 font-medium tracking-wide flex items-center gap-2">
                      <Shield className="w-3 h-3" />
                      SECURE PAYPAL CHECKOUT
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-center shrink-0">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-slate-500 font-bold text-sm hover:text-secondary transition-colors"
                  >
                    Cancel and Return
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function SolutionsPage() {
  const handleDownloadBrochure = () => {
    window.print();
  };

  return (
    <div className="bg-white">
      <style>{`
        @media print {
          @page {
            margin: 0;
            size: auto;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .brochure-print {
            display: block !important;
          }
          .no-print {
            display: none !important;
          }
          .page-break {
            page-break-after: always;
            break-after: page;
          }
        }
      `}</style>
      {/* Hero Section */}
      <section className="py-16 bg-slate-50 relative overflow-hidden no-print">
        <div className="absolute inset-0 opacity-5 dot-pattern"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl lg:text-7xl font-black text-secondary mb-6"
              >
                Solutions <span className="text-primary">Portfolio</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-slate-600"
              >
                Ranks AgriTech delivers end-to-end solutions that strengthen food systems across Africa and beyond.
              </motion.p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                onClick={handleDownloadBrochure}
                className="px-8 py-4 bg-secondary text-white font-black uppercase tracking-tighter text-sm hover:bg-secondary/90 transition-all flex items-center gap-3 shadow-xl group no-print"
              >
                Download Services Brochure
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Sections */}
      <div className="overflow-hidden no-print">
        {SOLUTIONS.map((solution, index) => (
          <section
            key={solution.title}
            id={solution.id}
            className={`py-12 lg:py-16 ${index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} items-center gap-12`}>
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="lg:w-1/2"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                    {solution.icon}
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-black text-secondary mb-4 leading-tight">
                    {solution.title}
                  </h2>
                  <p className="text-base text-slate-600 mb-8 leading-relaxed">
                    {solution.description}
                  </p>

                  <div className="grid sm:grid-cols-1 gap-3 mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">What's Included:</p>
                    {solution.includes.map(item => (
                      <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-200">
                    <div className="inline-flex flex-col">
                      <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Impact & Value</p>
                      <p className="text-lg text-secondary font-bold italic">"{solution.value}"</p>
                    </div>
                  </div>
                </motion.div>

                {/* Visual */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="lg:w-1/2 relative"
                >
                  <div className="relative rounded-[2.5rem] overflow-hidden shadow-xl group">
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
                  </div>
                  {/* Decorative element */}
                  <div className={`absolute -bottom-6 ${index % 2 === 1 ? '-right-6' : '-left-6'} bg-primary w-24 h-24 rounded-[2rem] -z-10 opacity-20`} />
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Print-only Brochure Layout */}
      <div className="hidden print:block bg-white text-secondary font-sans brochure-print">
        {/* Page 1: Header + Mission + Service 01 */}
        <div className="p-12 min-h-screen flex flex-col relative page-break">
          {/* Header */}
          <div className="flex justify-between items-center border-b-4 border-primary pb-8 mb-12">
            <div className="flex flex-col gap-2">
              <img src={LOGO_URL} alt="Logo" className="h-20 mb-2 w-auto object-contain" />
              <div className="h-1 bg-primary w-24"></div>
            </div>
            <div className="text-right">
              <h1 className="text-3xl font-black uppercase tracking-tighter mb-1">Services Portfolio</h1>
              <p className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Transforming Agriculture</p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-12 items-start mb-16">
            <div className="col-span-8">
              <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16"></div>
                <h2 className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Our Core Mission</h2>
                <p className="text-2xl font-black text-secondary leading-tight italic">
                  "Leading Africa's agricultural transformation by merging cutting-edge technology with sustainable practices, empowering farmers and agribusinesses."
                </p>
              </div>
            </div>
            <div className="col-span-4 flex flex-col items-center justify-center p-8 bg-secondary rounded-[2.5rem] text-white text-center h-full">
              <h3 className="text-primary font-bold uppercase text-[10px] tracking-widest mb-4">Support A Farmer</h3>
              <div className="bg-white p-3 rounded-2xl mb-4 shadow-xl">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(window.location.origin + '/initiative')}`} 
                  alt="Scan to Support" 
                  className="w-24 h-24"
                />
              </div>
              <p className="text-[10px] text-slate-300 font-medium">Scan to contribute directly to our farmer empowerment initiatives.</p>
            </div>
          </div>

          {/* Service 01 Only */}
          <div className="flex flex-col gap-20">
            {SOLUTIONS.slice(0, 1).map((solution) => (
              <div key={solution.id} className="relative h-[320px] flex items-center">
                <div className="absolute right-0 w-7/12 h-full rounded-[2.5rem] overflow-hidden shadow-xl">
                  <img src={solution.image} className="w-full h-full object-cover grayscale-[0.2]" alt={solution.title} />
                  <div className="absolute inset-0 bg-secondary/20"></div>
                </div>
                <div className="absolute left-0 w-6/12 bg-white/95 backdrop-blur-sm p-10 rounded-[2rem] shadow-2xl border border-slate-100 z-10">
                  <div className="text-primary mb-3">{solution.icon}</div>
                  <h3 className="text-2xl font-black text-secondary mb-4">{solution.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{solution.description}</p>
                  <p className="text-xs text-primary font-bold uppercase tracking-widest">{solution.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-8 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <span>Ranks AgriTech Limited</span>
            <span>Page 01</span>
          </div>
        </div>

        {/* Page 2: Service 02 + Tagline */}
        <div className="p-12 min-h-screen flex flex-col relative page-break bg-slate-50/30">
          <div className="mt-8 mb-12">
            <h2 className="text-2xl font-black text-secondary border-l-8 border-primary pl-6">Core Solutions</h2>
          </div>

          <div className="flex-grow flex flex-col gap-20 justify-center">
            {/* Service 02 */}
            {SOLUTIONS.slice(1, 2).map((solution) => (
              <div key={solution.id} className="relative h-[350px] flex items-center">
                <div className="absolute left-0 w-7/12 h-full rounded-[2.5rem] overflow-hidden shadow-xl">
                  <img src={solution.image} className="w-full h-full object-cover grayscale-[0.2]" alt={solution.title} />
                  <div className="absolute inset-0 bg-secondary/20"></div>
                </div>
                <div className="absolute right-0 w-6/12 bg-white/95 backdrop-blur-sm p-10 rounded-[2rem] shadow-2xl border border-slate-100 z-10">
                  <div className="text-primary mb-3">{solution.icon}</div>
                  <h3 className="text-2xl font-black text-secondary mb-4">{solution.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{solution.description}</p>
                  <p className="text-xs text-primary font-bold uppercase tracking-widest">{solution.value}</p>
                </div>
              </div>
            ))}

            {/* Tagline Space */}
            <div className="text-center py-20">
              <div className="inline-block relative">
                <div className="absolute inset-0 -skew-y-1 bg-primary/5 -z-10 rounded-3xl scale-125"></div>
                <p className="text-4xl font-black text-secondary leading-tight italic tracking-tight">
                  "Cultivating Innovation, <span className="text-primary">Nourishing Nations</span>"
                </p>
                <div className="h-1 bg-primary w-24 mx-auto mt-6"></div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-8 flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <span>Ranks AgriTech Limited</span>
            <span>Page 02</span>
          </div>
        </div>

        {/* Page 3+: Remaining 10 Services (4 per page) */}
        {[...Array(Math.ceil((SOLUTIONS.length - 2) / 4))].map((_, pageIdx) => {
          const start = 2 + (pageIdx * 4);
          const pageSolutions = SOLUTIONS.slice(start, start + 4);
          const pageColor = pageIdx % 2 === 1 ? 'bg-[#00fbac]/5' : 'bg-[#0f172a]/5';
          
          return (
            <div key={pageIdx} className={`p-12 min-h-screen flex flex-col relative page-break ${pageColor}`}>
              <h2 className="text-2xl font-black text-secondary mb-12 border-l-8 border-primary pl-6">Continued Solutions & Expertise</h2>
              
              <div className="grid grid-cols-2 gap-x-12 gap-y-16">
                {pageSolutions.map((solution) => (
                  <div key={solution.id} className="relative h-[280px] flex items-center">
                    <div className="absolute top-0 right-0 w-8/12 h-5/6 rounded-[2rem] overflow-hidden shadow-lg opacity-80 z-0">
                      <img src={solution.image} className="w-full h-full object-cover grayscale-[0.3]" alt={solution.title} />
                      <div className="absolute inset-0 bg-secondary/10"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-10/12 bg-white/95 p-6 rounded-[1.5rem] shadow-xl border border-slate-100 z-10">
                      <h3 className="text-sm font-black text-secondary mb-2">{solution.title}</h3>
                      <p className="text-[10px] text-slate-500 leading-relaxed mb-3 line-clamp-3">{solution.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 text-primary">{solution.icon}</div>
                        <p className="text-[9px] text-primary font-bold uppercase tracking-wider">{solution.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* End of brochure footer check */}
              {start + 4 >= SOLUTIONS.length && (
                <div className="mt-auto">
                  <div className="bg-gradient-to-r from-primary to-secondary p-12 rounded-[3.5rem] text-white overflow-hidden relative shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
                    <div className="relative z-10 grid grid-cols-2 gap-12 items-center">
                      <div>
                        <h2 className="text-3xl font-black mb-4 leading-tight text-white">Ready to Partner?</h2>
                        <p className="text-sm text-slate-100 font-medium mb-6">Contact us today to explore how our agritech solutions can transform your operations.</p>
                        <img src={LOGO_URL} alt="Logo" className="h-12 brightness-0 invert opacity-50" />
                      </div>
                      <div className="space-y-4 text-sm font-bold border-l border-white/20 pl-12 text-white">
                        <div className="flex flex-col">
                          <span className="text-primary uppercase text-[10px] tracking-widest mb-1 font-black">Email Us</span>
                          <span className="text-white">info@ranksagritech.com</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-primary uppercase text-[10px] tracking-widest mb-1 font-black">WhatsApp</span>
                          <span className="text-white">+447 792 008 4961</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-primary uppercase text-[10px] tracking-widest mb-1 font-black">Call Us</span>
                          <span className="text-white">+256 781077760</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-primary uppercase text-[10px] tracking-widest mb-1 font-black">Visit Us</span>
                          <span className="font-medium text-slate-200">96 Pomeroy Street London SE14 5BT</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-auto pt-8 flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                <span>Ranks AgriTech Limited</span>
                <span>Page {String(pageIdx + 3).padStart(2, '0')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AboutPage() {
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'summary' | 'experience' | 'academic'>('summary');
  const [selectedPortfolio, setSelectedPortfolio] = useState<any>(null);
  const [portfolioImageIndex, setPortfolioImageIndex] = useState(0);
  const values = [
    { icon: <Sprout className="w-6 h-6" />, title: "Innovation", desc: "We relentlessly pursue technological breakthroughs to redefine farming efficiency." },
    { icon: <Globe className="w-6 h-6" />, title: "Sustainability", desc: "Every solution we design prioritizes environmental stewardship and long-term ecological balance." },
    { icon: <Users className="w-6 h-6" />, title: "Empowerment", desc: "We equip farmers with knowledge, tools, and opportunities to achieve self-reliance and prosperity." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Integrity", desc: "We act transparently, ethically, and inclusively in all partnerships and operations." },
    { icon: <Handshake className="w-6 h-6" />, title: "Collaboration", desc: "We work hand-in-hand with farmers, governments, and innovators to build resilient agricultural ecosystems." },
    { icon: <Award className="w-6 h-6" />, title: "Excellence", desc: "We commit to the highest standards in technology, service delivery, and measurable impact." }
  ];

  const leaders = [
    {
      name: "Shaban Tumwijeho",
      role: "Co-Founder & Chief Executive Officer (CEO)",
      qual: "MBA (Distinction - ARU London), PGD in Applicable Agriculture (ISRAEL), BSc Agribusiness Management (Makerere)",
      bio: "Shaban is a results-oriented Agriculture and Environment Consultant with over six years of global experience. He specializes in Agri-environment schemes, precision agriculture, and merging technical engineering with sustainable community development.",
      expertise: ["Agri-consultancy", "Community Development", "Precision Agriculture", "Project management", "Climate-Resilient Systems"],
      image: "/images/Shaban_Tumwijeho.jpeg",
      portfolioImages: [
        "/images/Portfolio_Shaban_1.jpeg",
        "/images/Portfolio_Shaban_2.jpeg",
        "/images/Portfolio_Shaban_3.jpeg",
        "/images/Portfolio_Shaban_4.jpeg",
        "/images/Portfolio_Shaban_5.jpeg"
      ],
      fullProfile: {
        summary: "A results-oriented consultant with over six years of dedicated experience in consultancy, community development, and farm management. Backed by extensive knowledge in Agri-environment schemes and global farming techniques, Shaban leads our mission to merge cutting-edge technology with sustainable practices.",
        experience: [
          {
            period: "June 2024 — Present",
            company: "JD Sports Croydon, London",
            role: "Inventory & Customer Experience Specialist",
            desc: "Managing complex inventory systems and ensuring premium customer shopping experiences through product expertise and service excellence."
          },
          {
            period: "Feb 2018 — June 2022",
            company: "Sembabule District Farmers Organization (SEDFA), Uganda",
            role: "Community Development Officer",
            desc: "Led targeted initiatives empowering women and youth. Conducted farmer trainings in 180+ villages on collective marketing, nursery bed management, and indigenous microorganism (IMO) usage for sustainable farming."
          },
          {
            period: "Nov 2020 — Oct 2021",
            company: "Meshek Ozer Farm, Israel",
            role: "Greenhouse Vegetable Manager",
            desc: "Managed high-tech greenhouse operations including precision planting, weeding, staking, and leaf cutting. Collaborated with senior management on sorting and packing operations for international standards."
          },
          {
            period: "May 2018 — July 2018",
            company: "High Mark Diary Farm, Uganda",
            role: "Farm Management Intern",
            desc: "Implemented practical tasks in silage and hay making, feed rationing, and financial statement evaluation to improve farm profitability."
          }
        ],
        education: [
          {
            degree: "Master of Business Administration (MBA)",
            institution: "Anglia Ruskin University, London (2025)",
            detail: "Classification: Distinction (Overall Mark: 70%). Dissertation on Brexit's impact on International Trade."
          },
          {
            degree: "Postgraduate Diploma in Applicable Agriculture",
            institution: "Kfar Silver Training Centre, Israel (2021)",
            detail: "Overall Average: 87.70%. Focused on advanced agricultural techniques and irrigation."
          },
          {
            degree: "BSc in Agribusiness Management",
            institution: "Makerere University, Uganda (2020)",
            detail: "Second Class Honors, Upper Division (CGPA 4.03 / 5.0)."
          }
        ],
        contact: {
          phone: "07404 789 637",
          email: "tumwijehoshaban@gmail.com",
          location: "Pomeroy Street, London"
        }
      }
    },
    {
      name: "Tukashaba Shafan",
      role: "Co-Founder & Chief Engineering Officer",
      qual: "MSc Structural Engineering (Dalian University, China), MSc Transport Sciences (Hasselt University, Belgium), BSc Civil Engineering (Ndejje University, Uganda)",
      bio: "Shafan is a highly skilled Civil and Structural Engineer with advanced academic and professional training from leading universities in Uganda, Belgium, and China. He brings strong expertise in structural design, transportation planning, and climate-smart infrastructure, strengthening Ranks AgriTech's capacity to design resilient agricultural and civil engineering projects that meet international standards.",
      expertise: ["Structural Design & Analysis", "Foundation Engineering", "Agricultural Infrastructure Design", "Transportation Planning", "Storm Water Management", "Prokon Structural Software", "AutoCAD & Architectural Drawing", "Climate-Smart Infrastructure"],
      image: "/images/Shafan.jpeg",
      portfolioImages: [
        "/images/Portfolio_Shafan.jpg"
      ],
      fullProfile: {
        summary: "Shafan is a highly skilled Civil and Structural Engineer with advanced academic and professional training from leading universities in Uganda, Belgium, and China. He brings strong expertise in structural design, transportation planning, and climate-smart infrastructure, strengthening Ranks AgriTech's capacity to design resilient agricultural and civil engineering projects that meet international standards.",
        experience: [
          {
            period: "September 2023",
            company: "St. James COU – Rwentuha",
            role: "Structural & Architectural Designer",
            desc: "Designed structural and architectural drawings for the church construction project, ensuring compliance with engineering safety standards."
          },
          {
            period: "November 2022",
            company: "NARO Namulonge – Calf & Heifer Barn",
            role: "Structural Engineer",
            desc: "Designed the livestock facility including full structural design using Prokon, proton base plate design, and preparation of a comprehensive structural design report."
          },
          {
            period: "November 2018",
            company: "NSSF Structural Works",
            role: "Structural Engineer",
            desc: "Worked on structural components including basement design, columns and lift structures, and structural analysis report preparation."
          }
        ],
        education: [
          {
            degree: "Master of Structural Engineering",
            institution: "Dalian University of Technology, China",
            detail: "Thesis: Comparative Analysis of Performance of Strip and Mat Foundations in Non-Liquefiable and Liquefiable Soil."
          },
          {
            degree: "Master of Transport Sciences",
            institution: "Hasselt University, Belgium",
            detail: "Thesis: Strategic Transportation Planning: Soft Mobility Network Planning. Technical Report published on 21 May 2024."
          },
          {
            degree: "Bachelor of Science in Civil Engineering",
            institution: "Ndejje University, Uganda",
            detail: "Thesis: Design of a Storm Water Management System at Lady Irene Campus. Published in East African Journal of Engineering, Volume 7, Issue 1 (2024)."
          }
        ],
        contact: {
          phone: "+256 781 077 760",
          email: "info@ranksagritech.com",
          location: "Uganda / China"
        }
      }
    },
    {
      name: "Ampurire Shimron",
      role: "Co-Founder & Chief Technology Officer (CTO)",
      qual: "Information Technology & Digital Systems Engineer, Uganda",
      bio: "Shimron is a dynamic Information Technology and Digital Systems Engineer with strong experience in software development, network systems, and emerging agricultural technologies. He brings a powerful combination of engineering knowledge and IT innovation, enabling Ranks AgriTech to build digital platforms that integrate seamlessly with modern farm infrastructure.",
      expertise: ["Web & System Development", "IoT Device Integration", "AI-Assisted Data Analysis", "Cloud & Database Management", "Network Installation & Maintenance", "Digital Monitoring Dashboards", "Smart Farming Platforms", "Farm Automation Systems"],
      image: "/images/Shimron.jpeg",
      portfolioImages: [
        "/images/Porfolio_Shimron_1.png",
        "/images/portfolio_shimron_2.jpg"
      ],
      fullProfile: {
        summary: "Shimron is a dynamic Information Technology and Digital Systems Engineer based in Uganda, with strong experience in software development, network systems, and emerging agricultural technologies. He specializes in the development of AI-powered tools, IoT farm monitoring systems, and cloud-based management platforms, helping Ranks AgriTech implement smart agriculture solutions suited for African environments. Despite being one of the younger members of the team, he is known for his innovation, fast learning ability, and strong technical problem-solving skills, making him a key part of the company's vision to build modern, technology-driven agriculture in Africa.",
        experience: [
          {
            period: "Present",
            company: "Ranks AgriTech Limited",
            role: "Chief Technology Officer (CTO)",
            desc: "Leads the development of the company's digital platforms, automation systems, and smart farming technologies, ensuring that hardware, software, and field operations work together efficiently."
          },
          {
            period: "Ongoing",
            company: "Various IT Projects, Uganda",
            role: "IT Systems Engineer",
            desc: "Gained hands-on experience in web and system development, database and cloud hosting management, network installation and maintenance, IoT device integration, digital monitoring dashboards, and AI-assisted data analysis systems."
          }
        ],
        education: [
          {
            degree: "Information Technology & Digital Systems Engineering",
            institution: "Uganda",
            detail: "Specialization in software development, network systems, IoT integration, and emerging agricultural technologies."
          }
        ],
        contact: {
          phone: "+256 781 077 760",
          email: "info@ranksagritech.com",
          location: "Uganda"
        }
      }
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-6 block">About Us — Ranks AgriTech Limited</span>
              <h1 className="text-4xl lg:text-7xl font-black mb-8 leading-tight">
                Transforming Agriculture Through <span className="text-primary">Innovation</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
                Founded in Uganda and inspired by the realities of African farmers, we merge traditional agricultural wisdom with cutting-edge technology to create smarter, more resilient farming systems.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/10"
            >
              <img
                src="/images/About_Us_Hero_Section.jpeg"
                alt="Ranks AgriTech team and innovation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Are & Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col lg:flex-row items-stretch mb-32 min-h-[600px]">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-7/12 relative z-10 flex flex-col justify-center pr-0"
            >
              <div className="lg:bg-white/10 lg:backdrop-blur-md lg:p-12 rounded-l-[2rem] lg:rounded-l-[3rem] rounded-r-none shadow-none border-r-0">
                <h2 className="text-3xl font-bold text-secondary mb-6">Who We Are</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Ranks AgriTech Limited is an innovative AgriTech company transforming agriculture through IoT, AI, and data-driven solutions. Our work spans precision agriculture, smart irrigation, real-time crop monitoring, livestock technology, and agribusiness consultancy.
                </p>
                <h2 className="text-3xl font-bold text-secondary mb-6">Our Story</h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Ranks AgriTech began as a small team of engineers and agronomists working directly with farmers in rural Uganda. We spent years in the field — literally — listening, learning, and understanding the challenges farmers face every day.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  What started as a local initiative has grown into a global agricultural innovation company, with technology now used across three continents.
                </p>
              </div>
            </motion.div>

            {/* Image with Blend Effect */}
            <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/3 mt-12 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <div className="relative h-full overflow-hidden">
                  <img
                    src="/images/who_we_are.jpg"
                    alt="Who We Are - Ranks AgriTech"
                    className="w-full h-full object-cover"
                  />
                  {/* Blend Gradient - 50/50 blend look */}
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent" />
                  <div className="absolute inset-0 bg-secondary/5 mix-blend-multiply" />
                </div>
                {/* Stats Badge */}
                <div className="absolute -bottom-6 -left-6 bg-primary p-10 rounded-[2.5rem] shadow-xl hidden lg:block z-20">
                  <p className="text-secondary text-4xl font-black">500+</p>
                  <p className="text-secondary/70 font-bold uppercase tracking-wider text-xs">Farms Served</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {[
              { label: "Yield Increase", value: "30%", icon: <TrendingUp className="w-6 h-6" /> },
              { label: "Water Saved", value: "15M gal", icon: <Droplets className="w-6 h-6" /> },
              { label: "Farmers Trained", value: "Thousands", icon: <GraduationCap className="w-6 h-6" /> },
              { label: "Global Presence", value: "3 Continents", icon: <Globe className="w-6 h-6" /> }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary mx-auto mb-4 shadow-sm">
                  {stat.icon}
                </div>
                <p className="text-3xl font-black text-secondary mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100"
            >
              <h2 className="text-3xl font-bold text-secondary mb-6">Our Vision</h2>
              <p className="text-xl text-slate-600 italic leading-relaxed">
                “To lead Africa’s agricultural transformation by merging cutting-edge technology with sustainable practices, empowering farmers and agribusinesses to thrive in a climate-resilient future.”
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-secondary text-white p-12 rounded-[3rem] shadow-xl"
            >
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <div className="space-y-6">
                {[
                  { title: "Deliver Precision Solutions", desc: "Equip farmers with AI, IoT, and data-driven tools to optimize productivity." },
                  { title: "Empower Communities", desc: "Provide accessible training and consultancy to bridge the technology gap." },
                  { title: "Advance Sustainability", desc: "Champion eco-friendly farming through smart, carbon-neutral practices." }
                ].map(item => (
                  <div key={item.title}>
                    <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                    <p className="text-slate-300 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-secondary mb-4">Our Core Values</h2>
            <p className="text-slate-600 text-lg">The principles that drive our innovation and impact.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-slate-100 hover:bg-slate-50 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-secondary mb-4">Our Leadership Team</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Founded by three brothers united by a shared vision to transform African agriculture through engineering excellence and technology.
            </p>
          </div>
          <div className="space-y-12">
            {leaders.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[3rem] p-8 lg:p-12 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-12"
              >
                <div className="lg:w-1/3">
                  <div className="aspect-square bg-slate-100 rounded-[2rem] overflow-hidden mb-6">
                    <img
                      src={leader.image || `https://picsum.photos/seed/${leader.name.split(' ')[0]}/600/600`}
                      alt={leader.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary">{leader.name}</h3>
                  <p className="text-primary font-bold text-sm mb-4">{leader.role}</p>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{leader.qual}</p>
                </div>
                <div className="lg:w-2/3 flex flex-col justify-start pt-2">
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    {leader.bio}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-10">
                    <button 
                      onClick={() => {
                        if (leader.fullProfile) {
                          setSelectedProfile(leader);
                          setActiveTab('summary');
                        }
                      }}
                      disabled={!leader.fullProfile}
                      className={`flex items-center gap-4 px-8 py-4 bg-primary border-2 border-primary/20 text-secondary font-black uppercase tracking-tighter text-base hover:bg-primary/90 transition-all group shadow-sm ${!leader.fullProfile ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      View Full Profile <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                    <button
                      onClick={() => {
                        if (leader.portfolioImages && leader.portfolioImages.length > 0) {
                          setSelectedPortfolio(leader);
                          setPortfolioImageIndex(0);
                        }
                      }}
                      disabled={!leader.portfolioImages || leader.portfolioImages.length === 0}
                      className={`flex items-center gap-4 px-8 py-4 bg-secondary border-2 border-secondary/20 text-white font-black uppercase tracking-tighter text-base hover:bg-secondary/90 transition-all group shadow-sm ${(!leader.portfolioImages || leader.portfolioImages.length === 0) ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      Portfolio <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {leader.expertise.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-slate-50 text-slate-600 text-xs font-bold rounded-full border border-slate-100">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Modal */}
      <AnimatePresence>
        {selectedPortfolio && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPortfolio(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-secondary rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-8 py-4 bg-primary shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-white/30">
                    <img src={selectedPortfolio.image} alt={selectedPortfolio.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-secondary leading-none">{selectedPortfolio.name}</h2>
                    <p className="text-secondary/70 font-bold text-xs">Portfolio</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPortfolio(null)}
                  className="p-2 text-secondary/60 hover:text-secondary hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main image */}
              <div className="relative flex-1 flex items-center justify-center bg-black overflow-hidden" style={{ minHeight: '300px', maxHeight: '60vh' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={portfolioImageIndex}
                    src={selectedPortfolio.portfolioImages[portfolioImageIndex]}
                    alt={`${selectedPortfolio.name} portfolio ${portfolioImageIndex + 1}`}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.3 }}
                    className="max-h-full max-w-full object-contain"
                  />
                </AnimatePresence>

                {/* Prev button */}
                {selectedPortfolio.portfolioImages.length > 1 && (
                  <button
                    onClick={() => setPortfolioImageIndex(i => (i - 1 + selectedPortfolio.portfolioImages.length) % selectedPortfolio.portfolioImages.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors z-20"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}

                {/* Next button */}
                {selectedPortfolio.portfolioImages.length > 1 && (
                  <button
                    onClick={() => setPortfolioImageIndex(i => (i + 1) % selectedPortfolio.portfolioImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors z-20"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}

                {/* Counter */}
                <div className="absolute bottom-3 right-4 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                  {portfolioImageIndex + 1} / {selectedPortfolio.portfolioImages.length}
                </div>
              </div>

              {/* Thumbnails */}
              {selectedPortfolio.portfolioImages.length > 1 && (
                <div className="flex gap-2 p-4 bg-secondary/80 overflow-x-auto shrink-0">
                  {selectedPortfolio.portfolioImages.map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setPortfolioImageIndex(idx)}
                      className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        idx === portfolioImageIndex ? 'border-primary scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`thumb ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProfile(null)}
              className="absolute inset-0 bg-secondary/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Modal Header - Compact 60px version */}
              <div className="h-[60px] bg-primary px-8 flex items-center justify-between relative shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md border-2 border-white">
                    <img 
                      src={selectedProfile.image} 
                      alt={selectedProfile.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-secondary leading-none">{selectedProfile.name}</h2>
                    <p className="text-secondary/80 font-bold text-xs">{selectedProfile.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setSelectedProfile(null)}
                    className="p-2 text-secondary/60 hover:text-secondary hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex border-b border-slate-100 bg-slate-50/50 px-4">
                {[
                  { id: 'summary', label: 'Summary' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'academic', label: 'Academic' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-6 py-4 text-xs font-black uppercase tracking-widest transition-all relative ${
                      activeTab === tab.id ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Modal Content */}
              <div className="overflow-y-auto flex-1 p-8 lg:p-10 custom-scrollbar bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'summary' && (
                      <div className="space-y-8">
                        <div className="space-y-4">
                          <h4 className="text-primary font-black uppercase tracking-widest text-[10px] flex items-center gap-3">
                            <div className="w-6 h-[2px] bg-primary"></div> Professional Summary
                          </h4>
                          <p className="text-lg text-slate-600 leading-relaxed font-medium">
                            {selectedProfile.fullProfile.summary}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                              <Phone className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">Phone</p>
                              <p className="text-sm font-black text-secondary">{selectedProfile.fullProfile.contact.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                              <Mail className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">Email</p>
                              <p className="text-sm font-black text-secondary">{selectedProfile.fullProfile.contact.email}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'experience' && (
                      <div className="space-y-6">
                        <h4 className="text-primary font-black uppercase tracking-widest text-[10px] flex items-center gap-3">
                          <div className="w-6 h-[2px] bg-primary"></div> Professional Journey
                        </h4>
                        <div className="space-y-6">
                          {selectedProfile.fullProfile.experience.map((exp: any, idx: number) => (
                            <div key={idx} className="relative pl-6 border-l-2 border-slate-100 group">
                              <div className="absolute top-0 left-[-7px] w-3 h-3 bg-primary rounded-full group-hover:scale-125 transition-transform"></div>
                              <p className="text-primary font-black text-[9px] uppercase tracking-widest mb-1">{exp.period}</p>
                              <h5 className="text-base font-black text-secondary leading-tight">{exp.role}</h5>
                              <p className="text-secondary/60 text-xs font-bold mb-2">{exp.company}</p>
                              <p className="text-slate-500 text-sm leading-relaxed">{exp.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'academic' && (
                      <div className="space-y-6">
                        <h4 className="text-primary font-black uppercase tracking-widest text-[10px] flex items-center gap-3">
                          <div className="w-6 h-[2px] bg-primary"></div> Academic Excellence
                        </h4>
                        <div className="grid grid-cols-1 gap-4">
                          {selectedProfile.fullProfile.education.map((edu: any, idx: number) => (
                            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-primary/30 transition-colors">
                              <h5 className="text-base font-black text-secondary mb-1 leading-tight">{edu.degree}</h5>
                              <p className="text-primary font-bold text-xs mb-2">{edu.institution}</p>
                              <p className="text-[11px] text-slate-500 font-medium leading-relaxed italic">{edu.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="bg-slate-50 p-8 border-t border-slate-100 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3 text-slate-400 font-bold text-xs uppercase tracking-widest">
                  <Globe className="w-4 h-4" /> Global Agri-Expertise
                </div>
                <button
                  onClick={() => setSelectedProfile(null)}
                  className="bg-secondary text-white px-8 py-3 rounded-full font-black text-sm hover:scale-105 transition-all shadow-lg"
                >
                  Close Profile
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="py-20 bg-background-light min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-4xl lg:text-6xl font-black text-secondary mb-8">Let's Grow Together</h1>
            <p className="text-xl text-slate-600 mb-12">
              Have questions about our technology or want to see a live demo? Our team is ready to help you transform your farm.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-secondary">Email Us</h4>
                  <p className="text-slate-500">info@ranksagritech.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-secondary">Call Us</h4>
                  <p className="text-slate-500">+256 781077760</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-secondary">Visit Us</h4>
                  <p className="text-slate-500">96 Pomeroy Street London SE14 5BT</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-100">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Message Sent!</h3>
                <p className="text-slate-500 mb-8">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-primary font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    placeholder="Tell us about your farm..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-8 py-4 bg-primary border-2 border-primary/20 text-secondary font-black uppercase tracking-tighter text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InitiativePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const raised = 1250;
  const goal = 5000;
  const percentage = (raised / goal) * 100;

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  useEffect(() => {
    if (isModalOpen) {
      const initButton = () => {
        const container = document.getElementById("paypal-container-initiative");
        if (container && (window as any).paypal) {
          container.innerHTML = '';
          (window as any).paypal.HostedButtons({
            hostedButtonId: "88PJKK2AWBQMQ",
          }).render("#paypal-container-initiative");
        } else {
          setTimeout(initButton, 100);
        }
      };
      initButton();
    }
  }, [isModalOpen]);

  const plans = [
    {
      name: "Ranks Green Yield",
      price: "£150",
      monthlyReturn: "5%",
      description: "A beginner-friendly plan for supporters who want to back sustainable agriculture.",
      supports: [
        "Eco-friendly farming and water-efficient irrigation",
        "Climate-resilient infrastructure",
        "Farmer training programs"
      ],
      benefits: [
        "5% monthly interest",
        "Quarterly farm performance updates",
        "Early access to new projects"
      ],
      recommended: false,
      gradient: "from-emerald-500/10 to-green-600/5",
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-600",
      borderHover: "hover:border-emerald-400"
    },
    {
      name: "Ranks Smart Harvest",
      price: "£250",
      monthlyReturn: "7%",
      description: "A balanced plan combining sustainability with modern agritech innovation.",
      supports: [
        "IoT-enabled crop monitoring",
        "Precision agriculture tools",
        "Smart irrigation systems",
        "Farmer training and consultancy"
      ],
      benefits: [
        "7% monthly interest",
        "Priority access to new investment rounds",
        "Invitations to farm tech demos",
        "Quarterly reports"
      ],
      recommended: true,
      gradient: "from-primary/20 to-emerald-500/10",
      iconBg: "bg-primary/20",
      iconColor: "text-secondary",
      borderHover: "hover:border-primary"
    },
    {
      name: "Ranks Harvest Max",
      price: "£350",
      monthlyReturn: "10%",
      description: "Premium plan for investors who want maximum impact and maximum returns.",
      supports: [
        "High-growth agritech pilot projects",
        "Smart livestock solutions",
        "Climate resilience programs",
        "Tech-integrated land planning"
      ],
      benefits: [
        "10% monthly interest",
        "VIP investor updates",
        "Early access to expansions",
        "Annual investor package"
      ],
      recommended: false,
      gradient: "from-teal-500/10 to-cyan-600/5",
      iconBg: "bg-teal-500/10",
      iconColor: "text-teal-600",
      borderHover: "hover:border-teal-400"
    }
  ];

  return (
    <div className="bg-white">
      {/* ========== RANKS INVEST SECTION ========== */}
      <section id="invest" className="py-24 lg:py-32 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-primary/5" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-sm mb-6">
              <TrendingUp className="w-4 h-4" />
              <span>Investment Opportunities</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-secondary mb-6 leading-tight">
              Ranks AgriTech <span className="text-primary">Share Plans</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Invest in a company equipping farmers and agribusinesses with AI, IoT, and data-driven tools to optimize productivity, resource efficiency, and profitability across Uganda.
            </p>
          </motion.div>

          {/* Investment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`relative bg-gradient-to-br ${plan.gradient} backdrop-blur-sm rounded-3xl border ${
                  plan.recommended
                    ? 'border-primary shadow-2xl shadow-primary/20 md:scale-105 md:z-10'
                    : 'border-slate-200 shadow-lg'
                } ${plan.borderHover} transition-all duration-300 flex flex-col overflow-hidden`}
              >
                {/* Recommended Badge */}
                {plan.recommended && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-primary text-secondary font-black text-xs uppercase tracking-wider px-6 py-2 rounded-bl-2xl shadow-lg">
                      ⭐ Recommended
                    </div>
                  </div>
                )}

                <div className="p-8 lg:p-10 flex flex-col flex-1">
                  {/* Icon & Name */}
                  <div className={`w-14 h-14 ${plan.iconBg} rounded-2xl flex items-center justify-center mb-6`}>
                    <Sprout className={`w-7 h-7 ${plan.iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-black text-secondary mb-2">{plan.name}</h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-black text-secondary">{plan.price}</span>
                  </div>
                  <p className="text-primary font-bold text-sm mb-6">
                    {plan.monthlyReturn} monthly return
                  </p>

                  <p className="text-slate-600 text-sm leading-relaxed mb-8">{plan.description}</p>

                  {/* Supports */}
                  <div className="mb-6">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Supports</p>
                    <div className="space-y-2">
                      {plan.supports.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-8">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Benefits</p>
                    <div className="space-y-2">
                      {plan.benefits.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-slate-600">
                          <Zap className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-auto">
                    <a
                      href={`mailto:info@ranksagritech.com?subject=Inquiry about ${plan.name}`}
                      className={`w-full py-4 rounded-2xl font-black uppercase tracking-tighter text-base transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] text-center block ${
                        plan.recommended
                          ? 'bg-primary text-secondary shadow-primary/30'
                          : 'bg-secondary text-white shadow-secondary/20'
                      }`}
                    >
                      CONTACT OUR TEAM
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200 shadow-sm">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-bold text-slate-600">Your investment is backed by real agricultural assets and infrastructure</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== SUPPORT A FARMER SECTION ========== */}
      <section id="support" className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-sm">
              <Heart className="w-4 h-4" />
              <span>Support a Farmer Initiative</span>
            </div>

            {/* Title */}
            <h2 className="text-4xl lg:text-6xl font-black text-secondary leading-tight">
              Help Farmers <span className="text-primary">Grow</span> and Thrive
            </h2>

            {/* Extended description */}
            <div className="max-w-3xl mx-auto space-y-6">
              <p className="text-xl text-slate-600 leading-relaxed">
                Across Uganda and East Africa, smallholder farmers are the backbone of food security — yet many lack access to modern tools, quality seeds, and expert guidance. Our <strong>Support a Farmer</strong> initiative bridges this gap by channelling your contributions directly into the hands of those who need it most.
              </p>
              <p className="text-lg text-slate-500 leading-relaxed">
                Every donation funds free technical farming advisory services, subsidized drought-resistant seeds, hands-on training in precision agriculture techniques, and access to IoT-powered monitoring tools. Together, we're building a future where no farmer is left behind.
              </p>
            </div>


            {/* Impact Cards */}
            <div className="space-y-6 pt-4">
              <h3 className="text-2xl font-bold text-secondary">Your Impact:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    amount: "£5",
                    desc: "Provides essential drought-resistant seeds to a farming family, enough to plant an entire growing season.",
                    icon: <Sprout className="w-6 h-6 text-primary" />
                  },
                  {
                    amount: "£10",
                    desc: "Covers a full cycle of technical farming advisory and soil health analysis for one farmer.",
                    icon: <BookOpen className="w-6 h-6 text-primary" />
                  },
                  {
                    amount: "£25",
                    desc: "Delivers tools, training materials, and hands-on precision agriculture workshops for an entire farming family.",
                    icon: <GraduationCap className="w-6 h-6 text-primary" />
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-primary/30 hover:shadow-lg transition-all text-center group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <p className="text-3xl font-black text-primary mb-3">{item.amount}</p>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* How it works */}
            <div className="pt-8">
              <h3 className="text-2xl font-bold text-secondary mb-8">How Your Contribution Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { step: "01", title: "You Donate", desc: "Make a secure contribution through PayPal" },
                  { step: "02", title: "We Distribute", desc: "Funds are directed to verified farming communities" },
                  { step: "03", title: "Farmers Grow", desc: "Farmers receive seeds, tools, and expert advisory" },
                  { step: "04", title: "Impact Reported", desc: "Transparent quarterly updates on your impact" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary font-black text-sm mx-auto mb-4">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-secondary mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-8 max-w-md mx-auto">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-primary text-secondary px-8 py-5 rounded-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_10px_30px_rgba(156,231,1,0.3)] hover:shadow-[0_15px_40px_rgba(156,231,1,0.5)] flex items-center justify-center gap-3"
              >
                <Heart className="w-6 h-6" fill="currentColor" />
                Support a Farmer Now
              </button>
              <p className="mt-4 text-sm text-slate-500 font-medium">
                Join our mission to transform agriculture across Africa. Every contribution makes a real difference.
              </p>
            </div>
          </motion.div>

          {/* Donation Modal */}
          <AnimatePresence>
            {isModalOpen && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsModalOpen(false)}
                  className="absolute inset-0 bg-secondary/80 backdrop-blur-md"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
                >
                  <div className="bg-primary p-6 text-center relative shrink-0">
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="absolute top-4 right-4 p-2 text-secondary/60 hover:text-secondary hover:bg-white/20 rounded-full transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                    <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-full mb-3">
                      <Heart className="w-6 h-6 text-secondary" fill="currentColor" />
                    </div>
                    <h3 className="text-2xl font-black text-secondary">Complete Your Donation</h3>
                    <p className="text-secondary/80 font-bold text-sm mt-1">Empowering farmers, one seed at a time.</p>
                  </div>

                  <div className="overflow-y-auto flex-1 p-8 space-y-6 custom-scrollbar">
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 italic text-slate-600 text-center">
                      "Your contribution goes directly towards providing technical farming advice and subsidized seeds to farmers in need."
                    </div>

                    <div className="min-h-[150px] flex flex-col items-center justify-center space-y-4">
                      <div id="paypal-container-initiative" className="w-full"></div>
                      <p className="text-xs text-slate-400 font-medium tracking-wide flex items-center gap-2">
                        <Shield className="w-3 h-3" />
                        SECURE PAYPAL CHECKOUT
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-center shrink-0">
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="text-slate-500 font-bold text-sm hover:text-secondary transition-colors"
                    >
                      Cancel and Return
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

// --- Main App ---

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 bg-primary text-secondary p-4 rounded-full shadow-2xl hover:bg-primary/90 transition-all group no-print"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}


function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Moses Okello",
      role: "Rice Farmer, Bukedea, UGANDA",
      quote: "The IoT sensors from Ranks have revolutionized our irrigation in Bukedea. We no longer guess when to water, and our paddy yields have nearly doubled.",
      bgImage: "/images/smart_irrigation_and_water_management.jpg"
    },
    {
      name: "Fatuma Nabirye",
      role: "Maize and Poultry Farmer, Iganga, UGANDA",
      quote: "Precision agriculture was just a word to me until Ranks AgriTech arrived. Now, I use data to manage my soil fertility, and my maize quality is the best in the market.",
      bgImage: "/images/Gallery_2.jpeg"
    },
    {
      name: "David Ochieng",
      role: "Dairy Farmer, Kiruhura, UGANDA",
      quote: "The real-time monitoring tools have given me peace of mind. Keeping track of my herd's health and milk production data has made my farm significantly more profitable.",
      bgImage: "/images/Livestock_Farm_Management_Systems.jpg"
    },
    {
      name: "Grace Akello",
      role: "Horticulture Collective Leader, Gulu, UGANDA",
      quote: "Ranks transformed our cooperative. Their training on climate-resilient farming helped us survive the last drought while others struggled. They are truly partners in our growth.",
      bgImage: "/images/Gardening_and_Landscaping.jpeg"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[600px] w-full overflow-hidden flex items-center justify-center bg-secondary">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <img
            src={testimonials[currentIndex].bgImage}
            alt="Customer Testimonial Background"
            className="w-full h-full object-cover"
          />
          {/* Color Overlay - Using Primary/Secondary brand colors */}
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-secondary/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pt-12 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black mb-16 text-secondary"
        >
          What farmers Say
        </motion.h2>

        <div className="max-w-4xl mx-auto px-12 md:px-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-8"
            >
              <p className="text-xl md:text-3xl font-medium italic leading-relaxed text-slate-100">
                "{testimonials[currentIndex].quote}"
              </p>
              <div className="tracking-widest uppercase text-sm font-black text-secondary/90">
                {testimonials[currentIndex].name}, <span className="font-medium text-slate-200">{testimonials[currentIndex].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-secondary transition-colors z-20"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-10 h-10" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-secondary transition-colors z-20"
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-10 h-10" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentIndex ? 'bg-secondary w-8' : 'bg-white/50 hover:bg-white'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/initiative" element={<InitiativePage />} />
            <Route path="/membership" element={<Navigate to="/initiative" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/training-courses" element={<ShortCoursesPage />} />
            <Route path="/courses/:courseId" element={<CourseDetailPage />} />
            <Route path="/courses" element={<ShortCoursesPage />} />
          </Routes>
        </main>

        {/* Global CTA - only on non-contact pages */}
        <ConditionalCTA />

        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
}

function ConditionalCTA() {
  const location = useLocation();
  if (location.pathname === '/contact') return null;

  return (
    <section className="py-20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="bg-primary rounded-[2.5rem] p-12 lg:p-20 flex flex-col items-center text-center gap-8 shadow-2xl shadow-primary/40"
        >
          <h2 className="text-secondary text-4xl lg:text-6xl font-black max-w-3xl leading-tight">
            Ready to transform your agricultural practices?
          </h2>
          <p className="text-secondary/80 text-xl max-w-2xl font-medium">
            Join hundreds of forward-thinking farms already using Ranks AgriTech solutions.
          </p>
          <Link to="/contact" className="px-12 py-6 bg-secondary border-2 border-secondary/20 text-white font-black uppercase tracking-tighter text-xl hover:bg-secondary/90 transition-all shadow-2xl shadow-secondary/20">
            Contact Us Today
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
