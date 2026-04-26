"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const stats = [
  { label: "University", value: "IYTE", sub: "Computer Engineering, 2nd Year" },
  { label: "Internship", value: "811 Lifesciences", sub: "Applied AI Engineer Intern" },
  { label: "Focus", value: "AI & ML", sub: "Data Science · NLP · Prediction" },
];

const skills = [
  "Python", "Machine Learning", "Scikit-learn", "Pandas", "NumPy",
  "Jupyter", "Data Visualization", "Regression", "Classification", "Next.js",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-xs font-semibold tracking-widest text-blue-500 uppercase mb-4"
        >
          About
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div>
            <motion.h2
              custom={0.1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
            >
              Building at the intersection of{" "}
              <span className="gradient-text">AI and engineering</span>
            </motion.h2>
            <motion.p
              custom={0.2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-[#666] text-base leading-relaxed mb-4"
            >
              I&apos;m a second-year Computer Engineering student at Izmir Institute
              of Technology, diving deep into artificial intelligence and data
              science. My academic work focuses on building predictive models and
              understanding machine learning fundamentals.
            </motion.p>
            <motion.p
              custom={0.3}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-[#666] text-base leading-relaxed"
            >
              As an Applied AI Engineer Intern at 811 Lifesciences, I work on
              real-world AI applications in the life sciences domain, turning
              research-grade models into production-ready tools.
            </motion.p>

            {/* Skills */}
            <motion.div
              custom={0.4}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-8 flex flex-wrap gap-2"
            >
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-3 py-1 rounded-full bg-[#111] border border-[#1f1f1f] text-[#777]"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Stat cards */}
          <div className="flex flex-col gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={0.2 + i * 0.1}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="card-bg card-hover rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mt-0.5 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-[#555] mb-1 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-white font-semibold text-base">{stat.value}</p>
                  <p className="text-[#666] text-sm mt-0.5">{stat.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
