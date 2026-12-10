"use client";

import React from 'react';
import { motion } from 'framer-motion';

const technicalSkills = [
  { category: 'Programming languages', skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'HTML & CSS'] },
  { category: 'Frameworks & styling', skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap 5', 'Responsive web design'] },
  { category: 'Backend & data', skills: ['PHP', 'Firebase', 'Database management systems', 'REST APIs', 'Authentication (Clerk, Firebase)'] },
  { category: 'Testing & tools', skills: ['Jest', 'React Testing Library', 'Git', 'GitHub', 'VS Code', 'Figma handoff'] },
];

const professionalSkills = [
  'SEO marketing & keyword optimization',
  'Strategic & creative problem solving',
  'Attention to detail & UX-focused design',
  'Effective communication & team collaboration',
  'Market research',
];

const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Kinyarwanda', level: 'Fluent' },
];

const ProfessionalSkillsSection = () => (
  <section id="skills" className="py-24 bg-gray-50 dark:bg-gray-900 scroll-mt-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Skills</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          The tools I use to design, build and test web applications
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Technical skills</h3>
          <div className="space-y-8">
            {technicalSkills.map((group) => (
              <div key={group.category}>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-blue-50 dark:bg-gray-700 text-blue-800 dark:text-blue-200 rounded-lg font-medium text-sm border border-blue-100 dark:border-gray-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Professional skills</h3>
            <ul className="space-y-3">
              {professionalSkills.map((skill) => (
                <li key={skill} className="flex items-center p-3 bg-blue-50 dark:bg-gray-700 rounded-lg">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 shrink-0"></span>
                  <span className="text-gray-800 dark:text-gray-200 font-medium">{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Languages</h3>
            <ul className="space-y-3">
              {languages.map((l) => (
                <li key={l.name} className="flex justify-between">
                  <span className="font-medium text-gray-800 dark:text-gray-200">{l.name}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ProfessionalSkillsSection;
