import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Zap, Users, Clock, CheckCircle } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Keamanan & Keandalan",
    description:
      "Standar keamanan kelas enterprise dengan tingkat ketersediaan sistem yang tinggi.",
    features: [
      "Enkripsi end-to-end",
      "Audit keamanan berkala",
      "Kepatuhan standar industri",
    ],
  },
  {
    icon: Zap,
    title: "Solusi yang Skalabel",
    description:
      "Arsitektur sistem yang dirancang untuk tumbuh seiring perkembangan bisnis Anda.",
    features: [
      "Desain cloud-native",
      "Arsitektur microservices",
      "Skalabilitas otomatis",
    ],
  },
  {
    icon: Users,
    title: "Tim Berpengalaman",
    description:
      "Profesional IT dengan pengalaman lintas industri dan keahlian teknis mendalam.",
    features: [
      "50+ engineer berpengalaman",
      "Pengembangan skill berkelanjutan",
      "Tim khusus sesuai kebutuhan proyek",
    ],
  },
  {
    icon: Clock,
    title: "Dukungan Jangka Panjang",
    description:
      "Pendampingan berkelanjutan untuk memastikan sistem tetap optimal dan aman.",
    features: [
      "Monitoring 24/7",
      "Pemeliharaan proaktif",
      "Respon cepat & terukur",
    ],
  },
];

export function WhyChooseUsSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Mengapa Memilih Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Nilai Lebih yang{" "}
            <span className="gradient-text">Membedakan Kami</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kami menggabungkan keunggulan teknis dengan pendekatan berorientasi
            klien untuk menghadirkan solusi IT yang andal, aman, dan bernilai
            jangka panjang.
          </p>
        </motion.div>

        {/* ================= REASONS GRID ================= */}
        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover-lift"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <reason.icon className="w-7 h-7 text-primary" />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-xl mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {reason.description}
                  </p>

                  <ul className="space-y-2">
                    {reason.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="w-4 h-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
