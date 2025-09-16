import React, { useState } from 'react';
import { Database, Plus, Trash2, Edit3, Key, Users, Lock, Zap } from 'lucide-react';
import { BackendConfig, Table, APIEndpoint } from '../types';

interface BackendBuilderProps {
  backend: BackendConfig;
  onUpdateBackend: (backend: Partial<BackendConfig>) => void;
}

const BackendBuilder: React.FC<BackendBuilderProps> = ({ backend, onUpdateBackend }) => {
  const [activeTab, setActiveTab] = useState<'database' | 'apis' | 'auth'>('database');
  const [showNewTableForm, setShowNewTableForm] = useState(false);
  const [showNewAPIForm, setShowNewAPIForm] = useState(false);

  const addTable = (tableName: string) => {
    const newTable: Table = {
      id: Date.now().toString(),
      name: tableName,
      fields: [
        { id: '1', name: 'id', type: 'number', required: true, primaryKey: true },
        { id: '2', name: 'created_at', type: 'date', required: true }
      ],
      relationships: []
    };

    onUpdateBackend({
      database: {
        tables: [...backend.database.tables, newTable]
      }
    });
    setShowNewTableForm(false);
  };

  const addAPI = (apiData: Omit<APIEndpoint, 'id'>) => {
    const newAPI: APIEndpoint = {
      ...apiData,
      id: Date.now().toString()
    };

    onUpdateBackend({
      apis: [...backend.apis, newAPI]
    });
    setShowNewAPIForm(false);
  };

  const renderDatabaseTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Database Schema</h3>
        <button
          onClick={() => setShowNewTableForm(true)}
          className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Table</span>
        </button>
      </div>

      {showNewTableForm && (
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium mb-3">Create New Table</h4>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const tableName = formData.get('tableName') as string;
              if (tableName) addTable(tableName);
            }}
            className="flex space-x-2"
          >
            <input
              type="text"
              name="tableName"
              placeholder="Table name (e.g., users, posts)"
              className="flex-1 p-2 border border-gray-300 rounded"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Create
            </button>
            <button
              type="button"
              onClick={() => setShowNewTableForm(false)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {backend.database.tables.map((table) => (
          <div key={table.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900 flex items-center">
                <Database className="w-4 h-4 mr-2 text-blue-600" />
                {table.name}
              </h4>
              <div className="flex space-x-1">
                <button className="p-1 text-gray-400 hover:text-blue-600">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {table.fields.map((field) => (
                <div key={field.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    {field.primaryKey && <Key className="w-3 h-3 text-yellow-500" />}
                    <span className="font-mono text-blue-600">{field.name}</span>
                    <span className="text-gray-500">({field.type})</span>
                    {field.required && <span className="text-red-500">*</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {backend.database.tables.length === 0 && (
          <div className="col-span-2 text-center py-8 text-gray-500">
            <Database className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No tables created yet. Add your first table to get started.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderAPIsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">API Endpoints</h3>
        <button
          onClick={() => setShowNewAPIForm(true)}
          className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add API</span>
        </button>
      </div>

      {showNewAPIForm && (
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-medium mb-3">Create New API Endpoint</h4>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addAPI({
                method: formData.get('method') as any,
                path: formData.get('path') as string,
                description: formData.get('description') as string,
                parameters: [],
                response: { type: 'object', properties: {} }
              });
            }}
            className="space-y-3"
          >
            <div className="grid grid-cols-2 gap-3">
              <select
                name="method"
                className="p-2 border border-gray-300 rounded"
                required
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
              <input
                type="text"
                name="path"
                placeholder="/api/users"
                className="p-2 border border-gray-300 rounded"
                required
              />
            </div>
            <input
              type="text"
              name="description"
              placeholder="API description"
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
            <div className="flex space-x-2">
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowNewAPIForm(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {backend.apis.map((api) => (
          <div key={api.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 text-xs font-mono rounded ${
                  api.method === 'GET' ? 'bg-blue-100 text-blue-800' :
                  api.method === 'POST' ? 'bg-green-100 text-green-800' :
                  api.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {api.method}
                </span>
                <span className="font-mono text-gray-700">{api.path}</span>
              </div>
              <div className="flex space-x-1">
                <button className="p-1 text-gray-400 hover:text-blue-600">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600">{api.description}</p>
          </div>
        ))}

        {backend.apis.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Zap className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No API endpoints created yet. Add your first endpoint to get started.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderAuthTab = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Authentication Settings</h3>

      <div className="p-4 border border-gray-200 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-blue-600" />
            <span className="font-medium">Enable Authentication</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={backend.authentication.enabled}
              onChange={(e) => onUpdateBackend({
                authentication: { ...backend.authentication, enabled: e.target.checked }
              })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {backend.authentication.enabled && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Authentication Providers
              </label>
              <div className="space-y-2">
                {['email', 'google', 'github', 'facebook'].map((provider) => (
                  <label key={provider} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={backend.authentication.providers.includes(provider)}
                      onChange={(e) => {
                        const providers = e.target.checked
                          ? [...backend.authentication.providers, provider]
                          : backend.authentication.providers.filter(p => p !== provider);
                        onUpdateBackend({
                          authentication: { ...backend.authentication, providers }
                        });
                      }}
                      className="mr-2"
                    />
                    <span className="capitalize">{provider}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Redirect URL after login
              </label>
              <input
                type="url"
                value={backend.authentication.redirectUrl}
                onChange={(e) => onUpdateBackend({
                  authentication: { ...backend.authentication, redirectUrl: e.target.value }
                })}
                placeholder="https://yoursite.com/dashboard"
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
          </>
        )}
      </div>

      <div className="p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Authentication Features</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Secure user registration and login</li>
          <li>• Password reset functionality</li>
          <li>• Session management</li>
          <li>• Role-based access control</li>
          <li>• OAuth integration with social providers</li>
        </ul>
      </div>
    </div>
  );

  const tabs = [
    { id: 'database', label: 'Database', icon: Database },
    { id: 'apis', label: 'APIs', icon: Zap },
    { id: 'auth', label: 'Authentication', icon: Lock }
  ];

  return (
    <div className="flex-1 bg-white flex flex-col">
      <div className="border-b border-gray-200 p-4">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'database' && renderDatabaseTab()}
        {activeTab === 'apis' && renderAPIsTab()}
        {activeTab === 'auth' && renderAuthTab()}
      </div>
    </div>
  );
};

export default BackendBuilder;