import React, { useState } from 'react';
import { Rocket, Globe, CheckCircle, AlertCircle, Clock, ExternalLink } from 'lucide-react';
import { DeploymentConfig } from '../types';

interface DeploymentPanelProps {
  deployment: DeploymentConfig;
  onUpdateDeployment: (deployment: Partial<DeploymentConfig>) => void;
  projectName: string;
}

const DeploymentPanel: React.FC<DeploymentPanelProps> = ({
  deployment,
  onUpdateDeployment,
  projectName
}) => {
  const [isDeploying, setIsDeploying] = useState(false);

  const handleDeploy = async () => {
    setIsDeploying(true);
    onUpdateDeployment({ status: 'building' });

    // Simulate deployment process
    setTimeout(() => {
      onUpdateDeployment({ 
        status: 'deployed',
        domain: `${projectName.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substr(2, 8)}.netlify.app`
      });
      setIsDeploying(false);
    }, 5000);
  };

  const getStatusIcon = () => {
    switch (deployment.status) {
      case 'deployed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'building':
        return <Clock className="w-5 h-5 text-blue-600 animate-spin" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Globe className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    switch (deployment.status) {
      case 'deployed':
        return 'Successfully Deployed';
      case 'building':
        return 'Building & Deploying...';
      case 'failed':
        return 'Deployment Failed';
      default:
        return 'Ready to Deploy';
    }
  };

  const getStatusColor = () => {
    switch (deployment.status) {
      case 'deployed':
        return 'text-green-600 bg-green-50';
      case 'building':
        return 'text-blue-600 bg-blue-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="flex-1 bg-white flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <Rocket className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Deploy Your Website</h2>
        </div>
        
        <div className={`flex items-center space-x-3 p-4 rounded-lg ${getStatusColor()}`}>
          {getStatusIcon()}
          <div>
            <p className="font-medium">{getStatusText()}</p>
            {deployment.domain && deployment.status === 'deployed' && (
              <p className="text-sm opacity-75">Live at: {deployment.domain}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Deployment Platform</h3>
          <div className="grid grid-cols-2 gap-4">
            {(['vercel', 'netlify', 'render', 'supabase'] as const).map((platform) => (
              <button
                key={platform}
                onClick={() => onUpdateDeployment({ platform })}
                className={`p-4 border-2 rounded-lg text-left transition-colors ${
                  deployment.platform === platform
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h4 className="font-medium capitalize mb-1">{platform}</h4>
                <p className="text-sm text-gray-600">
                  {platform === 'vercel' && 'Optimal for React/Next.js apps'}
                  {platform === 'netlify' && 'Great for static sites'}
                  {platform === 'render' && 'Full-stack applications'}
                  {platform === 'supabase' && 'Database + hosting combined'}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Build Configuration</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Build Command
              </label>
              <input
                type="text"
                value={deployment.buildCommand}
                onChange={(e) => onUpdateDeployment({ buildCommand: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg font-mono text-sm"
                placeholder="npm run build"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Output Directory
              </label>
              <input
                type="text"
                value={deployment.outputDirectory}
                onChange={(e) => onUpdateDeployment({ outputDirectory: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg font-mono text-sm"
                placeholder="dist"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Deployment Actions</h3>
          
          <div className="flex space-x-3">
            <button
              onClick={handleDeploy}
              disabled={isDeploying || deployment.status === 'building'}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Rocket className="w-4 h-4" />
              <span>{isDeploying ? 'Deploying...' : 'Deploy Now'}</span>
            </button>

            {deployment.domain && deployment.status === 'deployed' && (
              <button
                onClick={() => window.open(`https://${deployment.domain}`, '_blank')}
                className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Visit Site</span>
              </button>
            )}
          </div>
        </div>

        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">What happens when you deploy?</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Your website code is built and optimized</li>
            <li>• Backend APIs are deployed to serverless functions</li>
            <li>• Database is provisioned and configured</li>
            <li>• Your site gets a live URL with SSL certificate</li>
            <li>• Continuous deployment is set up for future updates</li>
          </ul>
        </div>

        {deployment.status === 'deployed' && (
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-900">Deployment Successful!</h4>
                <p className="text-sm text-green-800 mt-1">
                  Your website is now live and accessible worldwide. You can share your live URL and start getting visitors.
                </p>
                {deployment.domain && (
                  <div className="mt-2 p-2 bg-white rounded border border-green-200">
                    <p className="text-sm font-mono text-green-800">
                      https://{deployment.domain}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeploymentPanel;