import React from 'react';
import { motion } from 'framer-motion';
import { 
  Car, Wrench, ShieldCheck, Clock, 
  ChevronRight, Star, MapPin, Phone, ArrowRight 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFirebase } from '../context/firebase';

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// --- COMPONENTS ---

const Navbar = () => {
  const navigate=useNavigate();

  return(
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    className="fixed w-full z-50 px-6 py-4 bg-slate-950/80 backdrop-blur-lg border-b border-white/5"
  >
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2 rounded-lg">
          <Car className="text-white w-6 h-6" />
        </div>
        <span className="text-2xl font-black tracking-tighter text-white">
          PARTH <span className="text-cyan-400">AUTOCONSULTING</span>
        </span>
      </div>

      {/* Links (Hidden on mobile for simplicity) */}
      <div className="hidden md:flex gap-8 text-slate-300 font-medium text-sm">
        <a href="#" className="hover:text-cyan-400 transition">Services</a>
        <a href="#" className="hover:text-cyan-400 transition">About Us</a>
        <a href="#" className="hover:text-cyan-400 transition">Reviews</a>
      </div>

      {/* CTA Button */}
      <button onClick={()=>navigate('/regveh')} className="bg-white text-slate-950 px-6 py-2 rounded-full font-bold text-sm hover:bg-cyan-50 transition transform hover:scale-105">
        Book Appointment
      </button>
    </div>
  </motion.nav>
);
}

const HeroSection = () => {
           const navigate=useNavigate()
  const firebase = useFirebase();
  return(
  <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-950">
    {/* Background Glow Effects */}
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px]" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />

    <div className="container mx-auto px-6 relative z-10 text-center">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={fadeInUp} className="inline-block mb-4 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10">
          <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">
            The #1 Garage in Gujarat
          </span>
        </motion.div>
        
        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
          Precision Care for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Premium Machines.
          </span>
        </motion.h1>

        <motion.p variants={fadeInUp} className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          From routine maintenance to complex engine diagnostics. We bring dealership-quality service at honest prices. Experience the difference with Parth AutoConsulting.
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button onClick={()=>{
           navigate('/regveh') 
          }} className="group relative px-8 py-4 bg-cyan-500 text-slate-950 font-bold text-lg rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center gap-2">
              Book Your Service <ArrowRight size={20} />
            </span>
          </button>
        {firebase?.admin &&
            <button onClick={()=>{
              navigate('/menu')
            }} className="px-8 py-4 bg-slate-900 border border-slate-700 text-white font-bold text-lg rounded-xl hover:bg-slate-800 transition">
            View Service Menu
          </button>
        }
        </motion.div>
      </motion.div>
    </div>
  </section>
)};

const ServiceCard = ({ icon: Icon, title, desc }) => (
  <motion.div 
    variants={fadeInUp}
    whileHover={{ y: -10 }}
    className="p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all group"
  >
    <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors">
      <Icon className="text-cyan-400 group-hover:text-slate-950 w-7 h-7 transition-colors" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const FeaturesSection = () => (
  <section className="py-24 bg-slate-950">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-4">Our Core Services</h2>
          <p className="text-slate-400 max-w-lg">Everything your car needs to run smoothly. We use original parts and advanced diagnostic tools.</p>
        </div>
        <button className="text-cyan-400 font-bold flex items-center gap-2 hover:gap-4 transition-all">
          See All Services <ArrowRight size={18} />
        </button>
      </div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <ServiceCard 
          icon={Wrench} 
          title="General Repair" 
          desc="Complete engine overhaul, suspension work, and mechanical repairs for all major car brands." 
        />
        <ServiceCard 
          icon={ShieldCheck} 
          title="Periodic Maintenance" 
          desc="Oil changes, filter replacements, and 50-point safety checks to keep your warranty intact." 
        />
        <ServiceCard 
          icon={Car} 
          title="Denting & Painting" 
          desc="State-of-the-art paint booth and precision dent removal to make your car look brand new." 
        />
      </motion.div>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="py-20 border-y border-slate-900 bg-slate-900/50">
    <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      {[
        { num: "15+", label: "Years Experience" },
        { num: "5k+", label: "Cars Serviced" },
        { num: "100%", label: "Client Satisfaction" },
        { num: "24/7", label: "Support Available" },
      ].map((stat, idx) => (
        <div key={idx}>
          <h4 className="text-4xl md:text-5xl font-black text-white mb-2">{stat.num}</h4>
          <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Car className="text-cyan-500 w-6 h-6" />
            <span className="text-2xl font-black text-white">PARTH AUTOCONSULTING</span>
          </div>
          <p className="text-slate-400 max-w-sm mb-6">
            Your trusted partner for automobile care. We combine modern technology with traditional mechanic expertise.
          </p>
          <div className="flex gap-4">
            {/* Social Placeholders */}
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white hover:bg-cyan-500 transition cursor-pointer">IG</div>
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white hover:bg-cyan-500 transition cursor-pointer">FB</div>
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white hover:bg-cyan-500 transition cursor-pointer">TW</div>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin className="text-cyan-500 shrink-0" size={20} />
              <span>123 Garage Lane, Auto City,<br />Gujarat, India 380001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-cyan-500 shrink-0" size={20} />
              <span>+91 987 654 3210</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="text-cyan-500 shrink-0" size={20} />
              <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-600 text-sm">© 2023 Parth AutoConsulting. All rights reserved.</p>
        <p className="text-slate-600 text-sm flex gap-6">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </p>
      </div>
    </div>
  </footer>
);

export default function HomePage() {
  const navigate=useNavigate();
  
  return (
    <div className="bg-slate-950 min-h-screen font-sans selection:bg-cyan-500/30">
      <Navbar  />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      {/* You can add a Testimonial Section here later */}
      <Footer />
    </div>
  );
}