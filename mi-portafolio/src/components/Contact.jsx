import { motion } from "framer-motion";
import { Send, GitBranchIcon, Link } from "lucide-react";

const socials = [
  {
    icon: <GitBranchIcon size={18} />,
    href: "https://github.com/javi-lopez02",
    label: "GitHub",
  },
  {
    icon: <Link size={18} />,
    href: "https://linkedin.com/in/tunombre",
    label: "LinkedIn",
  },
];

const Contact = () => (
  <section
    id="contacto"
    className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-[#0c1117]"
  >
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="bg-[#151e29] border border-[#1e293b] rounded-3xl p-14 text-center relative overflow-hidden max-w-5xl w-full"
    >
      {/* Glow */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full pointer-events-none"
        style={{ background: "rgba(6,182,212,0.06)", filter: "blur(40px)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="text-xs font-bold tracking-[.12em] uppercase text-[#06b6d4] mb-2">
          Contacto
        </p>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-[#f1f5f9] tracking-tight mb-3">
          ¿Tienes un proyecto en mente?
        </h2>
        <p className="text-[#94a3b8] leading-relaxed max-w-md mb-8">
          Estoy disponible para freelance, colaboraciones o posiciones
          full-time. Hablemos y construyamos algo juntos.
        </p>

        <motion.a
          href="https://t.me/MJLopezP"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#06b6d4] text-[#0c1117] font-bold text-sm transition-all duration-200 hover:bg-[#22d3ee] hover:shadow-[0_8px_28px_rgba(6,182,212,.3)]"
        >
          <Send size={18} />
          Enviar un mensaje
        </motion.a>

        <p className="text-[#64748b] text-sm mt-6 mb-3">o encuéntrame en</p>

        <div className="flex gap-3 justify-center">
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              title={s.label}
              className="w-11 h-11 rounded-xl bg-[#1e293b] border border-[#2d3f55] flex items-center justify-center text-[#94a3b8] hover:bg-[#06b6d4]/10 hover:border-[#06b6d4]/30 hover:text-[#06b6d4] transition-all duration-200"
            >
              {s.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  </section>
);

export default Contact;
