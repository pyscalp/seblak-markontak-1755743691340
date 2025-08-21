import React from 'react';
import Card from './Card';
import * as LucideIcons from 'lucide-react';

/**
 * @param {object} props
 * @param {import('../utils/data').Service} props.service - Service data object.
 */
function ServiceCard({ service }) {
  const IconComponent = LucideIcons[service.icon];

  return (
    <Card className="flex flex-col items-center text-center p-6">
      <div className="text-primary mb-4">
        {IconComponent && <IconComponent size={60} strokeWidth={1.5} />}
      </div>
      <h3 className="text-2xl font-bold mb-3 text-textDark font-heading">{service.name}</h3>
      <p className="text-textDark/80 mb-4 flex-grow">{service.description}</p>
      <div className="text-2xl font-bold text-primary mb-4">{service.price}</div>
      <ul className="text-sm text-gray-600 list-disc list-inside text-left w-full px-4">
        {service.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </Card>
  );
}

export default ServiceCard;