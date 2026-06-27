import { motion } from "framer-motion";
import { Monitor, Server, Database, Wrench } from "lucide-react";

const stats = [
  { num: "3+", label: "Años de experiencia" },
  { num: "20+", label: "Proyectos entregados" },
  { num: "8+", label: "Tecnologías dominadas" },
];

const skills = [
  {
    icon: <Monitor size={20} />,
    title: "Frontend",
    iconColor: "text-[#06b6d4]",
    iconBg: "bg-[#06b6d4]/10",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: <Server size={20} />,
    title: "Backend",
    iconColor: "text-[#3b82f6]",
    iconBg: "bg-[#3b82f6]/10",
    tags: ["Node.js", "Express", "Python", "REST APIs"],
  },
  {
    icon: <Database size={20} />,
    title: "Bases de datos",
    iconColor: "text-[#10b981]",
    iconBg: "bg-[#10b981]/10",
    tags: ["PostgreSQL", "MongoDB", "Prisma", "Redis"],
  },
  {
    icon: <Wrench size={20} />,
    title: "Herramientas",
    iconColor: "text-[#f59e0b]",
    iconBg: "bg-[#f59e0b]/10",
    tags: ["Git", "Docker", "Vite", "CI/CD"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const Skills = () => (
  <section
    id="skills"
    className="py-20 px-4 min-h-screen flex flex-col items-center justify-center bg-[#0c1117]"
  >
    <div className="w-full max-w-5xl mx-auto">
      {/* Header centrado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center mb-12"
      >
        <p className="text-xs font-bold tracking-[.12em] uppercase text-[#06b6d4] mb-2">
          Habilidades
        </p>
        <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold text-[#f1f5f9] tracking-tight mb-3">
          Stack tecnológico
        </h2>
        <p className="text-[#94a3b8] text-base leading-relaxed max-w-lg">
          Trabajo con tecnologías modernas tanto en frontend como en backend para
          entregar productos completos y escalables.
        </p>
      </motion.div>

      {/* Stats centrados */}
      <div className="flex gap-10 flex-wrap mb-12 justify-center">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <div className="bg-linear-to-r from-[#06b6d4] to-[#3b82f6] bg-clip-text text-transparent text-4xl font-extrabold leading-none">
              {s.num}
            </div>
            <div className="text-xs text-[#64748b] mt-1 font-medium uppercase tracking-wider">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
        {skills.map((s, i) => (
          <motion.div
            key={s.title}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="bg-[#151e29] border border-[#1e293b] rounded-2xl p-5 cursor-default transition-all duration-250 hover:border-[#06b6d4]/35 hover:bg-[#151e29]/80 text-center"
          >
            <div
              className={`w-10 h-10 rounded-xl ${s.iconBg} ${s.iconColor} flex items-center justify-center mb-4 mx-auto`}
            >
              {s.icon}
            </div>
            <p className="text-sm font-bold text-[#f1f5f9] mb-2">{s.title}</p>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {s.tags.map((t) => (
                <span
                  key={t}
                  className="text-[.72rem] font-semibold bg-[#1e293b]/80 text-[#94a3b8] px-2.5 py-1 rounded-md border border-[#1e293b]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;