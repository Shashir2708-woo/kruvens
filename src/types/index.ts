export interface Component {
  id: string;
  type: 'header' | 'button' | 'text' | 'image' | 'form' | 'container' | 'card' | 'navigation';
  props: Record<string, any>;
  children?: Component[];
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface Project {
  id: string;
  name: string;
  description: string;
  components: Component[];
  backend: BackendConfig;
  deployment: DeploymentConfig;
  createdAt: string;
  updatedAt: string;
}

export interface BackendConfig {
  apis: APIEndpoint[];
  database: DatabaseSchema;
  authentication: AuthConfig;
}

export interface APIEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  parameters: Parameter[];
  response: ResponseSchema;
}

export interface Parameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface ResponseSchema {
  type: string;
  properties: Record<string, any>;
}

export interface DatabaseSchema {
  tables: Table[];
}

export interface Table {
  id: string;
  name: string;
  fields: Field[];
  relationships: Relationship[];
}

export interface Field {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'text';
  required: boolean;
  primaryKey?: boolean;
  unique?: boolean;
}

export interface Relationship {
  id: string;
  type: 'oneToMany' | 'manyToOne' | 'manyToMany';
  targetTable: string;
  foreignKey: string;
}

export interface AuthConfig {
  enabled: boolean;
  providers: string[];
  redirectUrl: string;
}

export interface DeploymentConfig {
  platform: 'vercel' | 'netlify' | 'render' | 'supabase';
  domain?: string;
  status: 'idle' | 'building' | 'deployed' | 'failed';
  buildCommand: string;
  outputDirectory: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}