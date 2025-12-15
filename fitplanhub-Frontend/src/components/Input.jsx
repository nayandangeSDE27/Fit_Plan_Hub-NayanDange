import { THEME } from '../utils/theme';
const Input = ({ label, type, value, onChange, placeholder, required = false, as = "input" }) => (
  <div className="mb-5">
    <label className="block text-xs font-bold text-[#f5a623] uppercase tracking-wider mb-2">{label}</label>
    {as === "textarea" ? (
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-3 ${THEME.inputBg} border border-[#44382e] rounded-lg text-white focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623] transition-colors h-32`}
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-3 ${THEME.inputBg} border border-[#44382e] rounded-lg text-white focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623] transition-colors`}
      />
    )}
  </div>
);
export default Input;   