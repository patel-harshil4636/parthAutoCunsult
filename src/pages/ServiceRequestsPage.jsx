import { motion, AnimatePresence } from "framer-motion";
import { useFirebase } from "../context/firebase";
import React, { useState, useEffect } from "react";
import { 
  Car, Clock, CheckCircle, AlertCircle, Phone, MapPin, 
  Wrench, User, FileText, Mail, Calendar, Download, 
  ChevronRight, Filter, Search, Eye, MessageCircle 
} from "lucide-react";

/* ---------- UTILITY FUNCTIONS ---------- */

const isRequestComplete = (request) => {
  // Check if request has all essential information
  const essentialFields = ['name', 'phone', 'plate', 'make', 'model', 'issue'];
  return essentialFields.every(field => 
    request[field] && request[field].toString().trim() !== ''
  );
};

const formatTimeAgo = (timestamp) => {
  if (!timestamp) return "Just now";
  
  const now = new Date();
  const time = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const diffMs = now - time;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

/* ---------- DETAILS MODAL COMPONENT ---------- */
const RequestDetailsModal = ({ request, onClose }) => {
  if (!request) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center  p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800 rounded-2xl w- max-w-2xl max-h-[90vh] overflow-x-hidden w-full"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-white">Request Details</h3>
            <p className="text-sm text-slate-400 mt-1">
              ID: #{request.id?.substring(0, 8) || "N/A"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Info */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <User size={16} /> Customer Information
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500">Full Name</p>
                  <p className="text-white font-medium">{request.name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone Number</p>
                  <p className="text-white font-medium flex items-center gap-2">
                    <Phone size={16} /> {request.phone || "N/A"}
                  </p>
                </div>
                {request.email && (
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-white font-medium flex items-center gap-2">
                      <Mail size={16} /> {request.email}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Vehicle Info */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Car size={16} /> Vehicle Information
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500">Vehicle</p>
                  <p className="text-white font-medium">
                    {request.make} {request.model} {request.year ? `(${request.year})` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Registration Plate</p>
                  <p className="text-white font-medium uppercase">{request.plate || "N/A"}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Drop-off Method</p>
                  <p className="text-white font-medium flex items-center gap-2">
                    <MapPin size={16} />
                    {request.dropOff === "pickup" ? "Requested Pickup (+$15)" : "Customer Drop-off"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="mt-8 space-y-4">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Wrench size={16} /> Service Details
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500">Primary Issue</p>
                <p className="text-white font-medium">{request.issue || "N/A"}</p>
              </div>
              {request.description && (
                <div>
                  <p className="text-xs text-slate-500">Detailed Description</p>
                  <div className="mt-2 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                    <div className="flex items-start gap-3">
                      <MessageCircle size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                      <p className="text-white whitespace-pre-wrap">{request.description}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-slate-800 flex justify-between items-center">
          <div className="text-sm text-slate-400">
            Created: {request.createdAt ? formatTimeAgo(request.createdAt) : "Recently"}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.href = `tel:${request.phone}`}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition"
            >
              <Phone size={16} /> Call Customer
            </button>
            <button
              onClick={() => {
                // Generate receipt logic here
                alert("Receipt generation would be implemented here");
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg flex items-center gap-2 transition"
            >
              <Download size={16} /> Generate Receipt
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ---------- REQUEST CARD COMPONENT ---------- */
const RequestCard = ({ request, onViewDetails }) => {
  const isComplete = isRequestComplete(request);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={`bg-slate-900/50 border ${
        isComplete ? 'border-green-500/30' : 'border-yellow-500/30'
      } rounded-xl p-5 hover:shadow-lg hover:shadow-blue-900/10 transition-all cursor-pointer group`}
      onClick={() => onViewDetails(request)}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10   rounded-lg flex items-center justify-center ${
              isComplete ? 'bg-green-500/20' : 'bg-yellow-500/20'
            }`}>
              {isComplete ? (
                <CheckCircle className="text-green-500" size={20} />
              ) : (
                <AlertCircle className="text-yellow-500" size={20} />
              )}
            </div>
            <div>
              <h3 className="font-bold text-white group-hover:text-blue-400 transition">
                {request.name || "Unnamed Customer"}
              </h3>
              <p className="text-sm text-slate-400">
                {request.make} {request.model} • {request.plate}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isComplete 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {isComplete ? 'Complete' : 'Pending'}
          </span>
          {request.createdAt && (
            <span className="text-xs text-slate-500 mt-2">
              {formatTimeAgo(request.createdAt)}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Wrench size={16} className="text-slate-500 flex-shrink-0" />
          <span className="text-sm text-slate-300 truncate">
            {request.issue || "No issue specified"}
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <MapPin size={16} className="text-slate-500 flex-shrink-0" />
          <span className="text-sm text-slate-300">
            {request.dropOff === "pickup" ? "📍 Pickup Requested" : "🏢 Customer Drop-off"}
          </span>
        </div>

        {request.description && (
          <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
            <MessageCircle size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-slate-300 line-clamp-2">
              "{request.description}"
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-slate-500" />
          <span className="text-sm text-slate-400">{request.phone || "No phone"}</span>
        </div>
        <button className="text-sm text-blue-400 hover:text-blue-300 transition flex items-center gap-1 group-hover:gap-2">
          View Details <ChevronRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

/* ---------- MAIN PAGE ---------- */
const ServiceRequestsPage = () => {
  const firebase = useFirebase();
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all, pending, complete
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setIsLoading(true);
        const querySnapshot = await firebase.listAllReq();
        const fetchedRequests = [];
        querySnapshot.forEach((doc) => {
          fetchedRequests.push({ 
            id: doc.id, 
            ...doc.data(),
            createdAt: doc.data().createdAt || null
          });
        });
        
        // Sort by creation date (newest first)
        fetchedRequests.sort((a, b) => {
          const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
          const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
          return dateB - dateA;
        });
        
        setRequests(fetchedRequests);
      } catch (error) {
        console.error("Error fetching requests:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRequests();
  }, [firebase]);

  // Filter and search logic
  const filteredRequests = requests.filter(request => {
    // Filter by status
    const matchesFilter = filter === "all" ? true : 
      filter === "complete" ? isRequestComplete(request) : 
      !isRequestComplete(request);
    
    // Search by various fields
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery || 
      (request.name && request.name.toLowerCase().includes(searchLower)) ||
      (request.phone && request.phone.toLowerCase().includes(searchLower)) ||
      (request.plate && request.plate.toLowerCase().includes(searchLower)) ||
      (request.make && request.make.toLowerCase().includes(searchLower)) ||
      (request.model && request.model.toLowerCase().includes(searchLower)) ||
      (request.issue && request.issue.toLowerCase().includes(searchLower));
    
    return matchesFilter && matchesSearch;
  });

  const pendingRequests = requests.filter(r => !isRequestComplete(r));
  const completeRequests = requests.filter(r => isRequestComplete(r));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <nav className="sticky top-0 z-40 w-full flex justify-between items-center p-6 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <Car className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
              AutoConsult<span className="text-slate-400 font-light">Pro</span>
            </h1>
          </div>
          <div className="hidden md:flex gap-6 text-slate-300 text-sm font-medium">
            <span className="hover:text-blue-400 cursor-pointer transition">Dashboard</span>
            <span className="hover:text-blue-400 cursor-pointer transition">Calendar</span>
            <span className="text-blue-500 cursor-pointer">Service Requests</span>
          </div>
        </nav>

        <main className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Page Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2">Service Requests</h1>
            <p className="text-slate-400">
              Manage all customer service requests and track their status
            </p>
          </motion.header>

          {/* Stats & Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="text"
                  placeholder="Search by name, phone, plate, or issue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                />
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg flex-1 transition ${
                  filter === "all" 
                    ? "bg-blue-600 text-white" 
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}
              >
                All ({requests.length})
              </button>
              <button
                onClick={() => setFilter("pending")}
                className={`px-4 py-2 rounded-lg flex-1 transition ${
                  filter === "pending" 
                    ? "bg-yellow-600 text-white" 
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}
              >
                Pending ({pendingRequests.length})
              </button>
              <button
                onClick={() => setFilter("complete")}
                className={`px-4 py-2 rounded-lg flex-1 transition ${
                  filter === "complete" 
                    ? "bg-green-600 text-white" 
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}
              >
                Complete ({completeRequests.length})
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Requests</p>
                  <p className="text-2xl font-bold text-white mt-1">{requests.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="text-blue-500" size={24} />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Awaiting Action</p>
                  <p className="text-2xl font-bold text-yellow-400 mt-1">{pendingRequests.length}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="text-yellow-500" size={24} />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Ready for Pickup</p>
                  <p className="text-2xl font-bold text-green-400 mt-1">{completeRequests.length}</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-green-500" size={24} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Requests List */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-3">
                <Filter size={20} /> Filtered Requests ({filteredRequests.length})
              </h2>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-sm text-blue-400 hover:text-blue-300 transition"
                >
                  Clear Search
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="text-center py-16">
                <div className="inline-block w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-400 mt-4">Loading service requests...</p>
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center">
                <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {searchQuery ? "No matching requests" : "No service requests yet"}
                </h3>
                <p className="text-slate-400">
                  {searchQuery 
                    ? "Try adjusting your search terms"
                    : "New service requests will appear here"}
                </p>
              </div>
            ) : (
              <div className="grid lg:grid-cols-2 gap-6">
                <AnimatePresence>
                  {filteredRequests.map((request) => (
                    <RequestCard
                      key={request.id}
                      request={request}
                      onViewDetails={setSelectedRequest}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedRequest && (
          <RequestDetailsModal
            request={selectedRequest}
            onClose={() => setSelectedRequest(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceRequestsPage;