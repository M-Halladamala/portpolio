import { motion } from 'framer-motion';

export const FeatureCard = ({ number, title, description, icon: Icon }) => {
  return (
    <motion.div
      className="glass rounded-lg p-6 relative overflow-hidden"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Background number */}
      <div className="absolute -right-8 -top-8 text-8xl font-bold opacity-5 text-primary">
        {number}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {Icon && (
          <motion.div
            className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4"
            whileHover={{ scale: 1.1 }}
          >
            <Icon className="w-6 h-6 text-primary" />
          </motion.div>
        )}
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm">{description}</p>
      </div>
    </motion.div>
  );
};
