import { THEME } from '../utils/theme';
const Card = ({ children, className = '' }) => (
  <div className={`${THEME.cardBg} rounded-xl border border-[#44382e] shadow-xl overflow-hidden hover:border-[#6b4f2a] transition-all duration-300 ${className}`}>
    {children}
  </div>
);
export default Card;