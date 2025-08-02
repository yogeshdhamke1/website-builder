'use client';

import React, { useState } from 'react';

interface CodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  html: string;
  css: string;
  combined: string;
}

const CodeModal: React.FC<CodeModalProps> = ({ isOpen, onClose, html, css, combined }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'combined'>('combined');

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Code copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-4/5 h-4/5 flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Export Code</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>
        
        <div className="flex border-b">
          {['combined', 'html', 'css'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-medium ${
                activeTab === tab 
                  ? 'border-b-2 border-blue-500 text-blue-600' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              {activeTab === 'combined' ? 'Complete HTML file' : 
               activeTab === 'html' ? 'HTML only' : 'CSS only'}
            </span>
            <button
              onClick={() => copyToClipboard(
                activeTab === 'combined' ? combined : 
                activeTab === 'html' ? html : css
              )}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
            >
              Copy Code
            </button>
          </div>
          
          <pre className="bg-gray-100 p-4 rounded h-full overflow-auto text-sm">
            <code>
              {activeTab === 'combined' ? combined : 
               activeTab === 'html' ? html : css}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeModal;