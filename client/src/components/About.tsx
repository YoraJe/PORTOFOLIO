import { motion } from 'framer-motion';
import { Award, Briefcase, Heart } from 'lucide-react';
import SkillRadar from './SkillRadar';

export default function About() {
  const stats = [
    { icon: Award, label: 'Projects Completed', value: '50+' },
    { icon: Briefcase, label: 'Years Experience', value: '8+' },
    { icon: Heart, label: 'Satisfied Clients', value: '100+' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6"
            >
              About <span className="text-accent">Me</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-foreground/80 mb-6 leading-relaxed"
            >
              I'm a passionate creative professional dedicated to delivering exceptional design and professional services. With years of experience in branding, web design, and creative direction, I help businesses and individuals tell their stories through beautiful, functional design.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-foreground/80 mb-8 leading-relaxed"
            >
              My approach combines strategic thinking with artistic excellence, ensuring every project not only looks stunning but also achieves its goals. I believe in creating work that makes a lasting impression.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => alert('CV Download will be available soon!')}
                className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download CV
              </motion.button>
              <motion.a
                href="#contact"
                className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Talk
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Stats */}
          <motion.div
            className="grid grid-cols-1 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-8 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors group"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                      <Icon className="text-accent" size={24} />
                    </div>
                    <div>
                      <div className="text-3xl font-display font-bold text-accent mb-1">
                        {stat.value}
                      </div>
                      <div className="text-foreground/70 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          className="mt-20 pt-20 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-3xl font-display font-bold text-foreground mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Skills & <span className="text-accent">Expertise</span>
          </motion.h3>

          {/* Skill Radar Chart */}
          <motion.div
            className="mb-16 flex justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <SkillRadar
              skills={[
                { name: 'Web Design', level: 95 },
                { name: 'UI/UX', level: 90 },
                { name: 'Branding', level: 88 },
                { name: 'Photography', level: 85 },
                { name: 'Motion Design', level: 82 },
                { name: 'Project Mgmt', level: 80 },
              ]}
              size={400}
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              'Brand Strategy',
              'Web Design',
              'UI/UX Design',
              'Photography',
              'Art Direction',
              'Copywriting',
              'Motion Design',
              'Project Management',
            ].map((skill) => (
              <motion.div
                key={skill}
                variants={itemVariants}
                className="p-4 bg-card rounded-lg border border-border text-center hover:border-accent/50 hover:bg-accent/5 transition-all group cursor-pointer"
                whileHover={{ y: -2 }}
              >
                <span className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {skill}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
