import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Eye, Award, Users } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Pengalaman 10+ Tahun",
    description: "Menyediakan solusi IT kelas enterprise sejak 2014",
  },
  {
    icon: Users,
    title: "Tim Profesional",
    description: "Lebih dari 50 engineer dan developer berpengalaman",
  },
  {
    icon: Target,
    title: "Berorientasi Hasil",
    description: "Fokus pada dampak nyata dan pertumbuhan bisnis",
  },
];

export function AboutSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ================= LEFT CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Tentang Kami
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Kami Membangun Solusi Digital yang{" "}
              <span className="gradient-text">Mendorong Kesuksesan</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-6">
              NexaTech adalah penyedia solusi teknologi informasi yang berfokus
              membantu bisnis memanfaatkan teknologi secara strategis untuk
              meningkatkan efisiensi, keamanan, dan daya saing.
            </p>

            <p className="text-muted-foreground mb-8">
              Dari perusahaan rintisan hingga enterprise, kami menjadi mitra
              teknologi jangka panjang dalam membangun sistem digital yang
              skalabel, andal, dan siap berkembang di masa depan.
            </p>

            {/* ================= VISION & MISSION ================= */}
            <div className="grid sm:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="glass-card rounded-xl p-6"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Visi Kami</h3>
                <p className="text-muted-foreground text-sm">
                  Menjadi mitra teknologi terpercaya bagi bisnis dalam
                  mewujudkan transformasi digital yang berkelanjutan.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="glass-card rounded-xl p-6"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Misi Kami</h3>
                <p className="text-muted-foreground text-sm">
                  Memberdayakan bisnis melalui solusi IT yang inovatif, aman,
                  dan skalabel untuk mendukung pertumbuhan jangka panjang.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* ================= RIGHT CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl p-6 hover-lift flex items-start gap-5"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
