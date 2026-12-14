import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Github,
  Mail,
  Menu,
  X,
  Sun,
  Moon,
  Download,
} from "lucide-react";
import { profile as p } from "../data/profile";
import { links, usePage } from "../hooks/usePage";
export function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="/favicon.svg" width="36" height="36" alt="" />
      NMK
    </a>
  );
}
export function Social() {
  return (
    <div className="social flex gap-4">
      <a href={p.linkedin} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={p.github} aria-label="GitHub">
        <Github />
      </a>
      <a href={"mailto:" + p.email} aria-label="Email">
        <Mail />
      </a>
    </div>
  );
}
export function Resume({ short = false }) {
  return (
    p.resume && (
      <a
        className="button resume"
        href={p.resume}
        download="Naren-M-K-Resume.pdf"
      >
        {short ? "Resume" : "Download Resume"}
        <Download size={17} />
      </a>
    )
  );
}
export function Header() {
  const [open, set] = useState(false),
    { active, dark, toggle } = usePage();
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="bar">
        <Brand />
        <div className="controls">
          <button
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            onClick={toggle}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <Resume short />
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Navigation menu"
            ref={trigger}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav className={open ? "open" : ""}>
          {links.map((l) => (
            <a
              key={l}
              aria-current={active === l ? "location" : undefined}
              onClick={() => set(false)}
              href={"#" + l.toLowerCase()}
            >
              {l}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
export function Card({
  children,
  i = 0,
  cls = "",
}: {
  children: ReactNode;
  i?: number;
  cls?: string;
}) {
  return (
    <motion.article
      className={"card " + cls}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "60px" }}
      transition={{ duration: 0.38, delay: (i % 3) * 0.06 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || navigator.hardwareConcurrency <= 4)
          return;
        const a = e.currentTarget,
          b = a.getBoundingClientRect();
        a.style.setProperty(
          "--spot",
          e.clientX - b.left + "px " + (e.clientY - b.top) + "px",
        );
      }}
    >
      {children}
    </motion.article>
  );
}
export function Tags({ list }: { list: string }) {
  return (
    <div className="tags flex flex-wrap gap-2">
      {list.split(", ").map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Filter({
  options,
  value,
  set,
}: {
  options: string[];
  value: string;
  set: (v: string) => void;
}) {
  return (
    <div className="filters flex flex-wrap gap-2">
      {["All", ...new Set(options)].map((o) => (
        <button key={o} aria-pressed={value === o} onClick={() => set(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}
