import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

const footerLinks = {
  company: [
    { name: "Tentang Kami", href: "#about" },
    { name: "Layanan", href: "#services" },
    { name: "Portofolio", href: "#portfolio" },
    { name: "Karier", href: "#" },
  ],
  services: [
    { name: "Solusi Web Enterprise", href: "#services" },
    { name: "Aplikasi Mobile", href: "#services" },
    { name: "Backend & API", href: "#services" },
    { name: "Konsultasi IT", href: "#services" },
  ],
  resources: [
    { name: "Blog & Insight", href: "#" },
    { name: "Studi Kasus", href: "#portfolio" },
    { name: "Dokumentasi", href: "#" },
    { name: "Bantuan & Support", href: "#contact" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-4">
        {/* ================= TOP GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* ================= BRAND ================= */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <span className="font-bold text-xl text-foreground">
                MyTech Indonesia
              </span>
            </a>

            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Kami adalah mitra teknologi terpercaya yang membantu bisnis
              membangun sistem digital yang aman, skalabel, dan berorientasi
              pada pertumbuhan jangka panjang.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* ================= COMPANY ================= */}
          <div>
            <h3 className="font-semibold mb-4">Links</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= SERVICES ================= */}
          <div>
            <h3 className="font-semibold mb-4">Layanan</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= RESOURCES ================= */}
          <div>
            <h3 className="font-semibold mb-4">Sumber Daya</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} NexaTech. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              Kebijakan Privasi
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
