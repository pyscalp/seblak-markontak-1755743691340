import React from 'react';
import Card from './Card';
import { Quote } from 'lucide-react';

/**
 * @param {object} props
 * @param {import('../utils/data').Testimonial} props.testimonial - Testimonial data object.
 */
function TestimonialCard({ testimonial }) {
  return (
    <Card className="text-center p-6 flex flex-col items-center">
      <Quote size={40} className="text-primary mb-4" />
      <p className="text-lg italic text-textDark mb-6">"{testimonial.quote}"</p>
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-primary">
        <img
          src={testimonial.avatar}
          alt={`Avatar of ${testimonial.name}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <h4 className="text-xl font-semibold text-textDark">{testimonial.name}</h4>
      <p className="text-primary text-sm">{testimonial.role}</p>
    </Card>
  );
}

export default TestimonialCard;