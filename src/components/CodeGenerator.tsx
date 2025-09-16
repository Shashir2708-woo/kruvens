import React, { useState } from 'react';
import { Component } from '../types';
import { Code, Copy, Download, Eye } from 'lucide-react';

interface CodeGeneratorProps {
  components: Component[];
  projectName: string;
}

const CodeGenerator: React.FC<CodeGeneratorProps> = ({ components, projectName }) => {
  const [activeTab, setActiveTab] = useState<'react' | 'html' | 'css'>('react');
  const [copied, setCopied] = useState(false);

  const generateReactCode = () => {
    const imports = "import React from 'react';\n\n";
    
    const componentCode = components.map(component => {
      switch (component.type) {
        case 'header':
          return `
    <header 
      className="flex flex-col items-center justify-center p-8 rounded-lg"
      style={{
        backgroundColor: '${component.props.backgroundColor}',
        color: '${component.props.textColor}',
        position: 'absolute',
        left: '${component.position.x}px',
        top: '${component.position.y}px',
        width: '${component.size.width}px',
        height: '${component.size.height}px'
      }}
    >
      <h1 className="text-4xl font-bold mb-4">${component.props.title}</h1>
      <p className="text-xl opacity-90">${component.props.subtitle}</p>
    </header>`;

        case 'button':
          return `
    <button
      className="px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90"
      style={{
        backgroundColor: '${component.props.backgroundColor}',
        color: '${component.props.textColor}',
        position: 'absolute',
        left: '${component.position.x}px',
        top: '${component.position.y}px',
        width: '${component.size.width}px',
        height: '${component.size.height}px'
      }}
    >
      ${component.props.text}
    </button>`;

        case 'text':
          return `
    <div 
      className="p-4 rounded-lg"
      style={{
        fontSize: '${component.props.fontSize}',
        color: '${component.props.textColor}',
        textAlign: '${component.props.textAlign}',
        position: 'absolute',
        left: '${component.position.x}px',
        top: '${component.position.y}px',
        width: '${component.size.width}px'
      }}
    >
      <p>${component.props.content}</p>
    </div>`;

        case 'image':
          return `
    <div 
      className="rounded-lg overflow-hidden"
      style={{
        position: 'absolute',
        left: '${component.position.x}px',
        top: '${component.position.y}px',
        width: '${component.size.width}px',
        height: '${component.size.height}px'
      }}
    >
      <img
        src="${component.props.src}"
        alt="${component.props.alt}"
        className="w-full h-full object-cover"
      />
    </div>`;

        default:
          return '';
      }
    }).join('\n');

    return `${imports}const ${projectName.replace(/\s+/g, '')} = () => {
  return (
    <div className="relative min-h-screen bg-gray-50">
      ${componentCode}
    </div>
  );
};

export default ${projectName.replace(/\s+/g, '')};`;
  };

  const generateHTMLCode = () => {
    const componentCode = components.map(component => {
      switch (component.type) {
        case 'header':
          return `
  <header style="
    background-color: ${component.props.backgroundColor};
    color: ${component.props.textColor};
    position: absolute;
    left: ${component.position.x}px;
    top: ${component.position.y}px;
    width: ${component.size.width}px;
    height: ${component.size.height}px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    border-radius: 8px;
  ">
    <h1 style="font-size: 2.5rem; font-weight: bold; margin-bottom: 1rem;">${component.props.title}</h1>
    <p style="font-size: 1.25rem; opacity: 0.9;">${component.props.subtitle}</p>
  </header>`;

        case 'button':
          return `
  <button style="
    background-color: ${component.props.backgroundColor};
    color: ${component.props.textColor};
    position: absolute;
    left: ${component.position.x}px;
    top: ${component.position.y}px;
    width: ${component.size.width}px;
    height: ${component.size.height}px;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    border: none;
    font-weight: 500;
    cursor: pointer;
  ">${component.props.text}</button>`;

        default:
          return '';
      }
    }).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${projectName}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f9fafb;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      position: relative;
      min-height: 100vh;
    }
  </style>
</head>
<body>
  ${componentCode}
</body>
</html>`;
  };

  const generateCSSCode = () => {
    const styles = components.map((component, index) => {
      return `.component-${index} {
  position: absolute;
  left: ${component.position.x}px;
  top: ${component.position.y}px;
  width: ${component.size.width}px;
  height: ${component.size.height}px;
  ${component.props.backgroundColor ? `background-color: ${component.props.backgroundColor};` : ''}
  ${component.props.textColor ? `color: ${component.props.textColor};` : ''}
}`;
    }).join('\n\n');

    return `/* Generated CSS for ${projectName} */
body {
  margin: 0;
  padding: 0;
  background-color: #f9fafb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  position: relative;
  min-height: 100vh;
}

${styles}`;
  };

  const getCurrentCode = () => {
    switch (activeTab) {
      case 'react':
        return generateReactCode();
      case 'html':
        return generateHTMLCode();
      case 'css':
        return generateCSSCode();
      default:
        return '';
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getCurrentCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const downloadCode = () => {
    const code = getCurrentCode();
    const extension = activeTab === 'react' ? 'jsx' : activeTab;
    const filename = `${projectName.replace(/\s+/g, '')}.${extension}`;
    
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 bg-gray-900 text-gray-100 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Code className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold">Generated Code</h2>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex bg-gray-800 rounded-lg p-1">
            {(['react', 'html', 'css'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
          
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-1 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
          >
            <Copy className="w-4 h-4" />
            <span className="text-sm">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          
          <button
            onClick={downloadCode}
            className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Download</span>
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-auto">
        <pre className="text-sm font-mono leading-relaxed">
          <code>{getCurrentCode()}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeGenerator;