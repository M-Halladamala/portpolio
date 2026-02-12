import { motion } from 'framer-motion';

export const Badge = ({ children, variant = 'primary', icon: Icon }) => {
  const variants = {
    primary: 'bg-primary/20 text-primary dark:bg-primary/10',
    secondary: 'bg-secondary/20 text-secondary dark:bg-secondary/10',
    success: 'bg-green-500/20 text-green-600 dark:text-green-400',
    warning: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400',
  };

  return (
    <motion.span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]}`}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
    >
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </motion.span>
  );
};
