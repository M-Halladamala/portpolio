import { motion } from 'framer-motion';

export const SkillCard = ({ skill }) => {
  return (
    <motion.div
      className="glass rounded-lg p-4"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold text-sm">{skill.name}</h4>
        <span className="text-xs font-bold text-primary">{skill.level}%</span>
      </div>
      <div className="w-full h-2 bg-white/10 dark:bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
        />
      </div>
    </motion.div>
  );
};
