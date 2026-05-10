import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';
import { Button } from '@/components/ui/button';

const ProjectsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const projects = [
    {
      name: 'Volatility arbitrage and Backtesting platform',
      description: 'virtual simulation of the trading strategy of the virtual money against a previous NSE values. Simulates how institutional desks identify and trade mispricing between implied volatility (IV) and realized volatility (RV), with realistic execution assumptions, risk controls, and performance analytics',
      technologies: ['Python','React'],
      githubUrl: 'https://github.com/manoj-janasale/Volatility-Arbitrage-Backtesting-Platform',
      demoUrl: null,
    },
    {
      name: 'QuickSlot - A guide to nearby available parking spots',
      description: 'A mobile application developed on flutter is a nearby parking spotter for 2/4 wheeler vehicle owners. This app helps find the parking spots within 2km of radius.',
      technologies: ['Dart','javascript','kotlin','swift'],
      githubUrl: 'https://github.com/getquickslot/Quickslot',
      demoUrl: null,
    },
  ];

  const technologies = ['all', 'Golang', 'C++', 'PostgreSQL', 'Docker', 'Kubernetes'];

  const filteredProjects =
    selectedFilter === 'all'
      ? projects
      : projects.filter((project) => project.technologies.includes(selectedFilter));

  return (
    <>
      <Helmet>
        <title>Projects - Manoj J | Backend Engineering Portfolio</title>
        <meta
          name="description"
          content="Explore my backend engineering projects including distributed systems, APIs, and performance-critical applications built with Golang and C++."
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
              Projects
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A collection of backend systems and tools I've built, focusing on performance, scalability, and reliability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <Button
                  key={tech}
                  variant={selectedFilter === tech ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedFilter(tech)}
                  className="transition-all duration-200 active:scale-[0.98]"
                >
                  {tech === 'all' ? 'All Projects' : tech}
                </Button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found for this filter.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProjectsPage;