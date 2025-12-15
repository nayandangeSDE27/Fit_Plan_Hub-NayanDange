import { useEffect, useState } from 'react';
import { CheckCircle, Calendar, Lock, Shield } from 'lucide-react';
import apiService from '../services/api';
import Button from '../components/Button';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import Badge  from '../components/Badge';
// import { Badge } from '../components/Badge';
const PlanDetails = ({ planId, user, onSubscribeSuccess, setView }) => {
  const [plan, setPlan] = useState(null);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    apiService.getPlanById(planId).then(setPlan);
    if (user?.subscriptions?.includes(planId)) {
      setSubscribed(true);
    }
  }, [planId, user]);

  const handleSubscribe = async () => {
    if (!user) {
      setView('login');
      return;
    }
    setSubscribing(true);
    await apiService.subscribe(user.id, planId);
    setSubscribed(true);
    setSubscribing(false);
    onSubscribeSuccess(); 
  };

  if (!plan) return <LoadingSpinner />;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button onClick={() => setView(user?.role === 'trainer' ? 'dashboard' : 'feed')} variant="ghost" className="mb-6 pl-0">
        ← Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-2xl shadow-black/50 border border-[#44382e]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f1c18] to-transparent z-10"></div>
            <img src={`https://source.unsplash.com/random/800x600?crossfit,${plan.id}`} className="w-full h-full object-cover" />
            <div className="absolute bottom-8 left-8 z-20">
               <Badge color="orange" className="mb-2">{plan.difficulty}</Badge>
               <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic">{plan.title}</h1>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4 uppercase">Program Overview</h3>
            <p className="text-gray-300 leading-relaxed text-lg">{plan.description}</p>
          </div>

          <Card className="p-0 overflow-hidden">
             <div className="p-6 border-b border-[#44382e]">
               <h3 className="text-xl font-bold text-white uppercase flex items-center gap-2">
                 <Calendar className="text-[#f5a623]" /> Daily Schedule
               </h3>
             </div>
             <div className="divide-y divide-[#44382e]">
               {[1, 2, 3, 4, 5].map(day => (
                 <div key={day} className={`p-4 flex items-center gap-4 ${!subscribed && day > 2 ? 'opacity-50 blur-[1px]' : ''}`}>
                   <div className="bg-[#332a22] text-[#f5a623] w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg border border-[#44382e]">
                     {day}
                   </div>
                   <div className="flex-1">
                     <p className="font-bold text-white">
                        {subscribed || day <= 2 ? (day % 2 === 0 ? "Lower Body Strength" : "Upper Body Power") : "Locked Content"}
                     </p>
                     <p className="text-xs text-gray-500 uppercase">{subscribed || day <= 2 ? "45 Mins • High Intensity" : "Premium Member Access Only"}</p>
                   </div>
                   {(!subscribed && day > 2) && <Lock className="text-[#f5a623]" />}
                   {(subscribed || day <= 2) && <div className="text-green-500"><CheckCircle size={18} /></div>}
                 </div>
               ))}
               {!subscribed && (
                 <div className="p-8 text-center bg-[#f5a623]/5">
                    <p className="text-[#f5a623] font-bold mb-2">Unlock the full {plan.duration}-day program</p>
                    <p className="text-gray-400 text-sm">Join {plan.subscribers || 0} others on this journey</p>
                 </div>
               )}
             </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24 border-[#f5a623]/50">
             <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#44382e]">
               <div className="w-16 h-16 rounded-full bg-gray-600 overflow-hidden">
                 <img src={`https://source.unsplash.com/random/100x100?man,${plan.trainerId}`} className="w-full h-full object-cover" />
               </div>
               <div>
                 <p className="text-xs text-gray-400 uppercase">Trainer</p>
                 <p className="text-lg font-bold text-white">{plan.trainerName}</p>
               </div>
             </div>
             
             <div className="flex justify-between items-end mb-6">
                <div>
                   <p className="text-gray-400 text-sm line-through decoration-red-500">$99.99</p>
                   <p className="text-4xl font-black text-white">${plan.price}</p>
                </div>
                <div className="text-right">
                  <Badge color="green">One-time payment</Badge>
                </div>
             </div>

             {subscribed ? (
               <div className="bg-green-500/20 border border-green-500/50 p-4 rounded-lg text-center">
                 <p className="text-green-400 font-bold flex items-center justify-center gap-2"><CheckCircle /> Active Plan</p>
               </div>
             ) : (
               <Button onClick={handleSubscribe} className="w-full py-4 text-lg animate-pulse hover:animate-none" disabled={subscribing}>
                 {subscribing ? 'Processing...' : 'Start Now'}
               </Button>
             )}
             
             <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-2">
               <Shield size={12} /> Secure Payment Processing
             </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default PlanDetails;