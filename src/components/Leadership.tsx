import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiTrophy, FiStar } from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';

const Leadership: React.FC = () => {
  const achievements = [
    {
      title: 'Technical Coordinator',
      organization: 'Disha, The Guidance Committee',
      description: 'Led technical team of 10 members with zero downtime during major events',
      icon: FiUsers,
      color: '#FF6B6B',
      category: 'Leadership',
    },
    {
      title: '1st Place Winner',
      organization: 'InnoTech Insight 2024 Quiz',
      description: 'Secured first position in prestigious technology quiz competition',
      icon: FaTrophy,
      color: '#4ECDC4',
      category: 'Competition',
    },
    {
      title: '3rd Place Winner',
      organization: 'National Hackathon 3.0',
      description: 'Achieved third position among hundreds of teams nationwide',
      icon: FiAward,
      color: '#45B7D1',
      category: 'Hackathon',
    },
    {
      title: 'Co-Author',
      organization: 'IC3SE 2024 Conference',
      description: 'Published research on Predictive Modeling for Breast Cancer Diagnosis',
      icon: FiStar,
      color: '#96CEB4',
      category: 'Research',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      Leadership: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
      Competition: 'bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400',
      Hackathon: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
      Research: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    };
    return colors[category as keyof typeof colors] || colors.Leadership;
  };

  return (
    <section id="leadership" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Leadership & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
            Recognition for technical leadership, competitive achievements, and research contributions
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              variants={cardVariants}
              className="group relative"
            >
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 hover:border-accent/30 relative overflow-hidden">
                
                {/* Background gradient overlay on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `linear-gradient(135deg, ${achievement.color}20, ${achievement.color}10)` }}
                />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Category badge */}
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(achievement.category)}`}>
                      {achievement.category}
                    </span>
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${achievement.color}20` }}
                    >
                      <achievement.icon 
                        size={24} 
                        style={{ color: achievement.color }}
                      />
                    </motion.div>
                  </div>

                  {/* Achievement title */}
                  <h3 className="font-orbitron text-xl font-semibold text-gray-800 dark:text-white mb-2 group-hover:text-accent transition-colors duration-300">
                    {achievement.title}
                  </h3>

                  {/* Organization */}
                  <p className="text-accent font-medium mb-4">
                    {achievement.organization}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                    <div 
                      className="w-full h-full rounded-full"
                      style={{ backgroundColor: achievement.color }}
                    />
                  </div>
                </div>

                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ 
                    boxShadow: `0 0 30px ${achievement.color}40`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats section */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-accent/10 via-blue-500/10 to-accent/10 rounded-2xl p-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <motion.div
                className="text-3xl md:text-4xl font-orbitron font-bold text-accent mb-2"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                10+
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Team Members Led</p>
            </div>
            <div>
              <motion.div
                className="text-3xl md:text-4xl font-orbitron font-bold text-accent mb-2"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                0
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Event Downtimes</p>
            </div>
            <div>
              <motion.div
                className="text-3xl md:text-4xl font-orbitron font-bold text-accent mb-2"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                3
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Competition Wins</p>
            </div>
            <div>
              <motion.div
                className="text-3xl md:text-4xl font-orbitron font-bold text-accent mb-2"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                1
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Research Publication</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-accent/10 rounded-full"
            style={{
              left: `${10 + (i * 20)}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Leadership;