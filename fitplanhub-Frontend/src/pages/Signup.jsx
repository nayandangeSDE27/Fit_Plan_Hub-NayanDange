import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
const Signup = ({ setView }) => {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(formData);
    } catch (err) {
      alert('Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
      <div className="max-w-lg w-full relative z-10">
        <Card className="p-8 border-[#f5a623]/30">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-white italic uppercase">Start Journey</h2>
            <p className="text-[#cccccc] mt-2">Choose your path</p>
          </div>
          <form onSubmit={handleSubmit}>
            <Input label="Full Name" type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <Input label="Email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <Input label="Password" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            
            <div className="mb-6">
              <label className="block text-xs font-bold text-[#f5a623] uppercase tracking-wider mb-2">I want to:</label>
              <div className="grid grid-cols-2 gap-4">
                <div 
                  onClick={() => setFormData({...formData, role: 'user'})}
                  className={`p-4 border rounded-lg cursor-pointer text-center transition-all duration-300 ${formData.role === 'user' ? 'border-[#f5a623] bg-[#f5a623]/10 text-white' : 'border-[#44382e] text-[#666] hover:border-[#666]'}`}
                >
                  <p className="font-bold uppercase">Train</p>
                </div>
                <div 
                  onClick={() => setFormData({...formData, role: 'trainer'})}
                  className={`p-4 border rounded-lg cursor-pointer text-center transition-all duration-300 ${formData.role === 'trainer' ? 'border-[#f5a623] bg-[#f5a623]/10 text-white' : 'border-[#44382e] text-[#666] hover:border-[#666]'}`}
                >
                  <p className="font-bold uppercase">Coach</p>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating Profile...' : 'Create Account'}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-[#cccccc]">Already a member? </span>
            <button onClick={() => setView('login')} className="text-[#f5a623] font-bold hover:underline uppercase">Login</button>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default Signup;