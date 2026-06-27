import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Skills", href: "#skills" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0c1117]/80 backdrop-blur-2xl shadow-2xl shadow-[#06b6d4]/5 border-b border-[#06b6d4]/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo con animación */}
            <motion.a
              href="#"
              className="flex items-center gap-1.5 select-none group relative"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Glow effect detrás del logo */}
              <div className="absolute inset-0 bg-linear-to-r from-[#06b6d4]/20 to-[#3b82f6]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <motion.span
                className="relative text-[#94a3b8] text-2xl font-light tracking-tighter transition-all duration-300 group-hover:text-[#06b6d4]"
                whileHover={{ rotate: -5 }}
              ></motion.span>

              <span className="relative text-xl font-black tracking-tight bg-linear-to-r from-[#06b6d4] via-[#22d3ee] to-[#3b82f6] bg-clip-text text-transparent px-1">
                Maylon Javier López Pérez
              </span>

              <motion.span
                className="relative text-[#94a3b8] text-2xl font-light tracking-tighter transition-all duration-300 group-hover:text-[#3b82f6]"
                whileHover={{ rotate: 5 }}
              ></motion.span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="relative text-[#94a3b8] text-sm font-medium tracking-wide py-2 transition-all duration-300 hover:text-[#f1f5f9] group"
                  whileHover={{ y: -2 }}
                >
                  {link.label}

                  {/* Underline animado con gradiente */}
                  <motion.span
                    className="absolute left-0 -bottom-0.5 h-0.5 bg-linear-to-r from-[#06b6d4] to-[#3b82f6] rounded-full"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />

                  {/* Dot indicator */}
                  <motion.div
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#06b6d4] opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              ))}

              {/* Divisor elegante */}
              <motion.div
                className="h-6 w-px bg-linear-to-b from-transparent via-[#64748b]/30 to-transparent"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              />

              {/* CTA Button mejorado */}
              <motion.a
                href="#contacto"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="relative group overflow-hidden inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-bold text-[#0c1117] bg-linear-to-r from-[#06b6d4] to-[#3b82f6] shadow-lg shadow-[#06b6d4]/30 hover:shadow-2xl hover:shadow-[#06b6d4]/50 transition-all duration-300"
              >
                {/* Efecto de brillo que pasa */}
                <motion.div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                <span className="relative z-10">Contáctame</span>

                {/* Icono de flecha animado */}
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 relative z-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </motion.svg>

                {/* Glow effect */}
                <div className="absolute inset-0 bg-linear-to-r from-[#06b6d4] to-[#3b82f6] blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10" />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden relative z-50 p-2 rounded-lg bg-[#151e29]/50 backdrop-blur-sm border border-[#06b6d4]/20"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5 text-[#06b6d4]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5 text-[#06b6d4]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-[#0c1117]/95 backdrop-blur-xl z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="fixed top-20 left-0 right-0 z-40 md:hidden bg-[#151e29]/95 backdrop-blur-2xl border-b border-[#06b6d4]/20 shadow-2xl"
            >
              <div className="px-6 py-8 space-y-6">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[#94a3b8] text-lg font-medium py-3 px-4 rounded-lg hover:bg-[#1e293b]/50 hover:text-[#f1f5f9] transition-all duration-300 border-l-2 border-transparent hover:border-[#06b6d4]"
                  >
                    {link.label}
                  </motion.a>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="pt-4"
                >
                  <a
                    href="#contacto"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-6 py-3 rounded-full text-sm font-bold text-[#0c1117] bg-linear-to-r from-[#06b6d4] to-[#3b82f6] shadow-lg shadow-[#06b6d4]/30 hover:shadow-2xl hover:shadow-[#06b6d4]/50 transition-all duration-300"
                  >
                    Contáctame
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
