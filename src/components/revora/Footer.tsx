import { motion } from "framer-motion";

const FOOTER_LINKS = {
  Shop: ["New Arrivals", "Bags & Totes", "Wallets", "Belts & Straps", "Gift Cards"],
  "About": ["Our Story", "Craftsmanship", "Materials", "Sustainability", "Careers"],
  "Support": ["FAQ", "Shipping & Returns", "Care Guide", "Contact Us", "Wholesale"],
};

export default function Footer() {
  return (
    <footer id="about" className="bg-background border-t border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl tracking-widest-plus text-foreground mb-6">
              RÉVORA
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs">
              Handcrafted leather accessories made with time, care, and the finest materials. Born in Italy. Worn worldwide.
            </p>
            {/* Social */}
            <div className="flex gap-6 mt-8">
              {/* {["Instagram", "Pinterest", "LinkedIn"].map((s) => ( */}
              <a
                // key={s}
                href="https://www.instagram.com/revora_369/"
                target="blank"
                className="font-body text-[10px] tracking-widest-plus uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Instagram
              </a>
              {/* ))} */}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-body text-[10px] tracking-widest-plus uppercase text-foreground mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-border gap-4">
          <p className="font-body text-[11px] text-muted-foreground tracking-wide">
            © 2026 RÉVORA. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms", "Cookie Settings"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-body text-[11px] text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
