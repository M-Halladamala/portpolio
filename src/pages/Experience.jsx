import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { TimelineItem } from '../components/TimelineItem';
import { experience } from '../data/experience';

export const Experience = () => {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SectionTitle
            title="Experience & Timeline"
            subtitle="My professional journey and achievements"
          />

          {/* Timeline */}
          <motion.div
            className="mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {experience.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            className="mt-20 glass rounded-lg p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">What I'm Looking For</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              I'm interested in opportunities where I can:
            </p>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400">
              <li>✓ Work on challenging and impactful projects</li>
              <li>✓ Collaborate with talented and passionate teams</li>
              <li>✓ Continuously learn and grow as a developer</li>
              <li>✓ Contribute to open-source projects</li>
              <li>✓ Mentor junior developers and share knowledge</li>
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
