import { useState, useEffect } from "react";
import { THEME } from "./utils/theme";
import { AuthContext } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TrainerDashboard from "./pages/TrainerDashboard";    
import UserFeed from "./pages/UserFeed";
import PlanDetails from "./pages/PlanDetails";
import TrainerProfile from "./pages/TrainerProfile";
import Button from "./components/Button";
import LoadingSpinner from "./components/LoadingSpinner";
import apiService from "./services/api";
import { Dumbbell, LogOut, Menu, X } from "lucide-react";

const Navbar = ({ user, logout, setView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <nav className={`bg-[#1f1c18] border-b border-[#44382e] sticky top-0 z-50`}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView(user?.role === 'trainer' ? 'dashboard' : user ? 'feed' : 'landing')}>
          <div className="bg-[#f5a623] p-2 rounded transform rotate-3 group-hover:rotate-12 transition-transform duration-300">
            <Dumbbell className="text-black h-6 w-6" />
          </div>
          <span className="text-2xl font-black text-white tracking-tighter italic">FIT<span className="text-[#f5a623]">ZONE</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {user ? (
            <>
              {user.role === 'trainer' ? (
                <span onClick={() => setView('dashboard')} className="text-white hover:text-[#f5a623] cursor-pointer font-bold uppercase tracking-wide text-sm transition-colors">Dashboard</span>
              ) : (
                <span onClick={() => setView('feed')} className="text-white hover:text-[#f5a623] cursor-pointer font-bold uppercase tracking-wide text-sm transition-colors">My Feed</span>
              )}
              <div className="flex items-center gap-4 pl-6 border-l border-[#44382e]">
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{user.name}</p>
                  <p className="text-[10px] text-[#f5a623] uppercase tracking-widest">{user.role}</p>
                </div>
                <Button variant="ghost" onClick={logout} className="!p-2 hover:bg-red-500/20 hover:text-red-400">
                  <LogOut size={18} />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex gap-4">
              <button onClick={() => setView('login')} className="text-white hover:text-[#f5a623] font-bold uppercase tracking-wide text-sm transition-colors">Login</button>
              <Button onClick={() => setView('signup')} className="!py-2 !px-6 text-xs">Join Now</Button>
            </div>
          )}
        </div>
        
        {/* Mobile Menu Toggle */}
        <div className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
           {mobileMenuOpen ? <X /> : <Menu />}
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2b241c] border-b border-[#44382e] p-4 absolute w-full animate-fade-in-down">
          {user ? (
             <div className="flex flex-col gap-4">
               <div className="pb-4 border-b border-[#44382e]">
                 <p className="text-white font-bold">{user.name}</p>
                 <p className="text-xs text-[#f5a623] uppercase">{user.role}</p>
               </div>
               <button onClick={() => { setView(user.role === 'trainer' ? 'dashboard' : 'feed'); setMobileMenuOpen(false); }} className="text-white text-left font-bold uppercase">Home</button>
               <button onClick={logout} className="text-red-400 text-left text-sm uppercase">Logout</button>
             </div>
          ) : (
            <div className="flex flex-col gap-4">
               <button onClick={() => { setView('login'); setMobileMenuOpen(false); }} className="text-white text-left font-bold uppercase">Login</button>
               <button onClick={() => { setView('signup'); setMobileMenuOpen(false); }} className="text-[#f5a623] text-left font-bold uppercase">Join Now</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('landing');
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [selectedTrainerId, setSelectedTrainerId] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Auth & Data Init
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        const userId = parseInt(token.split('-').pop());
        const foundUser = await apiService.getUser(userId);
        if (foundUser) setUser(foundUser);
      }
      const allPlans = await apiService.getPlans();
      setPlans(allPlans);
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    const res = await apiService.login(email, password);
    setUser(res.user);
    setCurrentView(res.user.role === 'trainer' ? 'dashboard' : 'feed');
  };

  const signup = async (data) => {
    const res = await apiService.signup(data);
    setUser(res.user);
    setCurrentView(res.user.role === 'trainer' ? 'dashboard' : 'feed');
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setUser(null);
    setCurrentView('landing');
  };

  const handlePlanClick = (id) => {
    setSelectedPlanId(id);
    setCurrentView('details');
    window.scrollTo(0, 0);
  };
  
  const handleTrainerClick = (id) => {
    setSelectedTrainerId(id);
    setCurrentView('trainerProfile');
    window.scrollTo(0, 0);
  };

  const refreshUser = async () => {
    if (user) {
      const updatedUser = await apiService.getUser(user.id);
      setUser(updatedUser);
    }
  };
  
  const handleFollowToggle = async (followerId, trainerId) => {
    const updatedUser = await apiService.toggleFollow(followerId, trainerId);
    setUser(updatedUser);
  };

  if (loading) return (
    <div className={`min-h-screen ${THEME.bg} flex items-center justify-center`}>
      <LoadingSpinner />
    </div>
  );

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      <div className={`min-h-screen ${THEME.bg} text-white font-sans selection:bg-[#f5a623] selection:text-black`}>
        <Navbar user={user} logout={logout} setView={setCurrentView} />
        
        <main className="animate-fade-in pb-12">
          {currentView === 'landing' && <LandingPage setView={setCurrentView} onPlanClick={handlePlanClick} plans={plans} />}
          {currentView === 'login' && <Login setView={setCurrentView} />}
          {currentView === 'signup' && <Signup setView={setCurrentView} />}
          
          {currentView === 'dashboard' && user?.role === 'trainer' && (
            <TrainerDashboard user={user} />
          )}
          
          {currentView === 'feed' && user?.role === 'user' && (
            <UserFeed user={user} setView={setCurrentView} onSelectPlan={handlePlanClick} onSelectTrainer={handleTrainerClick} />
          )}
          
          {currentView === 'details' && (
            <PlanDetails 
              planId={selectedPlanId} 
              user={user} 
              setView={setCurrentView}
              onSubscribeSuccess={refreshUser}
            />
          )}
          
          {currentView === 'trainerProfile' && (
            <TrainerProfile 
              trainerId={selectedTrainerId} 
              user={user} 
              setView={setCurrentView}
              onFollowToggle={handleFollowToggle}
            />
          )}

          {/* Fallbacks */}
          {(currentView === 'dashboard' && user?.role !== 'trainer') && <LandingPage setView={setCurrentView} onPlanClick={handlePlanClick} plans={plans} />}
          {(currentView === 'feed' && user?.role !== 'user') && <LandingPage setView={setCurrentView} onPlanClick={handlePlanClick} plans={plans} />}
        </main>
        
        <footer className="bg-black py-12 border-t border-[#44382e] text-center text-gray-500 text-sm">
          <div className="container mx-auto px-4">
             <div className="flex justify-center items-center gap-2 mb-4">
               <Dumbbell className="text-[#f5a623]" />
               <span className="text-xl font-black text-white italic">FIT<span className="text-[#f5a623]">ZONE</span></span>
             </div>
             <p className="mb-4">&copy; 2025 FitZone Premium Fitness. All rights reserved.</p>
             <div className="flex justify-center gap-6 text-[#f5a623]">
               <span className="cursor-pointer hover:text-white">Privacy</span>
               <span className="cursor-pointer hover:text-white">Terms</span>
               <span className="cursor-pointer hover:text-white">Contact</span>
             </div>
          </div>
        </footer>
      </div>
    </AuthContext.Provider>
  );
}