"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Medical Insurance Cost Regression",
    description:
      "Forecasting personal medical insurance charges using linear and polynomial regression models based on demographic and health-related features.",
    tags: ["Python", "Regression", "Scikit-learn", "Pandas"],
    href: "https://github.com/Evrenali19/medical-insurance-cost-regression",
    featured: true,
  },
  {
    title: "Naive Bayes & More on Iris",
    description:
      "Exploring multiple classification algorithms — Naive Bayes, KNN, and Decision Trees — on the classic Iris dataset with comparative analysis.",
    tags: ["Python", "Classification", "Naive Bayes", "Scikit-learn"],
    href: "https://github.com/Evrenali19/naive-bayes-and-more-on-iris",
    featured: false,
  },
  {
    title: "Crab Age Prediction",
    description:
      "Predictive modeling project to estimate crab age from physical measurements using regression and ensemble techniques.",
    tags: ["Python", "Regression", "EDA", "Jupyter"],
    href: "https://github.com/Evrenali19/CrabAgePredictionProject",
    featured: false,
  },
  {
    title: "Income Evaluation",
    description:
      "Binary classification model to predict whether an individual's income exceeds $50K based on census data features.",
    tags: ["Python", "Classification", "Census Data", "ML"],
    href: "https://github.com/Evrenali19/income-evaluation",
    featured: false,
  },
  {
    title: "Gym Crowdedness Analysis",
    description:
      "Data analysis project exploring gym occupancy patterns to predict busy periods using time-series and statistical methods.",
    tags: ["Python", "Data Analysis", "Time Series", "Visualization"],
    href: "https://github.com/Evrenali19/gym-crowdedness",
    featured: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-xs font-semibold tracking-widest text-blue-500 uppercase mb-4"
        >
          Projects
        </motion.p>
        <motion.h2
          custom={0.05}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-4xl md:text-5xl font-bold text-white mb-3"
        >
          Machine Learning & Data Science
        </motion.h2>
        <motion.p
          custom={0.1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-[#555] text-base mb-12 max-w-xl"
        >
          A collection of ML projects built with Python, Scikit-learn, and data
          science tooling. All source code available on GitHub.
        </motion.p>

        {/* Featured project */}
        <motion.a
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          className="card-bg card-hover group block rounded-2xl p-8 mb-4 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/25 text-blue-400">
                  Featured
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {featured.title}
              </h3>
              <p className="text-[#666] text-sm leading-relaxed mb-5">
                {featured.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5 rounded-full bg-[#151515] border border-[#222] text-[#666]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="text-[#444] group-hover:text-blue-400 transition-colors mt-1 shrink-0">
              <ArrowIcon />
            </span>
          </div>
        </motion.a>

        {/* Rest of projects */}
        <div className="grid sm:grid-cols-2 gap-4">
          {rest.map((project, i) => (
            <motion.a
              key={project.title}
              custom={0.2 + i * 0.08}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-bg card-hover group block rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-base font-semibold text-white leading-snug">
                  {project.title}
                </h3>
                <span className="text-[#444] group-hover:text-blue-400 transition-colors mt-0.5 shrink-0">
                  <ArrowIcon />
                </span>
              </div>
              <p className="text-[#555] text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full bg-[#151515] border border-[#1e1e1e] text-[#555]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          custom={0.6}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-8 text-center"
        >
          <a
            href="https://github.com/Evrenali19"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#555] hover:text-white transition-colors"
          >
            View all repositories on GitHub
            <ArrowIcon />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
