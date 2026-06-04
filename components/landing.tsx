"use client";
import TypeIt from "typeit";
import "@/styles/landing.css";
import { useEffect, useRef } from "react";
import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";

export const Landing = () => {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const instance = new TypeIt(textRef.current, {
      loop: true,
      waitUntilVisible: true,
    })
      .type("Backend Engineer")
      .pause(1200)
      .delete(16)
      .pause(400)
      .type("NestJS Developer")
      .pause(1200)
      .delete(16)
      .pause(400)
      .type("Spring Boot Developer")
      .pause(1200)
      .delete(21)
      .pause(400)
      .go();

    return () => instance.destroy();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center dark:bg-[#09122C] bg-white overflow-hidden transition-colors duration-300"
    >
      {/* Decorative background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#F46036]/8 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#1B998B]/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#09122C]/5 dark:bg-white/2 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-0 min-h-screen flex items-center">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 w-full">

          {/* Left: Text Content */}
          <div className="flex-1 space-y-6">
            {/* Available badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1B998B]/40 bg-[#1B998B]/10">
              <span className="w-2 h-2 rounded-full bg-[#1B998B] animate-pulse" />
              <span className="text-sm font-medium text-[#1B998B]">
                Available for work
              </span>
            </div>

            {/* Name */}
            <div>
              <p className="text-base font-medium dark:text-white/50 text-[#09122C]/50 mb-1">
                Hi, I&apos;m
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold dark:text-white text-[#09122C] leading-tight">
                Ali{" "}
                <span className="text-[#F46036]">Kusnadin</span>
              </h1>
            </div>

            {/* TypeIt */}
            <div className="text-2xl md:text-3xl font-bold dark:text-white text-[#09122C] ti-cursor-flame min-h-10">
              <span ref={textRef} />
            </div>

            {/* Description */}
            <p className="text-base md:text-lg dark:text-white/65 text-[#09122C]/65 leading-relaxed max-w-xl">
              Backend-focused engineer with 2+ years of experience building
              data-intensive systems, batch processing pipelines, and API
              integrations across enterprise-scale environments.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="#experience">
                <Button
                  className="bg-[#F46036] text-white font-semibold px-6 rounded-lg hover:bg-[#e05530] transition-colors"
                  size="lg"
                >
                  View My Work →
                </Button>
              </Link>
              <Link href="#contact">
                <Button
                  className="border-2 border-[#F46036] text-[#F46036] bg-transparent font-semibold px-6 rounded-lg hover:bg-[#F46036] hover:text-white transition-colors"
                  size="lg"
                  variant="bordered"
                >
                  Get in Touch
                </Button>
              </Link>
            </div>

            {/* Social + Location */}
            <div className="flex items-center gap-3 pt-1 flex-wrap">
              <a
                href="https://www.linkedin.com/in/kusnadin-ali/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border dark:border-white/20 border-[#09122C]/20 flex items-center justify-center dark:text-white/60 text-[#09122C]/60 hover:border-[#F46036] hover:text-[#F46036] transition-all"
                aria-label="LinkedIn"
              >
                <i className="ri-linkedin-box-line text-lg" />
              </a>
              <a
                href="https://github.com/kusnadin-ali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border dark:border-white/20 border-[#09122C]/20 flex items-center justify-center dark:text-white/60 text-[#09122C]/60 hover:border-[#F46036] hover:text-[#F46036] transition-all"
                aria-label="GitHub"
              >
                <i className="ri-github-line text-lg" />
              </a>
              <a
                href="mailto:kusnadin.ali.12@gmail.com"
                className="w-10 h-10 rounded-lg border dark:border-white/20 border-[#09122C]/20 flex items-center justify-center dark:text-white/60 text-[#09122C]/60 hover:border-[#F46036] hover:text-[#F46036] transition-all"
                aria-label="Email"
              >
                <i className="ri-mail-line text-lg" />
              </a>
              <div className="flex items-center gap-1.5 dark:text-white/40 text-[#09122C]/40 text-sm ml-1">
                <i className="ri-map-pin-line" />
                Bandung, Indonesia
              </div>
            </div>
          </div>

          {/* Right: Photo */}
          <div className="flex-shrink-0 flex justify-center">
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-[#F46036]/25 scale-110 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-[#1B998B]/15 scale-125" />

              {/* Photo container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[440px] xl:h-[440px] rounded-full overflow-hidden border-4 border-[#F46036]/50 shadow-2xl shadow-[#F46036]/10">
                <Image
                  src="/img/pas_photo-Photoroom.png"
                  alt="Muhammad Ali Kusnadin"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
