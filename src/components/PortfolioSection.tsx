import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "FinFlow Banking Platform",
    category: "Fintech",
    description:
      "Platform perbankan digital dengan transaksi real-time, keamanan berlapis, dan arsitektur sistem yang skalabel.",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "MedConnect Healthcare App",
    category: "Kesehatan",
    description:
      "Platform telemedisin yang menghubungkan pasien dan tenaga medis secara aman dan efisien.",
    technologies: ["React Native", "Python", "MongoDB", "Google Cloud"],
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "LogiTrack Supply Chain System",
    category: "Logistik",
    description:
      "Sistem manajemen rantai pasok end-to-end dengan pelacakan real-time dan integrasi IoT.",
    technologies: ["Vue.js", "Go", "Redis", "Kubernetes"],
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "EduLearn Digital Platform",
    category: "Pendidikan",
    description:
      "Learning Management System interaktif dengan fitur personalisasi pembelajaran berbasis data.",
    technologies: ["Next.js", "Python", "PostgreSQL", "Docker"],
    color: "from-violet-500/20 to-purple-500/20",
  },
];

export function PortfolioSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Portofolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Proyek Nyata yang{" "}
            <span className="gradient-text">Memberikan Dampak</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Beberapa proyek yang telah kami kerjakan untuk berbagai industri
            dengan fokus pada kualitas, keamanan, dan hasil bisnis.
          </p>
        </motion.div>

        {/* ================= PROJECT GRID ================= */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card rounded-2xl overflow-hidden hover-lift">
                {/* ================= PROJECT VISUAL ================= */}
                <div
                  className={`h-48 bg-gradient-to-br ${project.color} relative`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl font-bold text-foreground/10">
                      {project.title.charAt(0)}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="rounded-full"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* ================= PROJECT INFO ================= */}
                <div className="p-6">
                  <div className="text-sm text-primary font-medium mb-2">
                    {project.category}
                  </div>
                  <h3 className="font-semibold text-xl mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, tIndex) => (
                      <span
                        key={tIndex}
                        className="px-3 py-1 rounded-full bg-secondary text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="group">
            Lihat Semua Proyek
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
