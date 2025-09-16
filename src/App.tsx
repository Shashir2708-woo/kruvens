import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ComponentLibrary from './components/ComponentLibrary';
import VisualBuilder from './components/VisualBuilder';
import PropertyPanel from './components/PropertyPanel';
import CodeGenerator from './components/CodeGenerator';
import AIAssistant from './components/AIAssistant';
import BackendBuilder from './components/BackendBuilder';
import DeploymentPanel from './components/DeploymentPanel';
import { useProject } from './hooks/useProject';

function App() {
  const {
    project,
    selectedComponent,
    setSelectedComponent,
    addComponent,
    updateComponent,
    removeComponent,
    updateBackend,
    updateDeployment
  } = useProject();

  const [activeTab, setActiveTab] = useState('components');

  const selectedComponentData = selectedComponent
    ? project.components.find(comp => comp.id === selectedComponent)
    : null;

  const renderMainContent = () => {
    switch (activeTab) {
      case 'components':
        return (
          <div className="flex-1 flex">
            <ComponentLibrary onAddComponent={addComponent} />
            <VisualBuilder
              components={project.components}
              selectedComponent={selectedComponent}
              onSelectComponent={setSelectedComponent}
              onUpdateComponent={updateComponent}
              onRemoveComponent={removeComponent}
            />
            <PropertyPanel
              selectedComponent={selectedComponentData || null}
              onUpdateComponent={updateComponent}
            />
          </div>
        );

      case 'backend':
        return (
          <BackendBuilder
            backend={project.backend}
            onUpdateBackend={updateBackend}
          />
        );

      case 'ai-assistant':
        return (
          <div className="flex-1 flex">
            <AIAssistant />
            <div className="flex-1">
              <CodeGenerator
                components={project.components}
                projectName={project.name}
              />
            </div>
          </div>
        );

      case 'deploy':
        return (
          <DeploymentPanel
            deployment={project.deployment}
            onUpdateDeployment={updateDeployment}
            projectName={project.name}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{project.name}</h1>
            <p className="text-sm text-gray-600">{project.description}</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              Last updated: {new Date(project.updatedAt).toLocaleTimeString()}
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Auto-saved</span>
            </div>
          </div>
        </header>

        <div className="flex-1 flex">
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
}

export default App;