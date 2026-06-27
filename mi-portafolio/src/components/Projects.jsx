import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    emoji: "🛒",
    title: "E-commerce fullstack",
    desc: "Plataforma de compras con autenticación, carrito, pagos con Stripe y panel de administración completo.",
    stack: ["Next.js", "Node.js", "Stripe", "PostgreSQL"],
    gradient: "from-[#06b6d4] to-[#3b82f6]",
    demo: "#",
    repo: "#",
  },
  {
    emoji: "📊",
    title: "Dashboard analytics",
    desc: "Panel de métricas en tiempo real con gráficas interactivas, filtros avanzados y exportación de reportes.",
    stack: ["React", "D3.js", "Express", "MongoDB"],
    gradient: "from-[#8b5cf6] to-[#06b6d4]",
    demo: "#",
    repo: "#",
  },
  {
    emoji: "💬",
    title: "App de mensajería",
    desc: "Chat en tiempo real con salas, notificaciones push y cifrado end-to-end entre usuarios.",
    stack: ["React", "Socket.io", "Node.js", "Redis"],
    gradient: "from-[#10b981] to-[#3b82f6]",
    demo: "#",
    repo: "#",
  },
];

const Projects = () => (
  <section
    id="proyectos"
    className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-12 relative overflow-hidden bg-[#0c1117]"
  >
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center"
    >
      <p className="text-xs font-bold tracking-[.12em] uppercase text-[#06b6d4] mb-2">
        Portafolio
      </p>
      <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold text-[#f1f5f9] tracking-tight mb-3">
        Proyectos destacados
      </h2>
      <p className="text-[#94a3b8] text-base leading-relaxed max-w-lg">
        Algunos de los productos que he construido — cada uno con su propio reto
        técnico y creativo.
      </p>
    </motion.div>

    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 mt-12 w-full max-w-5xl">
      {projects.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-[#151e29] border border-[#1e293b] rounded-2xl overflow-hidden flex flex-col text-center transition-all duration-300 hover:border-[#06b6d4]/30 hover:shadow-[0_16px_40px_rgba(0,0,0,.4)]"
        >
          {/* Header */}
          <div className="h-36 relative flex items-center justify-center overflow-hidden">
            <div
              className={`absolute inset-0 bg-linear-to-br ${p.gradient} opacity-15`}
            />
            <span className="text-4xl relative z-10">{p.emoji}</span>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1 items-center text-center">
            <p className="font-bold text-[#f1f5f9] mb-1.5">{p.title}</p>
            <p className="text-sm text-[#94a3b8] leading-relaxed mb-4 flex-1">
              {p.desc}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-1.5 mb-4 justify-center">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="text-[.7rem] font-semibold px-2 py-1 rounded-md border border-[#06b6d4]/25 text-[#06b6d4] bg-[#06b6d4]/7"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-4 justify-center">
              <a
                href={p.demo}
                className="text-[.78rem] font-semibold text-[#64748b] hover:text-[#06b6d4] transition-colors duration-200 inline-flex items-center gap-1.5"
              >
                <ExternalLink size={14} /> Demo
              </a>
              <a
                href={p.repo}
                className="text-[.78rem] font-semibold text-[#64748b] hover:text-[#06b6d4] transition-colors duration-200 inline-flex items-center gap-1.5"
              >
                <Code2 size={14} /> Código
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Projects;