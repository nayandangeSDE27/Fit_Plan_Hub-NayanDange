import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import Badge from '../components/Badge';
import { Dumbbell, Activity, Shield, User, Clock, UserPlus } from 'lucide-react';
const LandingPage = ({ setView, onPlanClick, plans }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f1c18] via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-6 leading-tight">
            Transform Your Body <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] to-[#ff9800]">Transform Your Life</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Elite training programs designed by world-class coaches. 
            Access premium content anywhere, anytime.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button onClick={() => setView('signup')} className="text-lg px-8 py-4">Get Started</Button>
            <Button onClick={() => document.getElementById('plans-preview').scrollIntoView({ behavior: 'smooth' })} variant="outline" className="text-lg px-8 py-4">View Plans</Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-[#44382e] bg-[#2b241c]">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Members', value: '10k+' },
            { label: 'Expert Trainers', value: '50+' },
            { label: 'Weekly Classes', value: '100+' },
            { label: 'Satisfaction', value: '99%' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <h3 className="text-4xl font-black text-[#f5a623] mb-2">{stat.value}</h3>
              <p className="text-gray-400 uppercase text-sm tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#1f1c18]">
        <div className="w-full max-w-[1600px] mx-auto px-6">
          <SectionHeader title="Why Choose FitZone" subtitle="Experience the difference of premium fitness coaching" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Dumbbell size={32} />, title: "Expert Coaching", desc: "Learn from certified professionals who have trained athletes." },
              { icon: <Activity size={32} />, title: "Progress Tracking", desc: "Advanced analytics to monitor your gains and improvements." },
              { icon: <Shield size={32} />, title: "Secure Access", desc: "Premium encrypted content delivery for subscribers only." },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 text-center group hover:-translate-y-2 transition-transform">
                <div className="bg-[#f5a623]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#f5a623] transition-colors duration-300">
                  <div className="text-[#f5a623] group-hover:text-black transition-colors duration-300">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section id="plans-preview" className="py-20 bg-[#2b241c]">
        <div className="w-full max-w-[1600px] mx-auto px-6">
          <SectionHeader title="Featured Programs" subtitle="Choose your path to greatness" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map(plan => (
              <Card key={plan.id} className="flex flex-col h-full group">
                <div className="relative h-48 bg-gray-800 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10"></div>
                  <img src={`https://source.unsplash.com/random/400x300?fitness,${plan.id}`} alt="Plan" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 z-20">
                    <Badge>{plan.difficulty}</Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                     <p className="text-[#f5a623] font-bold text-2xl drop-shadow-md">${plan.price}</p>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-black text-white uppercase italic mb-2">{plan.title}</h3>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                    <User size={14} /> <span>{plan.trainerName}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 text-xs font-bold uppercase tracking-wider mb-6">
                    <span className="flex items-center gap-1"><Clock size={12} /> {plan.duration} Days</span>
                    <span className="flex items-center gap-1"><UserPlus size={12} /> {plan.subscribers} Users</span>
                  </div>
                  <Button onClick={() => onPlanClick(plan.id)} variant="outline" className="w-full mt-auto group-hover:bg-[#f5a623] group-hover:text-black group-hover:border-[#f5a623]">
                    View Program
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default LandingPage;