import React, { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';

interface AIAssistantProps {
  onApplyChanges?: (changes: any) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onApplyChanges }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant. I can help you build your website by:\n\n• Adding new components\n• Modifying existing elements\n• Generating backend APIs\n• Creating database schemas\n• Optimizing your design\n\nWhat would you like to create or modify?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response (in a real app, this would call your AI service)
    setTimeout(() => {
      let aiResponse = '';
      const input = inputValue.toLowerCase();

      if (input.includes('header') || input.includes('hero')) {
        aiResponse = 'I can help you create a beautiful header section! Here are some options:\n\n• Modern hero with large title and subtitle\n• Navigation bar with logo and menu items\n• Full-screen banner with background image\n\nWould you like me to add any of these components to your page?';
      } else if (input.includes('button')) {
        aiResponse = 'Perfect! I can create various button styles:\n\n• Primary action button (Call-to-Action)\n• Secondary button for alternative actions\n• Icon button with text\n• Gradient or solid color options\n\nWhat text should the button display and what action should it perform?';
      } else if (input.includes('form') || input.includes('contact')) {
        aiResponse = 'Great choice! Contact forms are essential. I can create:\n\n• Simple contact form (name, email, message)\n• Newsletter signup form\n• Multi-step form with validation\n• Custom form fields based on your needs\n\nWhat information do you want to collect from your visitors?';
      } else if (input.includes('database') || input.includes('backend')) {
        aiResponse = 'Excellent! I can help you set up backend functionality:\n\n• User authentication system\n• Database tables for your data\n• REST API endpoints\n• Form submission handling\n\nWhat type of data do you need to store and manage?';
      } else if (input.includes('color') || input.includes('theme')) {
        aiResponse = 'I can help you create a beautiful color scheme! Consider:\n\n• Brand colors that reflect your business\n• Accessible contrast ratios for readability\n• Complementary color palettes\n• Dark and light theme options\n\nWhat industry or mood are you targeting for your website?';
      } else {
        aiResponse = 'I understand you want to improve your website! Here are some suggestions based on current trends:\n\n• Add social proof sections (testimonials, reviews)\n• Include clear call-to-action buttons\n• Optimize for mobile responsiveness\n• Add loading animations and micro-interactions\n\nWould you like me to help implement any of these features?';
      }

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickPrompts = [
    'Add a hero section',
    'Create a contact form',
    'Generate user authentication',
    'Add a pricing table',
    'Create a blog layout',
    'Add social media integration'
  ];

  return (
    <div className="flex-1 bg-white flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">AI Assistant</h2>
            <p className="text-sm text-gray-600">Your intelligent website building companion</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 ${
              message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === 'user'
                ? 'bg-blue-100'
                : 'bg-gradient-to-br from-purple-500 to-blue-500'
            }`}>
              {message.role === 'user' ? (
                <User className="w-4 h-4 text-blue-600" />
              ) : (
                <Bot className="w-4 h-4 text-white" />
              )}
            </div>
            
            <div className={`flex-1 max-w-md ${
              message.role === 'user' ? 'text-right' : 'text-left'
            }`}>
              <div className={`inline-block p-3 rounded-lg ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <pre className="whitespace-pre-wrap font-sans text-sm">{message.content}</pre>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="inline-block p-3 bg-gray-100 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="mb-3">
          <p className="text-sm text-gray-600 mb-2">Quick prompts:</p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => setInputValue(prompt)}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me to add components, modify styles, or create backend features..."
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;