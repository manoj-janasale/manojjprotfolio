import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Github, Code2, Trophy } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';
import { Card, CardContent } from '@/components/ui/card';

const ContactPage = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'manojjanasale262002@gmail.com',
      href: '',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'https://github.com/manoj-janasale',
      href: 'https://github.com/manoj-janasale',
    },
    {
      icon: Code2,
      label: 'LeetCode',
      value: 'leetcode.com/manojj',
      href: 'https://leetcode.com/manojj',
    },
    {
      icon: Trophy,
      label: 'Codeforces',
      value: 'codeforces.com/profile/manojj',
      href: 'https://codeforces.com/profile/manojj',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact - Manoj J | Get In Touch</title>
        <meta
          name="description"
          content="Get in touch with Manoj J for backend engineering opportunities, collaborations, or technical discussions. Available via email, GitHub, LeetCode, and Codeforces."
        />
      </Helmet>

      <Header />

      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h1
              className="text-4xl md:text-5xl font-bold leading-tight mb-4"
              style={{ letterSpacing: '-0.02em' }}
            >
              Get In Touch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm always open to discussing new projects, technical challenges, or opportunities to collaborate.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <Card key={index} className="hover:shadow-md transition-all duration-300">
                    <CardContent className="p-4">
                      <a
                        href={method.href}
                        target={method.href.startsWith('http') ? '_blank' : undefined}
                        rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-4 group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                          <method.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">{method.label}</p>
                          <p className="text-base font-medium group-hover:text-primary transition-colors duration-200">
                            {method.value}
                          </p>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ContactPage;