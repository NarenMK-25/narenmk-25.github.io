import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Mouse, MapPin } from "lucide-react";
import { profile as p } from "../data/profile";
import { Infrastructure } from "../components/Infrastructure";
import { Resume, Social } from "../components/Common";
export function Hero() {
  const [index, set] = useState(0),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => set((i) => (i + 1) % p.roles.length), 5200);
    return () => clearInterval(timer);
  }, [reduced]);
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="copy">
          <div className="hello">Vanakkam, I'm</div>
          <h1>
            {p.name}
            <span>.</span>
          </h1>
          <div className="role">
            <i />
            <motion.span
              key={index}
              initial={{ opacity: 0.3, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {p.roles[index]}
            </motion.span>
          </div>
          <h2>
            Building in the Cloud.
            <br />
            <span>Connecting through Communities.</span>
          </h2>
          <p>{p.intro}</p>
          <div className="actions">
            <a href="#projects" className="button main">
              Explore My Work <ArrowDown size={18} />
            </a>
            <Resume />
            <a className="touch" href="#contact">
              Get in Touch <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="flex items-center flex-wrap gap-5">
            <Social />
            <span className="location">
              <MapPin size={16} />
              {p.location.replace(", Tamil Nadu", "")}
            </span>
          </div>
        </div>
        <Infrastructure />
      </div>
      <a className="scroll" href="#about">
        <Mouse size={18} /> Scroll to explore
      </a>
    </section>
  );
}
