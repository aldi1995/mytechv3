import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  Smartphone,
  Server,
  Link,
  Lightbulb,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Solusi Web Enterprise",
    description:
      "Pengembangan aplikasi web kustom dengan arsitektur modern, aman, dan berperforma tinggi untuk mendukung operasional bisnis.",
  },
  {
    icon: Smartphone,
    title: "Pengembangan Aplikasi Mobile",
    description:
      "Aplikasi mobile native dan cross-platform yang dirancang untuk memberikan pengalaman pengguna yang optimal dan stabil.",
  },
  {
    icon: Server,
    title: "Backend & API Architecture",
    description:
      "Sistem backend yang skalabel dengan API yang aman, terdokumentasi, dan siap untuk integrasi lintas platform.",
  },
  {
    icon: Link,
    title: "Integrasi Sistem",
    description:
      "Integrasi berbagai sistem dan layanan untuk meningkatkan efisiensi operasional serta konsistensi data.",
  },
  {
    icon: Lightbulb,
    title: "Konsultasi Teknologi Informasi",
    description:
      "Pendampingan strategis untuk menyelaraskan inisiatif teknologi dengan tujuan bisnis jangka panjang.",
  },
  {
    icon: Wrench,
    title: "Managed IT Services",
    description:
      "Layanan pemeliharaan dan dukungan proaktif untuk memastikan sistem berjalan optimal dan aman.",
  },
];

export function ServicesSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 relative" ref={ref}>
      {/* ================= BACKGROUND GRADIENT ================= */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/50 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Layanan Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Solusi Teknologi Menyeluruh untuk{" "}
            <span className="gradient-text">Bisnis Anda</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kami menyediakan layanan IT komprehensif untuk membantu bisnis
            membangun, mengelola, dan mengembangkan sistem digital secara
            berkelanjutan.
          </p>
        </motion.div>

        {/* ================= SERVICE CARDS ================= */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover-lift group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <h3 className="font-semibold text-xl mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
