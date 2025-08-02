'use client';

import React, { useState } from 'react';
import { Component } from '../../types';

interface RenderComponentProps {
  component: Component;
  onUpdate: (updates: Partial<Component>) => void;
}

const RenderComponent: React.FC<RenderComponentProps> = ({ component, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleDoubleClick = () => setIsEditing(true);
  const handleBlur = () => setIsEditing(false);

  const updateProps = (key: string, value: any) => {
    onUpdate({
      props: { ...component.props, [key]: value }
    });
  };

  const renderEditableText = (text: string, className: string = '') => {
    if (isEditing) {
      return (
        <input
          type="text"
          value={text}
          onChange={(e) => updateProps('text', e.target.value)}
          onBlur={handleBlur}
          className={`${className} border-2 border-blue-500 outline-none`}
          autoFocus
        />
      );
    }
    return (
      <span className={className} onDoubleClick={handleDoubleClick}>
        {text}
      </span>
    );
  };

  switch (component.type) {
    case 'text':
      return (
        <div className="p-4">
          {renderEditableText(
            component.props.text || 'Double-click to edit text',
            `text-${component.props.size || 'base'} ${component.props.color || 'text-gray-900'}`
          )}
        </div>
      );

    case 'image':
      return (
        <div className="p-4">
          <img
            src={component.props.src || 'https://via.placeholder.com/400x200'}
            alt={component.props.alt || 'Image'}
            className="w-full h-auto rounded-lg"
            style={{ maxHeight: component.props.height || '200px' }}
          />
        </div>
      );

    case 'button':
      return (
        <div className="p-4">
          <button
            className={`px-6 py-3 rounded-lg font-medium ${
              component.props.variant === 'outline'
                ? 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {renderEditableText(component.props.text || 'Button Text')}
          </button>
        </div>
      );

    case 'container':
      return (
        <div
          className="p-8 border-2 border-dashed border-gray-300 rounded-lg"
          style={{
            backgroundColor: component.props.backgroundColor || 'transparent',
            minHeight: component.props.minHeight || '200px'
          }}
        >
          <div className="text-center text-gray-500">
            Container - Drop components here
          </div>
        </div>
      );

    case 'hero':
      return (
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white p-16 rounded-lg">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              {renderEditableText(component.props.title || 'Hero Title')}
            </h1>
            <p className="text-xl mb-8">
              {renderEditableText(component.props.subtitle || 'Hero subtitle text')}
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100">
              {renderEditableText(component.props.buttonText || 'Get Started')}
            </button>
          </div>
        </div>
      );

    case 'card':
      return (
        <div className="bg-white border rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-2">
            {renderEditableText(component.props.title || 'Card Title')}
          </h3>
          <p className="text-gray-600 mb-4">
            {renderEditableText(component.props.description || 'Card description')}
          </p>
          <button className="text-blue-500 hover:text-blue-600 font-medium">
            {renderEditableText(component.props.linkText || 'Learn More')}
          </button>
        </div>
      );

    default:
      return <div className="p-4 bg-gray-100 rounded">Unknown component type</div>;
  }
};

export default RenderComponent;