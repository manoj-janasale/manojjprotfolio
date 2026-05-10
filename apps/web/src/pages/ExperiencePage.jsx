import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ExperienceCard from '@/components/ExperienceCard.jsx';

const ExperiencePage = () => {
  const experiences = [
    {
      title: 'Software Development Engineer 1 - SDE 1',
      company: 'F5',
      duration: 'Sep 2025 - April 2026',
      responsibilities: [
        'Delivered a feature that invloved Moving Ongoings from SRE model repositories to respective SAAS service repositories',
        'Worked on a Bugs related to Support tickets, user automated onboarding (ASB)',
        'Frequently worked on resolving CVE blockers on the SAAS repositories thus unblocking developers on the master as well as release branches and ensured Fedramp compliance related to SAAS repositories on a monthly basis.',
        'Worked on increasing the maximum threshold to remove service credentials corresponding to a given customer(tenant).',
      ],
      technologies: ['Golang', 'Kubernetes'],
    },
    {
      title: 'Technical Intern',
      company: 'F5',
      duration: 'Jan 2025 - April 2025',
      responsibilities: [
        'Worked on improving the UT (Unit test) Coverage for one of the internal SAAS repositories',
        'Authored Golang script related to customer onboarding (tenant provisoning) on a weekly basis',
        'Worked on enhancing the logging thereby improving debuggability',
        'Worked on bringing up new custom APIs as per reuqirement via SCHEMA change and corresponding implementations in service repositories',
      ],
      technologies: ['Golang', 'Kubernetes'],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Experience - Manoj J | Backend Engineering Career</title>
        <meta
          name="description"
          content="Professional experience as a backend engineer, building scalable systems and leading technical initiatives at CloudScale Technologies, DataFlow Systems, and TechCore Solutions."
        />
      </Helmet>

      <Header />

      <main className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Experience
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              My professional journey building backend systems and leading technical initiatives.
            </p>
          </motion.div>

          <div className="space-y-0">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ExperienceCard experience={experience} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ExperiencePage;