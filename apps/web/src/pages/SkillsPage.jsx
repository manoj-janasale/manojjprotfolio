import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SkillCategory from '@/components/SkillCategory.jsx';

const SkillsPage = () => {
  const skillCategories = [
    {
      name: 'Programming Languages',
      skills: [
        { name: 'Golang', level: 'expert' },
        { name: 'C/C++', level: 'expert' },
        { name: 'Python', level: 'advanced' },
        { name: 'JavaScript', level: 'intermediate' },
      ],
    },
    {
      name: 'Databases',
      skills: [
        { name: 'PostgreSQL', level: 'expert' },
        { name: 'MongoDB', level: 'advanced' },
        { name: 'MySQL', level: 'advanced' },
      ],
    },
    {
      name: 'Tools & Platforms',
      skills: [
        { name: 'Docker', level: 'expert' },
        { name: 'Kubernetes', level: 'advanced' },
        { name: 'Git', level: 'expert' },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Skills - Manoj J | Technical Expertise</title>
        <meta
          name="description"
          content="Technical skills and expertise in backend engineering, including Golang, C/C++, databases, cloud platforms, and distributed systems."
        />
      </Helmet>

      <Header />

      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h1
              className="text-4xl md:text-5xl font-bold leading-tight mb-4"
              style={{ letterSpacing: '-0.02em' }}
            >
              Skills
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Technical expertise across programming languages, databases, cloud platforms, and modern backend technologies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SkillCategory category={category} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default SkillsPage;