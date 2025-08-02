'use client';

import React from 'react';
import { Component } from '../../types';

interface PropertyPanelProps {
  component: Component | null;
  onUpdate: (updates: Partial<Component>) => void;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ component, onUpdate }) => {
  if (!component) {
    return (
      <div className="w-64 bg-gray-50 border-l p-4">
        <h3 className="text-lg font-semibold mb-4">Properties</h3>
        <p className="text-gray-500">Select a component to edit its properties</p>
      </div>
    );
  }

  const updateProps = (key: string, value: any) => {
    onUpdate({
      props: { ...component.props, [key]: value }
    });
  };

  const updateStyles = (key: string, value: any) => {
    onUpdate({
      styles: { ...component.styles, [key]: value }
    });
  };

  return (
    <div className="w-64 bg-gray-50 border-l p-4">
      <h3 className="text-lg font-semibold mb-4">Properties</h3>
      
      <div className="space-y-4">
        {component.type === 'text' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Text</label>
              <textarea
                value={component.props.text || ''}
                onChange={(e) => updateProps('text', e.target.value)}
                className="w-full p-2 border rounded text-sm"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Size</label>
              <select
                value={component.props.size || 'base'}
                onChange={(e) => updateProps('size', e.target.value)}
                className="w-full p-2 border rounded text-sm"
              >
                <option value="sm">Small</option>
                <option value="base">Base</option>
                <option value="lg">Large</option>
                <option value="xl">Extra Large</option>
              </select>
            </div>
          </>
        )}

        {component.type === 'image' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <input
                type="url"
                value={component.props.src || ''}
                onChange={(e) => updateProps('src', e.target.value)}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Alt Text</label>
              <input
                type="text"
                value={component.props.alt || ''}
                onChange={(e) => updateProps('alt', e.target.value)}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
          </>
        )}

        {component.type === 'button' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Button Text</label>
              <input
                type="text"
                value={component.props.text || ''}
                onChange={(e) => updateProps('text', e.target.value)}
                className="w-full p-2 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Variant</label>
              <select
                value={component.props.variant || 'solid'}
                onChange={(e) => updateProps('variant', e.target.value)}
                className="w-full p-2 border rounded text-sm"
              >
                <option value="solid">Solid</option>
                <option value="outline">Outline</option>
              </select>
            </div>
          </>
        )}

        <div className="border-t pt-4">
          <h4 className="font-medium mb-2">Spacing</h4>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs mb-1">Margin</label>
              <input
                type="number"
                value={component.styles?.margin || 0}
                onChange={(e) => updateStyles('margin', parseInt(e.target.value))}
                className="w-full p-1 border rounded text-xs"
              />
            </div>
            <div>
              <label className="block text-xs mb-1">Padding</label>
              <input
                type="number"
                value={component.styles?.padding || 0}
                onChange={(e) => updateStyles('padding', parseInt(e.target.value))}
                className="w-full p-1 border rounded text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;