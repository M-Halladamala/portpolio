import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { skills } from '../data/skills';

export const About = () => {
  const allSkills = [...skills.frontend, ...skills.backend, ...skills.database, ...skills.tools];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="About Me" />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Image */}
            <motion.div
              className="glass rounded-lg p-8 h-96 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                <span className="text-8xl">👨‍💻</span>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-4">Hi, I'm Maheshwari Halladamala</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Entry-level Software Developer with hands-on experience in Full Stack Web Development using the MERN stack. 
                Strong understanding of SDLC, OOP concepts, debugging, and problem solving.
              </p>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                I'm passionate about building responsive web applications and collaborating in Agile environments. 
                Currently working as a Software Development Engineer / Intern at Nighan2 Labs Pvt. Ltd., where I develop 
                full-stack applications, integrate AWS services, and follow best practices in software development.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                I'm always eager to learn new technologies and take on challenging projects that help me grow as a developer. 
                My focus is on writing clean, maintainable code and delivering quality solutions.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Career Objective */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Career Objective" />
          <motion.div
            className="glass rounded-lg p-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              To secure a challenging position as a Software Developer where I can leverage my expertise in Full Stack Web Development 
              (MERN stack) to build scalable, efficient, and user-centric applications. I aim to contribute to innovative projects, 
              collaborate with talented teams, and continuously enhance my technical skills while following industry best practices 
              and SDLC methodologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Education" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                degree: "Bachelor of Computer Applications (BCA)",
                school: "Rani Channamma University, Belagavi",
                year: "Pursuing",
                details: "Currently pursuing BCA degree with focus on software development and computer science fundamentals.",
              },
              {
                degree: "PUC (12th)",
                school: "KLE's SSMS PU College, Athani",
                year: "Completed - 81.83%",
                details: "Pre-University Course completed with distinction.",
              },
            ].map((edu, index) => (
              <motion.div
                key={index}
                className="glass rounded-lg p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-bold mb-2">{edu.degree}</h3>
                <p className="text-primary font-semibold text-sm mb-2">{edu.school}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">{edu.year}</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Summary */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Tech Stack" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allSkills.slice(0, 12).map((skill) => (
              <motion.div
                key={skill.name}
                className="glass rounded-lg p-4 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <p className="font-semibold text-sm">{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
