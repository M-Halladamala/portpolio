import { motion } from 'framer-motion';
import { FiBriefcase, FiBook, FiAward } from 'react-icons/fi';

export const TimelineItem = ({ item, index }) => {
  const icons = {
    work: FiBriefcase,
    education: FiBook,
    certification: FiAward,
  };

  const Icon = icons[item.type] || FiBriefcase;

  return (
    <motion.div
      className="flex gap-6 mb-8"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Timeline dot */}
      <div className="flex flex-col items-center">
        <motion.div
          className="w-12 h-12 rounded-full glass flex items-center justify-center mb-4"
          whileHover={{ scale: 1.1 }}
        >
          <Icon className="w-6 h-6 text-primary" />
        </motion.div>
        {index < 5 && <div className="w-1 h-16 bg-gradient-to-b from-primary to-transparent" />}
      </div>

      {/* Content */}
      <motion.div
        className="glass rounded-lg p-6 flex-1"
        whileHover={{ y: -5 }}
      >
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-primary font-semibold text-sm">{item.company}</p>
          </div>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap ml-4">
            {item.period}
          </span>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 text-xs rounded-full bg-primary/20 text-primary dark:bg-primary/10"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
