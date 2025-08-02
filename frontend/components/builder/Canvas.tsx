'use client';

import React from 'react';
import { useDrop } from 'react-dnd';
import { Component, DragItem } from '../../types';
import RenderComponent from './RenderComponent';

interface CanvasProps {
  components: Component[];
  onAddComponent: (type: string, position: number) => void;
  onUpdateComponent: (id: string, updates: Partial<Component>) => void;
  onDeleteComponent: (id: string) => void;
  onReorderComponents: (components: Component[]) => void;
  selectedComponent: string | null;
  onSelectComponent: (id: string | null) => void;
}

const Canvas: React.FC<CanvasProps> = ({
  components,
  onAddComponent,
  onUpdateComponent,
  onDeleteComponent,
  onReorderComponents,
  selectedComponent,
  onSelectComponent,
}) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'component',
    drop: (item: DragItem, monitor) => {
      if (item.type === 'new-component' && item.componentType) {
        onAddComponent(item.componentType, components.length);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`flex-1 bg-white p-8 min-h-screen ${
        isOver ? 'bg-blue-50' : ''
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {components.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-medium mb-2">Start Building</h3>
            <p>Drag components from the sidebar to start creating your website</p>
          </div>
        ) : (
          <div className="space-y-4">
            {components
              .sort((a, b) => a.position - b.position)
              .map((component) => (
                <div
                  key={component.id}
                  className={`relative group ${
                    selectedComponent === component.id
                      ? 'ring-2 ring-blue-500'
                      : ''
                  }`}
                  onClick={() => onSelectComponent(component.id)}
                >
                  <RenderComponent
                    component={component}
                    onUpdate={(updates) => onUpdateComponent(component.id, updates)}
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteComponent(component.id);
                      }}
                      className="bg-red-500 text-white p-1 rounded text-xs hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Canvas;