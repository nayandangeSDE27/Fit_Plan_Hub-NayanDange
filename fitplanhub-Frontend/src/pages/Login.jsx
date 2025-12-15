import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
const Login = ({ setView }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(formData.email, formData.password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
      <div className="max-w-lg w-full relative z-10">
        <Card className="p-8 border-[#f5a623]/30">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-white italic uppercase">Member Access</h2>
            <p className="text-[#cccccc] mt-2">Enter the elite zone</p>
          </div>
          {error && <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-6 text-sm">{error}</div>}
          <form onSubmit={handleSubmit}>
            <Input label="Email Address" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <Input label="Password" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            <Button type="submit" className="w-full mt-4" disabled={loading}>
              {loading ? 'Authenticating...' : 'Enter Gym'}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-[#cccccc]">New here? </span>
            <button onClick={() => setView('signup')} className="text-[#f5a623] font-bold hover:underline uppercase">Join Now</button>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default Login;