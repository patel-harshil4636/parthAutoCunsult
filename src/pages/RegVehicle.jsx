import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { Calendar, Car, User, Wrench, CheckCircle, Download, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useFirebase } from '../context/firebase';
import { Link } from 'react-router-dom';

// --- DATA: CARS & SERVICES ---
const CAR_DATABASE = {
  "Toyota": ["Corolla", "Camry", "Fortuner", "Innova", "Yaris"],
  "Honda": ["Civic", "City", "Amaze", "CR-V", "Accord"],
  "Hyundai": ["Creta", "Verna", "i20", "Tucson", "Venue"],
  "Ford": ["Mustang", "EcoSport", "Endeavour", "Figo"],
  "BMW": ["3 Series", "5 Series", "X1", "X5", "M4"]
};

const SERVICE_ISSUES = [
  "Routine Maintenance (Oil/Filter)",
  "Braking System (Pads/Rotors)",
  "Engine / Transmission Issues",
  "Electrical / Battery",
  "AC / Heating / Cooling",
  "Body Work / Denting",
  "Other (Describe below)"
];

// --- COMPONENTS ---

// 1. Header Component
const Header = () => (
  <nav className="w-full flex justify-between items-center p-6 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
        <Car className="text-white" size={24} />
      </div>
      <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
        AutoConsult<span className="text-slate-400 font-light">Pro</span>
      </h1>
    </div>
    <div className="hidden md:flex gap-6 text-slate-300 text-sm font-medium">
      <span className="hover:text-blue-400 cursor-pointer transition">Services</span>
      <span className="hover:text-blue-400 cursor-pointer transition">Track Status</span>
      <Link to={'/login'}>
      <span   className="text-blue-500 cursor-pointer">Login</span>
      </Link>
    </div>
  </nav>
);

// 2. Input Field Wrapper
const InputGroup = ({ label, icon: Icon, children }) => (
  <div className="flex flex-col gap-2 mb-4">
    <label className="text-slate-400 text-xs uppercase tracking-wider font-semibold flex items-center gap-2">
      {Icon && <Icon size={14} className="text-blue-500" />} {label}
    </label>
    {children}
  </div>
);

