import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@mytech-indonesia.web.id",
    href: "mailto:hello@mytech-indonesia.web.id",
  },
  {
    icon: Phone,
    title: "Telepon",
    value: "+62 851-5692-8164",
    href: "tel:+6285156928164",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+62 851-5692-8164",
    href: "https://wa.me/6285156928164",
  },
  {
    icon: MapPin,
    title: "Alamat",
    value: "Jl. Jakarta No.48, Sumbersari, Kec. Lowokwaru, Kota Malang, Jawa Timur 65113",
    href: "#",
  },
];

export function ContactSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulasi pengiriman form
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Pesan Berhasil Dikirim",
      description:
        "Terima kasih telah menghubungi kami. Tim kami akan segera menghubungi Anda.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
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
            Hubungi Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Mari Mulai{" "}
            <span className="gradient-text">Diskusi</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Memiliki kebutuhan atau proyek IT? Sampaikan kepada kami dan tim
            kami akan membantu Anda menemukan solusi terbaik.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* ================= CONTACT FORM ================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Nama
                  </label>
                  <Input
                    required
                    placeholder="Nama Lengkap"
                    className="bg-secondary/50 border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="email@perusahaan.com"
                    className="bg-secondary/50 border-border"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Subjek
                </label>
                <Input
                  required
                  placeholder="Kebutuhan atau topik diskusi"
                  className="bg-secondary/50 border-border"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Pesan
                </label>
                <Textarea
                  required
                  placeholder="Ceritakan kebutuhan atau proyek Anda..."
                  rows={5}
                  className="bg-secondary/50 border-border resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Mengirim..."
                ) : (
                  <>
                    Kirim Pesan
                    <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* ================= CONTACT INFO ================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  info.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + index * 0.1,
                }}
                className="glass-card rounded-xl p-6 flex items-center gap-5 hover-lift block"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">
                    {info.title}
                  </div>
                  <div className="font-medium">{info.value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
