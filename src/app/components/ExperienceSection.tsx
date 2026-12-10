"use client";

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const timeline = [
  {
    icon: GraduationCap,
    title: 'Information Technology (Year 2)',
    org: 'Rwanda Polytechnic, Musanze College',
    period: 'Current',
    points: ['Studying networking, server administration, database administration, OOP with Java and web development with PHP.'],
  },
  {
    icon: Briefcase,
    title: 'Frontend Trainee',
    org: 'SheCanCode',
    period: 'Training program',
    points: [
      'Developed and maintained responsive, accessible user interfaces using React and Next.js.',
      'Worked with UI/UX designers to turn Figma mockups into high-quality, pixel-perfect web pages.',
      'Optimized frontend performance with code-splitting, lazy loading and efficient rendering.',
      'Trained in Java fundamentals, database management systems, HTML5, CSS, Tailwind CSS and Bootstrap 5.',
      'Backend and database work: PHP, database systems, API integration and authentication systems.',
    ],
  },
  {
    icon: GraduationCap,
    title: 'Software Development',
    org: 'Ecole Technique Saint Kizito (ETS)',
    period: 'Sept 2021 – July 2024',
    points: ['Built a strong foundation in software engineering principles, programming and web development.'],
  },
  {
    icon: Award,
    title: 'Digital Competence Passport',
    org: 'Digital Skills Foundation × Ministry of Education Rwanda',
    period: 'Certification',
    points: ['Certified in foundational digital skills.'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 bg-white dark:bg-gray-950 scroll-mt-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white text-center">Experience & education</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 text-center">Where I&apos;ve learned and grown</p>

        <ol className="mt-12 relative border-l-2 border-blue-200 dark:border-blue-900 ml-4">
          {timeline.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="mb-12 ml-10 last:mb-0"
              >
                <span className="absolute -left-[21px] flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white ring-4 ring-white dark:ring-gray-950">
                  <Icon size={18} />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <span className="text-sm text-blue-600 dark:text-blue-400">{item.period}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">{item.org}</p>
                <ul className="mt-3 space-y-2 list-disc ml-5 text-gray-600 dark:text-gray-400">
                  {item.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
