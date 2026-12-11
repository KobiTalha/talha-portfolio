"use client";

import { motion, useReducedMotion } from "framer-motion";
import { heroIntro, profile } from "@/data/profile";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: EASE, delay },
        };

  return (
    <section className="hero wrap">
      <motion.p className="hero-kicker" {...fade(0)}>
        mohtasim evne helal talha — portfolio,
      </motion.p>
      <motion.h1 className="hero-name" {...fade(0.08)}>
        Talha<span className="name-accent">.</span>
      </motion.h1>
      <motion.p className="hero-sub" {...fade(0.16)}>
        cs student, mostly,
      </motion.p>
      <motion.p className="hero-intro" {...fade(0.24)}>
        {heroIntro}
      </motion.p>
      <motion.div className="hero-links" {...fade(0.32)}>
        <a
          className="tlink"
          href="https://github.com/KobiTalha"
          target="_blank"
          rel="noreferrer"
        >
          github ↗
        </a>
        <a className="tlink" href={`mailto:${profile.email}`}>
          email ↗
        </a>
        <a className="tlink" href="#work">
          stuff i made ↓
        </a>
      </motion.div>
      <motion.p className="hero-note" {...fade(0.4)}>
        <span className="hand-note">
          <span className="washi">psst — i build things for the web</span>
        </span>
      </motion.p>
    </section>
  );
}
