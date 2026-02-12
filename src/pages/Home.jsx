import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCode, FiLayout, FiDatabase, FiGitBranch, FiZap, FiTarget } from 'react-icons/fi';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { SkillCard } from '../components/SkillCard';
import { ServiceCard } from '../components/ServiceCard';
import { StatCard } from '../components/StatCard';
import { Badge } from '../components/Badge';
import { projects } from '../data/projects';
import { skills } from '../data/skills';

export const Home = () => {
  const featuredProjects = projects.slice(0, 3);
  const frontendSkills = skills.frontend.slice(0, 4);

  const services = [
    {
      icon: FiCode,
      title: 'Full Stack Development',
      description: 'Building complete web applications using MERN stack with modern best practices.',
    },
    {
      icon: FiLayout,
      title: 'Responsive Design',
      description: 'Creating beautiful, responsive interfaces that work seamlessly on all devices.',
    },
    {
      icon: FiDatabase,
      title: 'Database Design',
      description: 'Designing efficient database schemas with MongoDB and MySQL.',
    },
    {
      icon: FiGitBranch,
      title: 'Version Control',
      description: 'Managing code with Git and GitHub following best practices.',
    },
    {
      icon: FiZap,
      title: 'Performance',
      description: 'Optimizing applications for speed and efficiency.',
    },
    {
      icon: FiTarget,
      title: 'Problem Solving',
      description: 'Debugging and solving complex technical challenges.',
    },
  ];

  const stats = [
    { number: '3+', label: 'Projects Completed', icon: FiCode },
    { number: '20+', label: 'Technologies', icon: FiZap },
    { number: '100%', label: 'Dedication', icon: FiTarget },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* About Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="About Me"
            subtitle="Entry-level Full Stack Developer with MERN stack expertise"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="glass rounded-lg p-8">
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                I'm an entry-level Full Stack Developer specializing in the MERN stack. I have hands-on experience 
                building responsive web applications and working with modern technologies.
              </p>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Currently working as a Software Development Engineer / Intern at Nighan2 Labs Pvt. Ltd., where I develop 
                full-stack applications, integrate AWS services, and collaborate in Agile teams.
              </p>
              <Link
                to="/about"
                className="inline-block px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-smooth"
              >
                Learn More
              </Link>
            </div>
            <motion.div
              className="glass rounded-lg p-8 h-64 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                <span className="text-6xl">👨‍💻</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Featured Projects"
            subtitle="A selection of my recent work and side projects"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/projects"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-smooth"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Skills"
            subtitle="Technologies and tools I work with"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {frontendSkills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/skills"
              className="inline-block px-8 py-3 rounded-lg glass hover:glass-light font-semibold transition-smooth"
            >
              View All Skills
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="What I Offer"
            subtitle="Services and expertise I provide"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Tech Stack"
            subtitle="Technologies I work with"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'GitHub', 'AWS', 'Python'].map((tech) => (
              <motion.div
                key={tech}
                className="glass rounded-lg p-4 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <Badge variant="primary">{tech}</Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="glass rounded-xl p-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's Work Together
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
              Have a project in mind? Let's discuss how I can help bring your ideas to life.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-smooth"
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