// 3. Main App Component
export default function RegVehicle() {
  const [step, setStep] = useState(1); // 1: Details, 2: Success
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '',
    make: '', model: '', year: '', plate: '',
    issue: '', description: '',
    dropOff: 'client-drop'
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Reset model if make changes
    if (name === 'make') {
      setFormData(prev => ({ ...prev, make: value, model: '' }));
    }
  };

  // Generate PDF Receipt
  const downloadReceipt = () => {
    const doc = new jsPDF();
    const margin = 20;
    
    // --- 1. HEADER ---
    doc.setFillColor(15, 23, 42); // Dark Blue Background
    doc.rect(0, 0, 210, 50, "F"); 
    
    doc.setTextColor(34, 211, 238); // Cyan Brand Name
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("PARTH AUTOCONSULTING", margin, 25);
    
    doc.setTextColor(255, 255, 255); // White Tagline
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Premium Garage Services | Gujarat's #1 Auto Care", margin, 35);

    // --- 2. DETAILS BODY ---
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("APPOINTMENT CONFIRMATION", margin, 70);
    
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);
    doc.text(`Booking Reference: #APT-${Math.floor(Math.random() * 100000)}`, margin, 78);
    
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, 82, 190, 82);

    // Print Rows Helper
    let yPos = 95; 
    const lineHeight = 9;
    
    const printRow = (label, value) => {
        doc.setTextColor(0, 0, 0);
        doc.setFont("helvetica", "bold");
        doc.text(`${label}:`, margin, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(`${value}`, margin + 50, yPos);
        yPos += lineHeight;
    };

    // Data
    printRow("Client Name", formData.name);
    printRow("Phone Number", formData.phone);
    printRow("Vehicle", `${formData.make} ${formData.model} (${formData.year})`);
    printRow("License Plate", formData.plate.toUpperCase());
    yPos += 5;
    printRow("Service Type", formData.issue);
    printRow("Date & Time", `${formData.date} at ${formData.time}`);
    printRow("Logistics", formData.dropOff === 'pickup' ? "Pickup Requested" : "Self Drop-off");

    // --- 3. THE "OFFICIAL GRANT" STAMP ---
    // This draws a red circular stamp at the bottom right
    
    const stampX = 160; // X Position (Right side)
    const stampY = 220; // Y Position (Bottom)

    // Set Stamp Color (Crimson Red)
    doc.setDrawColor(200, 0, 0); 
    doc.setTextColor(200, 0, 0);
    doc.setLineWidth(1);

    // 1. Draw Outer Circle
    doc.circle(stampX, stampY, 22, 'S'); // 'S' means Stroke (outline) only
    
    // 2. Draw Inner Circle (Double ring effect)
    doc.setLineWidth(0.5);
    doc.circle(stampX, stampY, 20, 'S');

    // 3. Add Text inside the Stamp
    doc.setFont("helvetica", "bold");
    
    // Top Curve Text (Simulated)
    doc.setFontSize(8);
    doc.text("PARTH AUTO-CONSULTING", stampX, stampY - 12, { align: "center" });

    // Center Big Text
    doc.setFontSize(12);
    doc.text("GRANTED", stampX, stampY + 2, { align: "center" }); // 0 degrees
    
    // Bottom Text
    doc.setFontSize(7);
    doc.text("OFFICIAL SEAL", stampX, stampY + 14, { align: "center" });

    // --- 4. FOOTER ---
    const pageHeight = doc.internal.pageSize.height;
    doc.setFillColor(240, 245, 255);
    doc.rect(0, pageHeight - 30, 210, 30, "F");
    
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(9);
    doc.text("• Please show this official receipt at the gate.", margin, pageHeight - 18);
    doc.text("• Arrive 10 minutes early.", margin, pageHeight - 12);
    
    doc.save(`ParthAuto_Receipt_${formData.name}.pdf`);
  };
  const firebase = useFirebase();
  const handleSubmit =async (e) => {
    e.preventDefault();
    
    // Here you would send data to Firebase
    const result =await firebase.addData(formData);
      setStep(2)

  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <Header />

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <AnimatePresence mode="wait">
          
          {/* --- STEP 1: BOOKING FORM --- */}
          {step === 1 && (
            <motion.div
              key="form"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.95 }}
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Left Column: Hero Text */}
              <div className="lg:col-span-1 space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  Expert Care for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                    Your Machine.
                  </span>
                </h2>
                <p className="text-slate-400 text-lg">
                  Submit your service request. Our team will call you promptly to schedule a convenient appointment.
                </p>
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex items-start gap-3">
                  <Phone className="text-blue-500 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-200">Quick Call-back</h4>
                    <p className="text-sm text-slate-500">We'll contact you within 2 hours to schedule.</p>
                  </div>
                </div>
              </div>

              {/* Right Column: The Form */}
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl shadow-blue-900/10">
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Section 1: Owner Info */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2">01. Owner Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InputGroup label="Full Name" icon={User}>
                        <input required name="name" onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="John Doe" />
                      </InputGroup>
                      <InputGroup label="Phone Number" icon={Phone}>
                        <input required name="phone" onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="+91 987 654 3210" />
                      </InputGroup>
                    </div>
                  </div>

                  {/* Section 2: Vehicle Info (Cascading) */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2">02. Vehicle Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InputGroup label="Car Make" icon={Car}>
                        <select name="make" onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-300">
                          <option value="">Select Company</option>
                          {Object.keys(CAR_DATABASE).map(make => <option key={make} value={make}>{make}</option>)}
                        </select>
                      </InputGroup>
                      <InputGroup label="Car Model" icon={Car}>
                        <select name="model" disabled={!formData.make} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-300 disabled:opacity-50">
                          <option value="">Select Model</option>
                          {formData.make && CAR_DATABASE[formData.make].map(model => <option key={model} value={model}>{model}</option>)}
                        </select>
                      </InputGroup>
                      <InputGroup label="Registration Plate" icon={MapPin}>
                        <input required name="plate" onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition uppercase" placeholder="GJ-01-XX-1234" />
                      </InputGroup>
                    </div>
                  </div>

                  {/* Section 3: Service & Description */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2">03. Service Details</h3>
                    <InputGroup label="Primary Issue" icon={Wrench}>
                      <select name="issue" onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-300">
                        {SERVICE_ISSUES.map(issue => <option key={issue} value={issue}>{issue}</option>)}
                      </select>
                    </InputGroup>
                    
                    {/* Added Description Input */}
                    <InputGroup label="Problem Description (Optional)" icon={MessageCircle}>
                      <textarea 
                        name="description" 
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition resize-none min-h-[120px]"
                        placeholder="Describe the problem in detail... (Optional)"
                        rows={4}
                      />
                      <p className="text-xs text-slate-500 mt-1">
                        Please provide any additional details about the issue. This helps our mechanics prepare for your service.
                      </p>
                    </InputGroup>

                    <InputGroup label="Drop-off Preferences" icon={MapPin}>
                       <div className="flex gap-4">
                          <label className="flex items-center gap-2 cursor-pointer">
                             <input type="radio" name="dropOff" value="client-drop" defaultChecked onChange={handleChange} className="accent-blue-500"/>
                             <span className="text-sm">I will drop it off</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                             <input type="radio" name="dropOff" value="pickup" onChange={handleChange} className="accent-blue-500"/>
                             <span className="text-sm">Request Pickup (+$15)</span>
                          </label>
                       </div>
                    </InputGroup>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all text-lg"
                  >
                    Submit Service Request
                  </motion.button>

                </form>
              </div>
            </motion.div>
          )}

          {/* --- STEP 2: SUCCESS & RECEIPT --- */}
          {step === 2 && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center space-y-6 py-20"
            >
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="text-green-500 w-12 h-12" />
              </div>
              <h2 className="text-4xl font-bold text-white">Request Submitted Successfully!</h2>
              
              <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 max-w-lg">
                <div className="flex items-start gap-3 mb-4">
                  <Phone className="text-blue-500 mt-1" size={24} />
                  <div className="text-left">
                    <h4 className="font-bold text-lg text-slate-100">Our Team Will Call You Shortly</h4>
                    <p className="text-slate-400 mt-2">
                      Thank you for your service request! Our expert team will contact you within <span className="text-blue-400 font-semibold">2 hours</span> at your provided number <span className="text-white">{formData.phone}</span> to:
                    </p>
                  </div>
                </div>
                
                <ul className="space-y-3 text-left ml-8 text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-500 w-5 h-5" />
                    <span>Discuss the issue in detail</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-500 w-5 h-5" />
                    <span>Provide a preliminary diagnosis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-500 w-5 h-5" />
                    <span>Schedule a convenient appointment time</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-500 w-5 h-5" />
                    <span>Give you a transparent cost estimate</span>
                  </li>
                </ul>
              </div>
              
              <p className="text-slate-400 max-w-md">
                Service request for <span className="text-blue-400 font-semibold">{formData.make} {formData.model}</span> has been logged.
                {formData.description && (
                  <span className="block mt-2 text-slate-300">
                    <strong>Note:</strong> Your description has been noted and will help our mechanics prepare.
                  </span>
                )}
              </p>
              
              <div className="flex gap-4 mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={downloadReceipt}
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg border border-slate-700 transition"
                >
                  <Download size={18} /> Download Receipt
                </motion.button>
                <button 
                  onClick={() => {
                    setStep(1);
                    setFormData({
                      name: '', phone: '', email: '',
                      make: '', model: '', year: '', plate: '',
                      issue: '', description: '',
                      dropOff: 'client-drop'
                    });
                  }}
                  className="px-6 py-3 text-slate-400 hover:text-white transition border border-slate-800 hover:border-slate-700 rounded-lg"
                >
                  New Service Request
                </button>
              </div>
              
              <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg max-w-lg">
                <p className="text-sm text-blue-300">
                  <strong>Pro Tip:</strong> Keep your phone handy! Our service advisor will call from <span className="text-white">(555) 123-4567</span> or a similar number.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}