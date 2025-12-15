const Badge = ({ children, color = "orange" }) => {
  const styles = {
    orange: "bg-[#f5a623]/20 text-[#f5a623] border-[#f5a623]/30",
    green: "bg-green-500/20 text-green-400 border-green-500/30",
    blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${styles[color] || styles.orange}`}>
      {children}
    </span>
  );
};
export default Badge;   