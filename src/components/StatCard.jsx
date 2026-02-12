import { motion } from 'framer-motion';

export const StatCard = ({ number, label, icon: Icon }) => {
  return (
    <motion.div
      className="glass rounded-lg p-6 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(99, 102, 241, 0.2)' }}
    >
      {Icon && (
        <motion.div
          className="flex justify-center mb-4"
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-8 h-8 text-primary" />
        </motion.div>
      )}
      <motion.div
        className="text-4xl font-bold gradient-text mb-2"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {number}
      </motion.div>
      <p className="text-slate-600 dark:text-slate-400 text-sm">{label}</p>
    </motion.div>
  );
};
