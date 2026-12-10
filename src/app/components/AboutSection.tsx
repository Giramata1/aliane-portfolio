"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 flex items-center justify-center px-6 bg-gray-100 dark:bg-gray-900 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white text-center">About me</h2>
        <p className="text-lg text-blue-600 dark:text-blue-400 mt-2 text-center">Clean code, thoughtful design</p>

        <div className="mt-12 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-2/5 flex justify-center">
            <Image
              src="/images/aliane-square.jpg"
              alt="Portrait of MUGENI Giramata Aliane"
              width={520}
              height={520}
              className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-lg border-4 border-white dark:border-gray-800"
            />
          </div>

          <div className="md:w-3/5 text-left">
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              I&apos;m <strong className="text-gray-800 dark:text-white">MUGENI Giramata Aliane</strong>, a software
              developer based in Kacyiru, Kigali, and a Year 2 Information Technology student at Rwanda Polytechnic,
              Musanze College. Before university I studied software development at Ecole Technique Saint Kizito
              (ETS) from 2021 to 2024, and I sharpened my frontend skills as a trainee with SheCanCode.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg leading-relaxed">
              I work mostly with <strong className="text-gray-800 dark:text-white">React, Next.js, JavaScript and Tailwind CSS,Java</strong>,
              and I&apos;ve built projects like an HR management dashboard, a journal app, a book manager and a weather app.
              On the backend I&apos;ve worked with PHP, databases, API integration and authentication systems.
              I enjoy turning Figma designs into pixel-perfect, accessible pages that work well on every screen.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg leading-relaxed">
              I speak English and Kinyarwanda fluently, and I hold the Digital Competence Passport from the Digital
              Skills Foundation in partnership with Rwanda&apos;s Ministry of Education.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Year 2 IT student', 'Frontend developer & Backend developer', 'SheCanCode trainee'].map((t) => (
                <span key={t} className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm">{t}</span>
              ))}
            </div>
            <a
              href="/Aliane_Giramata_Resume.pdf"
              download="Mugeni_Giramata_Aliane_Resume.pdf"
              className="mt-8 inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-300 shadow-md"
            >
             
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
