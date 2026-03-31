import { motion } from "framer-motion";
import coverImage from "@/assets/cover-image.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Top text strip */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-center pt-20 md:pt-24">
        <motion.p
          custom={0}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="font-body text-[10px] tracking-ultra uppercase text-muted-foreground"
        >
          Est. 2026 — Handcrafted in India
        </motion.p>
      </div>

      {/* Split layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left — Text */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 pt-36 pb-20 lg:pt-20 bg-background order-2 lg:order-1">
          <div className="max-w-lg">
            <motion.span
              custom={1}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="block font-body text-[10px] tracking-ultra uppercase text-muted-foreground mb-8"
            >
              SS 2026 Collection
            </motion.span>

            <motion.h1
              custom={2}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="font-display text-display-xl text-foreground mb-8 leading-none"
            >
              Where Texture
              <br />
              <em className="not-italic">Tells a Story</em>
            </motion.h1>

            <motion.p
              custom={3}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="font-body text-sm text-muted-foreground leading-relaxed mb-12 max-w-sm"
            >
              Each piece from RÉVORA is shaped by hand, finished with intention, and built to become part of your story. Full-grain leather, aged to perfection.
            </motion.p>

            <motion.div
              custom={4}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#collections"
                className="inline-block font-body text-xs tracking-widest-plus uppercase bg-foreground text-primary-foreground px-10 py-4 hover:opacity-80 transition-opacity duration-300 text-center"
              >
                Explore Collection
              </a>
              <a
                href="#craftsmanship"
                className="inline-block font-body text-xs tracking-widest-plus uppercase border border-border text-foreground px-10 py-4 hover:border-foreground transition-colors duration-300 text-center"
              >
                Our Craft
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={5}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="flex gap-12 mt-16 pt-10 border-t border-border"
            >
              {[
                { num: "200+", label: "Artisan Hours" },
                { num: "7", label: "Leather Types" },
                { num: "15K+", label: "Happy Clients" },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="font-display text-2xl text-foreground">{num}</p>
                  <p className="font-body text-[10px] tracking-widest-plus uppercase text-muted-foreground mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Right — Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden order-1 lg:order-2 h-72 lg:h-auto"
        >
          <img
            src={coverImage}
            alt="RÉVORA leather accessories"
            className="absolute inset-0 w-full h-full object-cover"
            width={1280}
            height={853}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden lg:flex"
      >
        <span className="font-body text-[9px] tracking-ultra uppercase text-muted-foreground">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-8 bg-muted"
        />
      </motion.div> */}
    </section>
  );
}
