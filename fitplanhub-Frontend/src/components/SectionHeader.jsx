const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4 italic">{title}</h2>
    <div className="h-1 w-24 bg-[#f5a623] mx-auto mb-4"></div>
    {subtitle && <p className="text-[#cccccc] max-w-2xl mx-auto text-lg">{subtitle}</p>}
  </div>
);
export default SectionHeader;