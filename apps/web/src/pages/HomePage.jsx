import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code2, Database, Server } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const HomePage = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Backend Architecture',
      description: 'Architecting scalable and resilient backend systems across authentication, quantitative finance, and mobility platforms',
    },
    {
      icon: Database,
      title: 'Database Optimization',
      description: 'Expert in PostgreSQL, MongoDB, and Redis for high-performance systems',
    },
    {
      icon: Server,
      title: 'Cloud Infrastructure',
      description: 'Deploying and managing containerized applications with Docker and Kubernetes',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Manoj J - Backend Engineer | Golang & C/C++ Specialist</title>
        <meta
          name="description"
          content="Backend Engineer specializing in Golang, C/C++, and scalable system design. Building high-performance APIs and distributed systems."
        />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20 pb-16">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1507146815454-9faa99d579aa)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="flex-shrink-0"
              >
                <img
                  src="https://horizons-cdn.hostinger.com/a31aa958-d8f9-4688-afda-0b62a135f6b7/9a2698eec7612bb652c097648022622e.jpg"
                  alt="Professional photo of Manoj J wearing glasses and striped shirt, taken outdoors by a river with natural greenery in background"
                  className="profile-circle"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center md:text-left flex-1 max-w-2xl"
              >
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Hi, I'm <span className="text-primary">Manoj J</span>
                </h1>
                <p className="text-xl md:text-2xl font-semibold text-muted-foreground mb-4">
                  Backend & Systems Engineer
                </p>
                <p className="text-lg md:text-xl text-muted-foreground mb-10">
                  Tech stacks : Python, Golang, C/C++,Flutter
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button
                    asChild
                    size="lg"
                    className="transition-all duration-200 active:scale-[0.98]"
                  >
                    <Link to="/projects">
                      View My Projects
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="transition-all duration-200 active:scale-[0.98]"
                  >
                    <Link to="/contact">Get In Touch</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Building scalable systems across backend infrastructure, secure authentication, quantitative finance, and mobility-tech
              </h2>
              <p className="text-base leading-relaxed text-card-foreground/80">
                Software Engineer with experience building scalable backend systems and production-grade APIs using Golang at F5￼. Built projects across secure authentication infrastructure (OIDC/PKCE SSO gateway), quantitative trading and volatility backtesting platforms, and a cross-platform Flutter mobility application for discovering nearby parking spots. Passionate about distributed systems, cloud-native architectures, and building real-world products end-to-end.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={index % 2 === 0 ? 'md:order-1' : 'md:order-2'}
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <highlight.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                      <p className="text-base leading-relaxed text-card-foreground/80">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default HomePage;