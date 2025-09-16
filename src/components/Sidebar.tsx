import React from 'react';
import { 
  Layout, 
  Type, 
  Image, 
  Square, 
  MousePointer, 
  Database,
  Zap,
  Rocket,
  MessageSquare
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'components', label: 'Components', icon: Layout },
    { id: 'backend', label: 'Backend', icon: Database },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Zap },
    { id: 'deploy', label: 'Deploy', icon: Rocket }
  ];

  return (
    <div className="w-16 bg-gray-900 border-r border-gray-700 flex flex-col items-center py-4">
      <div className="mb-8">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">AI</span>
        </div>
      </div>
      
      <nav className="flex flex-col space-y-4">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors group relative ${
              activeTab === id
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
            title={label}
          >
            <Icon className="w-5 h-5" />
            <div className="absolute left-14 bg-gray-800 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {label}
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;