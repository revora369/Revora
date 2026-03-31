import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoImg from "@/assets/revora-logo.png";

const NAV_LINKS = ["Collections", "Craftsmanship", "About", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <a href="#" className="flex items-center">
            <img
              src={logoImg}
              alt="RÉVORA"
              className="h-10 md:h-12 w-auto"
            />
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-xs tracking-widest-plus uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#collections"
              className="font-body text-xs tracking-widest-plus uppercase border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-primary-foreground transition-all duration-300"
            >
              Shop Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-10 md:hidden"
          >
            <button
              className="absolute top-5 right-6"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} className="text-foreground" />
            </button>
            <img
              src={logoImg}
              alt="RÉVORA"
              className="h-14 w-auto"
            />
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="font-body text-sm tracking-widest-plus uppercase text-foreground"
              >
                {link}
              </a>
            ))}
            <a
              href="#collections"
              onClick={() => setMenuOpen(false)}
              className="font-body text-xs tracking-widest-plus uppercase border border-foreground px-8 py-3 mt-4 hover:bg-foreground hover:text-primary-foreground transition-all duration-300"
            >
              Shop Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
