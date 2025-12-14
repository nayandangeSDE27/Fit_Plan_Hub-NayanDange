import { THEME } from '../utils/theme';
const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false }) => {
  const base = "px-6 py-3 rounded-lg font-bold transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wide text-sm";
  const variants = {
    primary: `${THEME.accent} shadow-lg shadow-orange-900/20`,
    secondary: "bg-[#6b4f2a] text-white hover:bg-[#5a4223]",
    outline: "border-2 border-[#f5a623] text-[#f5a623] hover:bg-[#f5a623] hover:text-black",
    ghost: "text-[#cccccc] hover:text-white hover:bg-white/10",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      {children}
    </button>
  );
};
export default Button;