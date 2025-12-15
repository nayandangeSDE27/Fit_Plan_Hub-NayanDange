import { useEffect, useState } from 'react';
import { CheckCircle, TrendingUp, Activity } from 'lucide-react';
const UserFeed = ({ user, setView, onSelectPlan, onSelectTrainer }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const allPlans = await apiService.getPlans();
      setPlans(allPlans); 
      setLoading(false);
    };
    fetchData();
  }, []);

  // Filter plans from trainers the user follows or general recommendations
  const feedPlans = plans.filter(p => user.following.includes(p.trainerId) || !user.following.length || p.id % 2 === 0);
  const purchasedPlans = plans.filter(p => user.subscriptions.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase italic">Your Feed</h2>
          <p className="text-gray-400">Welcome back, {user.name}</p>
        </div>
      </div>

      {/* Active Subscriptions */}
      {purchasedPlans.length > 0 && (
        <section className="mb-12">
          <h3 className="text-lg font-bold text-[#f5a623] uppercase tracking-wider mb-4 flex items-center gap-2">
            <Activity /> Active Programs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchasedPlans.map(plan => (
              <Card key={plan.id} className="p-6 border-[#f5a623]/50 bg-gradient-to-br from-[#2b241c] to-[#1f1c18]">
                <div className="flex justify-between mb-4">
                  <h4 className="font-bold text-white text-lg">{plan.title}</h4>
                  <div className="bg-green-500/20 p-1 rounded-full text-green-500"><CheckCircle size={16} /></div>
                </div>
                <div className="w-full bg-[#111] rounded-full h-2 mb-2 overflow-hidden">
                  <div className="bg-[#f5a623] h-full rounded-full" style={{width: '45%'}}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-bold uppercase">
                  <span>Day 7 / {plan.duration}</span>
                  <span>45% Complete</span>
                </div>
                <Button className="w-full mt-6 text-sm" onClick={() => onSelectPlan(plan.id)}>Resume</Button>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Main Feed */}
      <section>
        <h3 className="text-lg font-bold text-[#f5a623] uppercase tracking-wider mb-4 flex items-center gap-2">
          <TrendingUp /> New & Trending
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedPlans.map(plan => (
            <Card key={plan.id} className="group">
              <div className="h-40 bg-gray-800 relative overflow-hidden">
                <img src={`https://source.unsplash.com/random/400x300?gym,${plan.id}`} alt="Plan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-80" />
                <div className="absolute top-3 left-3">
                  <Badge>{plan.difficulty}</Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-white text-lg uppercase group-hover:text-[#f5a623] transition-colors cursor-pointer" onClick={() => onSelectPlan(plan.id)}>{plan.title}</h4>
                   <span className="font-bold text-[#f5a623]">${plan.price}</span>
                </div>
                <div className="flex items-center gap-2 mb-4 cursor-pointer hover:text-white text-gray-400 transition-colors" onClick={() => onSelectTrainer(plan.trainerId)}>
                  <div className="w-6 h-6 rounded-full bg-gray-600 overflow-hidden">
                    <img src={`https://source.unsplash.com/random/100x100?face,${plan.trainerId}`} className="w-full h-full object-cover"/>
                  </div>
                  <span className="text-sm font-medium">{plan.trainerName}</span>
                </div>
                <Button variant="outline" className="w-full" onClick={() => onSelectPlan(plan.id)}>View Details</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
export default UserFeed;