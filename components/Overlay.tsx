"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

type OverlayProps = {
  scrollYProgress: MotionValue<number>;
};

export default function Overlay({ scrollYProgress }: OverlayProps) {
  const section1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.24], [1, 1, 0]);
  const section1Y = useTransform(scrollYProgress, [0, 0.24], [0, -40]);

  const section2Opacity = useTransform(scrollYProgress, [0.2, 0.32, 0.46], [0, 1, 0]);
  const section2Y = useTransform(scrollYProgress, [0.2, 0.46], [48, -48]);

  const section3Opacity = useTransform(scrollYProgress, [0.48, 0.64, 0.82], [0, 1, 0]);
  const section3Y = useTransform(scrollYProgress, [0.48, 0.82], [56, -56]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <motion.div
        style={{ opacity: section1Opacity, y: section1Y }}
        className="absolute inset-0 flex items-center justify-center px-6"
      >
        <div className="max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/70">Blockchain Portfolio</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white md:text-7xl">
            Senior Blockchain Developer.
            <br />
            Secure Web3 Systems.
          </h1>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: section2Opacity, y: section2Y }}
        className="absolute inset-0 flex items-center justify-start px-6 md:px-16"
      >
        <div className="max-w-xl text-left">
          <p className="text-sm uppercase tracking-[0.22em] text-cyan-300/90">Execution</p>
          <h2 className="mt-3 text-3xl font-medium leading-tight text-white md:text-6xl">
            I build production-grade blockchain products.
          </h2>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: section3Opacity, y: section3Y }}
        className="absolute inset-0 flex items-center justify-end px-6 md:px-16"
      >
        <div className="max-w-xl text-right">
          <p className="text-sm uppercase tracking-[0.22em] text-violet-300/90">Philosophy</p>
          <h2 className="mt-3 text-3xl font-medium leading-tight text-white md:text-6xl">
            Bridging research, security, and engineering.
          </h2>
        </div>
      </motion.div>
    </div>
  );
}