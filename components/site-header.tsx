"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/logo.png"
            alt="SkillKwiz - How much do you know?"
            width={240}
            height={63}
            className="h-12 md:h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#00418d] focus:outline-none z-20 p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative group py-2 text-sm lg:text-base transition-colors ${
                  isActive
                    ? "text-[#f73e5d] font-semibold"
                    : "text-[#00418d] hover:text-[#f73e5d] font-medium"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#00418d] to-[#f73e5d] transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-center py-4 bg-white border-t border-gray-100 shadow-lg w-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3 text-base w-full text-center transition-colors ${
                  isActive
                    ? "text-[#f73e5d] font-semibold bg-gray-50"
                    : "text-[#00418d] hover:bg-gray-50 font-medium"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
