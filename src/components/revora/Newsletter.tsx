import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-foreground">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center" ref={ref}>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="block font-body text-[10px] tracking-ultra uppercase text-muted mb-6"
        >
          Exclusive Access
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-display-lg text-primary-foreground mb-6"
        >
          Join the RÉVORA Circle
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-body text-sm text-muted leading-relaxed mb-12 max-w-md mx-auto"
        >
          Be first to discover new pieces, private sales, and stories from the atelier. No noise — only craft.
        </motion.p>

        {submitted ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display text-xl italic text-primary-foreground"
          >
            Welcome to the circle. ✦
          </motion.p>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-transparent border border-muted text-primary-foreground placeholder:text-muted font-body text-sm px-6 py-4 outline-none focus:border-muted-foreground transition-colors duration-300"
            />
            <button
              type="submit"
              className="font-body text-xs tracking-widest-plus uppercase bg-primary-foreground text-foreground px-8 py-4 hover:opacity-90 transition-opacity duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
