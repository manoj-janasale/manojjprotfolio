import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Code2, Trophy } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/manoj-janasale',
      icon: Github,
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/Manojj2002/',
      icon: Code2,
    },
  ];

  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col justify-center items-center gap-8">
          <div className="text-center">
            <span className="text-sm font-semibold text-card-foreground tracking-wide uppercase">
              Connect
            </span>
            <div className="mt-4 flex gap-6 justify-center">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-card-foreground/70 hover:text-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col justify-center items-center gap-4">
          <p className="text-sm text-card-foreground/60">
            © {currentYear} Manoj J. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-sm text-card-foreground/60 hover:text-primary transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-sm text-card-foreground/60 hover:text-primary transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;