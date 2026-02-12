import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

export const TestimonialCard = ({ name, role, text, image }) => {
  return (
    <motion.div
      className="glass rounded-lg p-6"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <FiStar key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-slate-600 dark:text-slate-400 mb-4 italic">"{text}"</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
          {image || name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-sm">{name}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};
