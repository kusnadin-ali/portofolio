"use client";
import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import NextLink from "next/link";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { Settings } from "lucide-react";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";

export const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      setActiveMenu(hash || "home");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <HeroUINavbar
      maxWidth="xl"
      position="sticky"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      className={clsx(
        "transition-all duration-300 z-50",
        scrolled
          ? "dark:bg-[#09122C]/95 bg-white/95 backdrop-blur-md shadow-lg"
          : "dark:bg-[#09122C] bg-white shadow-sm",
      )}
    >
      {/* Brand */}
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink
            className="flex justify-start items-center gap-2"
            href="#home"
            onClick={() => setActiveMenu("home")}
          >
            <div className="w-9 h-9 bg-[#F46036] rounded-lg flex items-center justify-center select-none">
              <Settings size={18} color="white" strokeWidth={2.2} />
            </div>
            <p className="font-bold dark:text-white text-[#09122C] text-base hidden sm:block">
              Ali Kusnadin
            </p>
          </NextLink>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop Nav */}
      <NavbarContent className="hidden lg:flex gap-6" justify="center">
        {siteConfig.navItems.map((item) => (
          <NavbarItem key={item.href}>
            <NextLink
              href={item.href}
              data-active={activeMenu === item.href.replace("#", "")}
              onClick={() => setActiveMenu(item.href.replace("#", ""))}
              className={clsx(
                "text-sm font-medium transition-colors duration-200",
                "dark:text-white/70 text-[#09122C]/70",
                "dark:hover:text-white hover:text-[#09122C]",
                "data-[active=true]:text-[#F46036] data-[active=true]:font-semibold",
                "relative",
                "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1",
                "after:h-[2px] after:rounded-full after:bg-[#F46036]",
                "after:scale-x-0 data-[active=true]:after:scale-x-100",
                "after:transition-transform after:duration-200",
              )}
            >
              {item.label}
            </NextLink>
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* Right: ThemeSwitch + Hamburger */}
      <NavbarContent justify="end" className="gap-2">
        <NavbarItem>
          <ThemeSwitch />
        </NavbarItem>
        <NavbarMenuToggle
          className="lg:hidden dark:text-white text-[#09122C]"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        />
      </NavbarContent>

      {/* Mobile Menu */}
      <NavbarMenu className="dark:bg-[#09122C] bg-white pt-6 gap-0">
        {siteConfig.navItems.map((item) => (
          <NavbarMenuItem key={item.href} className="py-1">
            <NextLink
              href={item.href}
              onClick={() => {
                setActiveMenu(item.href.replace("#", ""));
                setIsMenuOpen(false);
              }}
              className={clsx(
                "text-lg font-medium py-3 block transition-colors border-b dark:border-white/5 border-gray-100",
                activeMenu === item.href.replace("#", "")
                  ? "text-[#F46036] font-semibold"
                  : "dark:text-white/70 text-[#09122C]/70",
              )}
            >
              {item.label}
            </NextLink>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </HeroUINavbar>
  );
};
