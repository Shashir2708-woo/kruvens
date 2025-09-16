import { useState, useCallback } from 'react';
import { Component, Project, BackendConfig, DeploymentConfig } from '../types';

const defaultProject: Project = {
  id: '1',
  name: 'My Website',
  description: 'A beautiful website built with AI',
  components: [],
  backend: {
    apis: [],
    database: { tables: [] },
    authentication: { enabled: false, providers: [], redirectUrl: '' }
  },
  deployment: {
    platform: 'vercel',
    status: 'idle',
    buildCommand: 'npm run build',
    outputDirectory: 'dist'
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export const useProject = () => {
  const [project, setProject] = useState<Project>(defaultProject);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const addComponent = useCallback((component: Omit<Component, 'id'>) => {
    const newComponent: Component = {
      ...component,
      id: `component-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };

    setProject(prev => ({
      ...prev,
      components: [...prev.components, newComponent],
      updatedAt: new Date().toISOString()
    }));

    return newComponent.id;
  }, []);

  const updateComponent = useCallback((id: string, updates: Partial<Component>) => {
    setProject(prev => ({
      ...prev,
      components: prev.components.map(comp => 
        comp.id === id ? { ...comp, ...updates } : comp
      ),
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const removeComponent = useCallback((id: string) => {
    setProject(prev => ({
      ...prev,
      components: prev.components.filter(comp => comp.id !== id),
      updatedAt: new Date().toISOString()
    }));
    
    if (selectedComponent === id) {
      setSelectedComponent(null);
    }
  }, [selectedComponent]);

  const updateBackend = useCallback((backend: Partial<BackendConfig>) => {
    setProject(prev => ({
      ...prev,
      backend: { ...prev.backend, ...backend },
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const updateDeployment = useCallback((deployment: Partial<DeploymentConfig>) => {
    setProject(prev => ({
      ...prev,
      deployment: { ...prev.deployment, ...deployment },
      updatedAt: new Date().toISOString()
    }));
  }, []);

  return {
    project,
    selectedComponent,
    setSelectedComponent,
    addComponent,
    updateComponent,
    removeComponent,
    updateBackend,
    updateDeployment
  };
};