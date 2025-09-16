import React from 'react';
import { 
  Type, 
  Image, 
  Square, 
  Navigation,
  CreditCard,
  MousePointer,
  Container,
  Layout
} from 'lucide-react';
import { Component } from '../types';

interface ComponentLibraryProps {
  onAddComponent: (component: Omit<Component, 'id'>) => void;
}

const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ onAddComponent }) => {
  const componentTypes = [
    {
      type: 'header' as const,
      label: 'Header',
      icon: Type,
      description: 'Hero section with title and subtitle',
      defaultProps: {
        title: 'Welcome to My Website',
        subtitle: 'Build amazing things with AI',
        backgroundColor: '#1f2937',
        textColor: '#ffffff'
      }
    },
    {
      type: 'navigation' as const,
      label: 'Navigation',
      icon: Navigation,
      description: 'Navigation bar with menu items',
      defaultProps: {
        brand: 'Brand',
        items: ['Home', 'About', 'Services', 'Contact'],
        backgroundColor: '#ffffff',
        textColor: '#1f2937'
      }
    },
    {
      type: 'button' as const,
      label: 'Button',
      icon: MousePointer,
      description: 'Interactive button component',
      defaultProps: {
        text: 'Click me',
        variant: 'primary',
        size: 'medium',
        backgroundColor: '#3b82f6',
        textColor: '#ffffff'
      }
    },
    {
      type: 'text' as const,
      label: 'Text Block',
      icon: Type,
      description: 'Rich text content area',
      defaultProps: {
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        fontSize: '16px',
        textColor: '#374151',
        textAlign: 'left'
      }
    },
    {
      type: 'image' as const,
      label: 'Image',
      icon: Image,
      description: 'Responsive image component',
      defaultProps: {
        src: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Beautiful landscape',
        width: '100%',
        height: '300px',
        objectFit: 'cover'
      }
    },
    {
      type: 'card' as const,
      label: 'Card',
      icon: CreditCard,
      description: 'Content card with image and text',
      defaultProps: {
        title: 'Card Title',
        description: 'Card description goes here',
        image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
        backgroundColor: '#ffffff',
        borderRadius: '8px'
      }
    },
    {
      type: 'form' as const,
      label: 'Form',
      icon: Square,
      description: 'Contact or signup form',
      defaultProps: {
        fields: [
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'message', label: 'Message', type: 'textarea', required: false }
        ],
        submitText: 'Submit',
        backgroundColor: '#ffffff'
      }
    },
    {
      type: 'container' as const,
      label: 'Container',
      icon: Container,
      description: 'Layout container for grouping elements',
      defaultProps: {
        backgroundColor: 'transparent',
        padding: '20px',
        margin: '0px',
        borderRadius: '0px'
      }
    }
  ];

  const handleAddComponent = (componentConfig: any) => {
    const newComponent: Omit<Component, 'id'> = {
      type: componentConfig.type,
      props: componentConfig.defaultProps,
      position: { x: 50, y: 50 },
      size: { width: 400, height: 200 },
      children: []
    };

    onAddComponent(newComponent);
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Component Library</h2>
      
      <div className="space-y-2">
        {componentTypes.map((component) => {
          const Icon = component.icon;
          return (
            <div
              key={component.type}
              className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors"
              onClick={() => handleAddComponent(component)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{component.label}</h3>
                  <p className="text-sm text-gray-500">{component.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <h3 className="text-md font-medium text-gray-900 mb-3">Templates</h3>
        <div className="space-y-2">
          <div className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-green-50 hover:border-green-300 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Layout className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Landing Page</h3>
                <p className="text-sm text-gray-500">Complete landing page template</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComponentLibrary;