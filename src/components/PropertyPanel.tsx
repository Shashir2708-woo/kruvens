import React from 'react';
import { Component } from '../types';

interface PropertyPanelProps {
  selectedComponent: Component | null;
  onUpdateComponent: (id: string, updates: Partial<Component>) => void;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({
  selectedComponent,
  onUpdateComponent
}) => {
  if (!selectedComponent) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-4">
        <div className="flex items-center justify-center h-full text-gray-500">
          <div className="text-center">
            <p className="mb-2">No component selected</p>
            <p className="text-sm">Select a component to edit its properties</p>
          </div>
        </div>
      </div>
    );
  }

  const updateProp = (key: string, value: any) => {
    onUpdateComponent(selectedComponent.id, {
      props: { ...selectedComponent.props, [key]: value }
    });
  };

  const updatePosition = (axis: 'x' | 'y', value: number) => {
    onUpdateComponent(selectedComponent.id, {
      position: { ...selectedComponent.position, [axis]: value }
    });
  };

  const updateSize = (dimension: 'width' | 'height', value: number) => {
    onUpdateComponent(selectedComponent.id, {
      size: { ...selectedComponent.size, [dimension]: value }
    });
  };

  const renderPropertyInputs = () => {
    switch (selectedComponent.type) {
      case 'header':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                value={selectedComponent.props.title || ''}
                onChange={(e) => updateProp('title', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Subtitle</label>
              <input
                type="text"
                value={selectedComponent.props.subtitle || ''}
                onChange={(e) => updateProp('subtitle', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Background Color</label>
              <input
                type="color"
                value={selectedComponent.props.backgroundColor || '#1f2937'}
                onChange={(e) => updateProp('backgroundColor', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Text Color</label>
              <input
                type="color"
                value={selectedComponent.props.textColor || '#ffffff'}
                onChange={(e) => updateProp('textColor', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
          </>
        );

      case 'button':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Button Text</label>
              <input
                type="text"
                value={selectedComponent.props.text || ''}
                onChange={(e) => updateProp('text', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Background Color</label>
              <input
                type="color"
                value={selectedComponent.props.backgroundColor || '#3b82f6'}
                onChange={(e) => updateProp('backgroundColor', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Text Color</label>
              <input
                type="color"
                value={selectedComponent.props.textColor || '#ffffff'}
                onChange={(e) => updateProp('textColor', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
          </>
        );

      case 'text':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Content</label>
              <textarea
                value={selectedComponent.props.content || ''}
                onChange={(e) => updateProp('content', e.target.value)}
                rows={4}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Font Size</label>
              <select
                value={selectedComponent.props.fontSize || '16px'}
                onChange={(e) => updateProp('fontSize', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="12px">12px</option>
                <option value="14px">14px</option>
                <option value="16px">16px</option>
                <option value="18px">18px</option>
                <option value="20px">20px</option>
                <option value="24px">24px</option>
                <option value="32px">32px</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Text Alignment</label>
              <select
                value={selectedComponent.props.textAlign || 'left'}
                onChange={(e) => updateProp('textAlign', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
                <option value="justify">Justify</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Text Color</label>
              <input
                type="color"
                value={selectedComponent.props.textColor || '#374151'}
                onChange={(e) => updateProp('textColor', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
          </>
        );

      case 'image':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <input
                type="url"
                value={selectedComponent.props.src || ''}
                onChange={(e) => updateProp('src', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Alt Text</label>
              <input
                type="text"
                value={selectedComponent.props.alt || ''}
                onChange={(e) => updateProp('alt', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
          </>
        );

      default:
        return (
          <div className="text-sm text-gray-500">
            No specific properties available for this component type.
          </div>
        );
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Properties</h2>
      
      <div className="space-y-4">
        <div className="border-b border-gray-200 pb-4">
          <h3 className="font-medium text-gray-900 mb-3">Position & Size</h3>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div>
              <label className="block text-xs font-medium mb-1">X Position</label>
              <input
                type="number"
                value={selectedComponent.position.x}
                onChange={(e) => updatePosition('x', parseInt(e.target.value))}
                className="w-full p-1 text-sm border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Y Position</label>
              <input
                type="number"
                value={selectedComponent.position.y}
                onChange={(e) => updatePosition('y', parseInt(e.target.value))}
                className="w-full p-1 text-sm border border-gray-300 rounded"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium mb-1">Width</label>
              <input
                type="number"
                value={selectedComponent.size.width}
                onChange={(e) => updateSize('width', parseInt(e.target.value))}
                className="w-full p-1 text-sm border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Height</label>
              <input
                type="number"
                value={selectedComponent.size.height}
                onChange={(e) => updateSize('height', parseInt(e.target.value))}
                className="w-full p-1 text-sm border border-gray-300 rounded"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-medium text-gray-900 mb-3">Component Properties</h3>
          {renderPropertyInputs()}
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;