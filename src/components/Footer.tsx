import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiCode, FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  const socialLinks = [
    {
      icon: FiLinkedin,
      href: 'https://linkedin.com/in/choudhary-bhargavi',
      label: 'LinkedIn',
    },
    {
      icon: FiGithub,
      href: 'https://github.com/choudhary-bhargavi',
      label: 'GitHub',
    },
    {
      icon: FiMail,
      href: 'mailto:bhargavic1310@gmail.com',
      label: 'Email',
    },
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Publications', href: '#publications' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-orbitron text-2xl font-bold gradient-text mb-4">
              Bhargavi Choudhary
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              Computer Science Engineering student passionate about AI-driven innovation, 
              building scalable solutions, and contributing to cutting-edge research in 
              machine learning and web development.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300 hover:text-primary"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-orbitron font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-accent transition-colors duration-300 text-left"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-orbitron font-semibold text-white mb-6">Get In Touch</h4>
            <div className="space-y-3 text-gray-400">
              <p>bhargavic1310@gmail.com</p>
              <p>+91 80065 63018</p>
              <p>Roorkee, India</p>
            </div>
            
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-2">Available for:</p>
              <div className="flex flex-wrap gap-2">
                {['Internships', 'Research', 'Collaborations'].map((item) => (
                  <span
                    key={item}
                    className="bg-accent/20 text-accent px-2 py-1 rounded text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p
              className="text-gray-400 text-sm flex items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Made with <FiHeart className="text-accent mx-1" size={14} /> and <FiCode className="text-accent mx-1" size={14} /> by Bhargavi Choudhary
            </motion.p>
            <motion.p
              className="text-gray-500 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              © {new Date().getFullYear()} All rights reserved.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-accent rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.5, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;