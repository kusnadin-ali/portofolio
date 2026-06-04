const contactItems = [
  {
    icon: "ri-mail-line",
    label: "Email",
    value: "kusnadin.ali.12@gmail.com",
    href: "mailto:kusnadin.ali.12@gmail.com",
  },
  {
    icon: "ri-phone-line",
    label: "Phone",
    value: "+62 896-6816-1113",
    href: "tel:+6289668161113",
  },
  {
    icon: "ri-map-pin-line",
    label: "Location",
    value: "Bandung, Indonesia",
    href: null,
  },
  {
    icon: "ri-linkedin-box-line",
    label: "LinkedIn",
    value: "linkedin.com/in/kusnadin-ali",
    href: "https://www.linkedin.com/in/kusnadin-ali/",
  },
];

const socialLinks = [
  {
    href: "https://github.com/kusnadin-ali",
    icon: "ri-github-line",
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/kusnadin-ali/",
    icon: "ri-linkedin-box-line",
    label: "LinkedIn",
  },
  {
    href: "mailto:kusnadin.ali.12@gmail.com",
    icon: "ri-mail-line",
    label: "Email",
  },
];

export const Contact = () => {
  return (
    <section
      id="contact"
      className="dark:bg-[#09122C] bg-white transition-colors duration-300"
    >
      {/* Main contact area */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#F46036] uppercase tracking-widest mb-2">
              Let&apos;s Talk
            </p>
            <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-[#09122C] mb-4">
              Get In Touch
            </h2>
            <div className="w-16 h-1 bg-[#F46036] mx-auto rounded-full" />
            <p className="text-base dark:text-white/55 text-[#09122C]/55 max-w-2xl mx-auto mt-4">
              I&apos;m currently open to new opportunities. Feel free to reach
              out for professional inquiries, collaboration, or just to say hi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: WhatsApp CTA */}
            <div className="rounded-xl border dark:border-white/10 border-gray-200 dark:bg-[#0D1A3A] bg-gray-50 p-8 flex flex-col justify-center items-center text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-[#25D366]/15 flex items-center justify-center">
                <i className="ri-whatsapp-line text-4xl text-[#25D366]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold dark:text-white text-[#09122C]">
                  Chat via WhatsApp
                </h3>
                <p className="text-sm dark:text-white/60 text-[#09122C]/60 leading-relaxed max-w-xs">
                  Kirim pesan langsung ke WhatsApp saya. Saya akan merespons
                  sesegera mungkin.
                </p>
              </div>
              <div className="dark:bg-[#09122C] bg-white border dark:border-white/10 border-gray-200 rounded-xl px-5 py-3 w-full">
                <p className="text-xs dark:text-white/40 text-[#09122C]/40 uppercase tracking-wide mb-1">
                  Nomor WhatsApp
                </p>
                <p className="text-base font-semibold dark:text-white text-[#09122C]">
                  +62 896-6816-1113
                </p>
              </div>
              <a
                href="https://wa.me/6289668161113?text=Hi%20Ali%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1ebe5d] active:bg-[#18a851] transition-colors flex items-center justify-center gap-2.5 text-base"
              >
                <i className="ri-whatsapp-line text-xl" />
                Open WhatsApp
              </a>
              <p className="text-xs dark:text-white/30 text-[#09122C]/30">
                Atau hubungi via email / LinkedIn di bawah
              </p>
            </div>

            {/* Right: Contact Info */}
            <div className="flex flex-col justify-center space-y-8">
              <div>
                <h3 className="text-xl font-bold dark:text-white text-[#09122C] mb-6">
                  Contact Information
                </h3>
                <div className="space-y-5">
                  {contactItems.map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#F46036]/10 flex items-center justify-center flex-shrink-0">
                        <i className={`${item.icon} text-xl text-[#F46036]`} />
                      </div>
                      <div>
                        <p className="text-xs dark:text-white/35 text-[#09122C]/35 uppercase tracking-wide mb-0.5">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={
                              item.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-sm dark:text-white/80 text-[#09122C]/80 hover:text-[#F46036] transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm dark:text-white/80 text-[#09122C]/80">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social links */}
              <div>
                <p className="text-sm font-medium dark:text-white/50 text-[#09122C]/50 mb-4">
                  Find me on
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      className="w-11 h-11 rounded-xl border dark:border-white/10 border-gray-200 flex items-center justify-center dark:text-white/60 text-[#09122C]/60 hover:border-[#F46036] hover:text-[#F46036] hover:bg-[#F46036]/5 transition-all"
                    >
                      <i className={`${social.icon} text-lg`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t dark:border-white/10 border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
            <p className="dark:text-white/40 text-[#09122C]/40">
              © {new Date().getFullYear()} Muhammad Ali Kusnadin. All rights
              reserved.
            </p>
            <p className="dark:text-white/30 text-[#09122C]/30">
              Built with Next.js, Tailwind CSS & HeroUI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
