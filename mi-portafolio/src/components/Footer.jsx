const Footer = () => (
  <footer className="text-center py-8 text-[#64748b] text-sm border-t border-[#1e293b] bg-[#0c1117]">
    Diseñado y construido por{" "}
    <span className="text-[#06b6d4] font-semibold">Maylon Javier López Pérez</span>
    {" "}· {new Date().getFullYear()}
  </footer>
);

export default Footer;