import { motion } from 'framer-motion';

export const GradientButton = ({ children, onClick, variant = 'primary', size = 'md', ...props }) => {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variants = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white',
    secondary: 'glass hover:glass-light',
    outline: 'border-2 border-primary text-primary hover:bg-primary/10',
  };

  return (
    <motion.button
      onClick={onClick}
      className={`rounded-lg font-semibold transition-smooth ${sizes[size]} ${variants[variant]}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};
