import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { TestimonialCard } from '../components/TestimonialCard';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Nighan2 Labs Team',
      role: 'Current Employer',
      text: 'Maheshwari is a dedicated developer who quickly grasps new concepts and delivers quality work. Great team player!',
    },
    {
      name: 'Project Mentor',
      role: 'Technical Mentor',
      text: 'Excellent problem-solving skills and commitment to learning. Shows great potential in full-stack development.',
    },
    {
      name: 'Peer Developer',
      role: 'Colleague',
      text: 'Always willing to help and collaborate. Brings fresh ideas and enthusiasm to every project.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="What People Say"
            subtitle="Feedback from colleagues and mentors"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
