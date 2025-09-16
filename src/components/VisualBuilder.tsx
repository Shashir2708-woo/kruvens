import React from 'react';
import { Component } from '../types';
import { Trash2, Edit3, Move } from 'lucide-react';

interface VisualBuilderProps {
  components: Component[];
  selectedComponent: string | null;
  onSelectComponent: (id: string | null) => void;
  onUpdateComponent: (id: string, updates: Partial<Component>) => void;
  onRemoveComponent: (id: string) => void;
}

const VisualBuilder: React.FC<VisualBuilderProps> = ({
  components,
  selectedComponent,
  onSelectComponent,
  onUpdateComponent,
  onRemoveComponent
}) => {
  const renderComponent = (component: Component) => {
    const isSelected = selectedComponent === component.id;

    const componentStyle = {
      position: 'absolute' as const,
      left: component.position.x,
      top: component.position.y,
      width: component.size.width,
      height: component.type === 'text' ? 'auto' : component.size.height,
      border: isSelected ? '2px solid #3b82f6' : '1px solid transparent',
      cursor: 'pointer'
    };

    const renderComponentContent = () => {
      switch (component.type) {
        case 'header':
          return (
            <div 
              className="w-full h-full flex flex-col items-center justify-center p-8 rounded-lg"
              style={{ 
                backgroundColor: component.props.backgroundColor,
                color: component.props.textColor 
              }}
            >
              <h1 className="text-4xl font-bold mb-4">{component.props.title}</h1>
              <p className="text-xl opacity-90">{component.props.subtitle}</p>
            </div>
          );

        case 'navigation':
          return (
            <nav 
              className="w-full h-full flex items-center justify-between px-6 rounded-lg"
              style={{ 
                backgroundColor: component.props.backgroundColor,
                color: component.props.textColor 
              }}
            >
              <div className="font-bold text-lg">{component.props.brand}</div>
              <div className="flex space-x-6">
                {component.props.items.map((item: string, index: number) => (
                  <a key={index} href="#" className="hover:opacity-75 transition-opacity">
                    {item}
                  </a>
                ))}
              </div>
            </nav>
          );

        case 'button':
          return (
            <button
              className="px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90 w-full h-full"
              style={{
                backgroundColor: component.props.backgroundColor,
                color: component.props.textColor
              }}
            >
              {component.props.text}
            </button>
          );

        case 'text':
          return (
            <div 
              className="p-4 rounded-lg"
              style={{ 
                fontSize: component.props.fontSize,
                color: component.props.textColor,
                textAlign: component.props.textAlign
              }}
            >
              <p>{component.props.content}</p>
            </div>
          );

        case 'image':
          return (
            <div className="w-full h-full rounded-lg overflow-hidden">
              <img
                src={component.props.src}
                alt={component.props.alt}
                className="w-full h-full object-cover"
              />
            </div>
          );

        case 'card':
          return (
            <div 
              className="w-full h-full rounded-lg overflow-hidden shadow-md"
              style={{ backgroundColor: component.props.backgroundColor }}
            >
              <img
                src={component.props.image}
                alt={component.props.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{component.props.title}</h3>
                <p className="text-gray-600 text-sm">{component.props.description}</p>
              </div>
            </div>
          );

        case 'form':
          return (
            <div 
              className="w-full h-full p-6 rounded-lg"
              style={{ backgroundColor: component.props.backgroundColor }}
            >
              <form className="space-y-4">
                {component.props.fields.map((field: any, index: number) => (
                  <div key={index}>
                    <label className="block text-sm font-medium mb-1">
                      {field.label} {field.required && <span className="text-red-500">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        className="w-full p-2 border border-gray-300 rounded-md"
                        rows={3}
                        placeholder={`Enter your ${field.label.toLowerCase()}`}
                      />
                    ) : (
                      <input
                        type={field.type}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder={`Enter your ${field.label.toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  {component.props.submitText}
                </button>
              </form>
            </div>
          );

        case 'container':
          return (
            <div
              className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: component.props.backgroundColor,
                padding: component.props.padding,
                margin: component.props.margin,
                borderRadius: component.props.borderRadius
              }}
            >
              <span className="text-gray-500">Container</span>
            </div>
          );

        default:
          return <div className="w-full h-full bg-gray-100 rounded-lg" />;
      }
    };

    return (
      <div
        key={component.id}
        style={componentStyle}
        className="group"
        onClick={(e) => {
          e.stopPropagation();
          onSelectComponent(component.id);
        }}
      >
        {renderComponentContent()}
        
        {isSelected && (
          <div className="absolute -top-8 left-0 flex space-x-1 bg-blue-600 rounded-md p-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Handle move action
              }}
              className="text-white hover:bg-blue-700 p-1 rounded"
            >
              <Move className="w-3 h-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Handle edit action
              }}
              className="text-white hover:bg-blue-700 p-1 rounded"
            >
              <Edit3 className="w-3 h-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveComponent(component.id);
              }}
              className="text-white hover:bg-red-600 p-1 rounded"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div 
      className="flex-1 bg-gray-50 relative overflow-auto"
      style={{ minHeight: '600px' }}
      onClick={() => onSelectComponent(null)}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      {components.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Move className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-medium mb-2">Start Building</h3>
            <p className="text-sm">Drag components from the library to start building your website</p>
          </div>
        </div>
      ) : (
        components.map(renderComponent)
      )}
    </div>
  );
};

export default VisualBuilder;