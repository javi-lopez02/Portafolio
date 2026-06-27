import { motion } from "framer-motion";
import { Mail, LayoutGrid, ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="min-h-screen flex items-center justify-center text-center px-4 py-12 relative overflow-hidden bg-[#0c1117]">
      {/* Blobs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-16 -right-16 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: "rgba(6,182,212,0.07)", filter: "blur(60px)" }}
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -left-16 w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{ background: "rgba(59,130,246,0.07)", filter: "blur(60px)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#06b6d4] border border-[#06b6d4]/25 bg-[#06b6d4]/10">
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] inline-block"
            />
            Disponible para proyectos
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.1] tracking-tight mb-6 text-[#f1f5f9]"
        >
          Desarrollo interfaces{" "}
          <span className="bg-linear-to-r from-[#06b6d4] to-[#3b82f6] bg-clip-text text-transparent">
            que conectan
          </span>{" "}
          con las personas
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg text-[#94a3b8] leading-relaxed max-w-xl mx-auto mb-10"
        >
          Desarrollador Fullstack con más de 3 años construyendo productos web
          modernos — desde el diseño hasta el deploy.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.button
            onClick={() => scrollTo("proyectos")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#06b6d4] text-[#0c1117] font-bold text-sm transition-all duration-200 hover:bg-[#22d3ee] hover:shadow-[0_8px_28px_rgba(6,182,212,.3)]"
          >
            <LayoutGrid size={18} />
            Ver proyectos
          </motion.button>

          <motion.button
            onClick={() => scrollTo("contacto")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-[1.5px] border-[#06b6d4] text-[#06b6d4] font-semibold text-sm transition-all duration-200 hover:bg-[#06b6d4]/10"
          >
            <Mail size={18} />
            Contactar
          </motion.button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 flex flex-col items-center gap-1.5 text-[#64748b] text-xs"
        >
          <span>Scroll para más</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
