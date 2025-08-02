'use client';

import React from 'react';
import { useDrag } from 'react-dnd';

const componentTypes = [
  { type: 'text', label: 'Text', icon: '📝' },
  { type: 'image', label: 'Image', icon: '🖼️' },
  { type: 'button', label: 'Button', icon: '🔘' },
  { type: 'container', label: 'Container', icon: '📦' },
  { type: 'hero', label: 'Hero Section', icon: '🎯' },
  { type: 'card', label: 'Card', icon: '🃏' },
];

const DraggableComponent: React.FC<{ type: string; label: string; icon: string }> = ({
  type, label, icon
}) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type: 'new-component', componentType: type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`p-4 bg-white border rounded-lg cursor-move hover:shadow-md transition-shadow ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-sm font-medium">{label}</div>
    </div>
  );
};

const ComponentLibrary: React.FC = () => {
  return (
    <div className="w-64 bg-gray-50 border-r p-4">
      <h3 className="text-lg font-semibold mb-4">Components</h3>
      <div className="grid grid-cols-2 gap-3">
        {componentTypes.map((comp) => (
          <DraggableComponent
            key={comp.type}
            type={comp.type}
            label={comp.label}
            icon={comp.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default ComponentLibrary;