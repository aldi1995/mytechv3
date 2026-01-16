import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Andi Pratama",
    role: "CTO, PT Digital Nusantara",
    content:
      "NexaTech berhasil memodernisasi sistem internal kami menjadi platform yang skalabel dan aman. Pendekatan mereka sangat profesional dan tepat sasaran.",
    rating: 5,
  },
  {
    name: "Rina Kusumawardani",
    role: "Founder, StartupKita",
    content:
      "Proses pengembangan berjalan sangat cepat tanpa mengorbankan kualitas. Tim NexaTech benar-benar memahami kebutuhan bisnis kami.",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "IT Manager, PT Global Solusi Teknologi",
    content:
      "Proyek integrasi sistem yang kami jalankan cukup kompleks, namun NexaTech mampu menanganinya dengan sangat baik dan terstruktur.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative" ref={ref}>
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Testimoni Klien
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Apa Kata{" "}
            <span className="gradient-text">Klien Kami</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kepercayaan dari klien Indonesia yang telah bekerja sama dengan kami
            dalam membangun solusi teknologi yang andal dan berkelanjutan.
          </p>
        </motion.div>

        {/* ================= TESTIMONIALS GRID ================= */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover-lift relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primary/20">
                <Quote className="w-12 h-12" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/90 mb-6 relative z-10">
                “{testimonial.content}”
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-semibold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
