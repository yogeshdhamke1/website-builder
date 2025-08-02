'use client';

import React, { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import ComponentLibrary from './ComponentLibrary';
import Canvas from './Canvas';
import PropertyPanel from './PropertyPanel';
import { Component, Page, Website } from '../../types';
import { websiteAPI, pageAPI, componentAPI, exportAPI } from '../../lib/api';
import CodeModal from './CodeModal';

interface WebsiteBuilderProps {
  websiteId: string;
  pageId: string;
}

const WebsiteBuilder: React.FC<WebsiteBuilderProps> = ({ websiteId, pageId }) => {
  const [website, setWebsite] = useState<Website | null>(null);
  const [currentPage, setCurrentPage] = useState<Page | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [exportedCode, setExportedCode] = useState({ html: '', css: '', combined: '' });

  useEffect(() => {
    loadWebsite();
  }, [websiteId]);

  useEffect(() => {
    if (website) {
      const page = website.pages.find(p => p.id === pageId);
      setCurrentPage(page || null);
    }
  }, [website, pageId]);

  const loadWebsite = async () => {
    try {
      const response = await websiteAPI.getById(websiteId);
      setWebsite(response.data);
    } catch (error) {
      console.error('Failed to load website:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComponent = async (type: string, position: number) => {
    if (!currentPage) return;

    const newComponent = {
      type,
      props: getDefaultProps(type),
      styles: {},
      position,
      pageId: currentPage.id,
    };

    try {
      const response = await componentAPI.create(newComponent);
      const updatedPage = {
        ...currentPage,
        components: [...currentPage.components, response.data],
      };
      setCurrentPage(updatedPage);
      updateWebsitePages(updatedPage);
    } catch (error) {
      console.error('Failed to add component:', error);
    }
  };

  const handleUpdateComponent = async (id: string, updates: Partial<Component>) => {
    if (!currentPage) return;

    try {
      await componentAPI.update(id, updates);
      const updatedComponents = currentPage.components.map(comp =>
        comp.id === id ? { ...comp, ...updates } : comp
      );
      const updatedPage = { ...currentPage, components: updatedComponents };
      setCurrentPage(updatedPage);
      updateWebsitePages(updatedPage);
    } catch (error) {
      console.error('Failed to update component:', error);
    }
  };

  const handleDeleteComponent = async (id: string) => {
    if (!currentPage) return;

    try {
      await componentAPI.delete(id);
      const updatedComponents = currentPage.components.filter(comp => comp.id !== id);
      const updatedPage = { ...currentPage, components: updatedComponents };
      setCurrentPage(updatedPage);
      updateWebsitePages(updatedPage);
      setSelectedComponent(null);
    } catch (error) {
      console.error('Failed to delete component:', error);
    }
  };

  const handleReorderComponents = async (components: Component[]) => {
    if (!currentPage) return;

    try {
      const reorderData = components.map((comp, index) => ({
        id: comp.id,
        position: index,
      }));
      await componentAPI.reorder(reorderData);
      const updatedPage = { ...currentPage, components };
      setCurrentPage(updatedPage);
      updateWebsitePages(updatedPage);
    } catch (error) {
      console.error('Failed to reorder components:', error);
    }
  };

  const updateWebsitePages = (updatedPage: Page) => {
    if (!website) return;
    const updatedPages = website.pages.map(page =>
      page.id === updatedPage.id ? updatedPage : page
    );
    setWebsite({ ...website, pages: updatedPages });
  };

  const handleExportCode = async () => {
    if (!currentPage) return;
    try {
      const response = await exportAPI.getPageCode(currentPage.id);
      setExportedCode(response.data);
      setShowCodeModal(true);
    } catch (error) {
      console.error('Failed to export code:', error);
      alert('Failed to export code');
    }
  };

  const getDefaultProps = (type: string) => {
    switch (type) {
      case 'text':
        return { text: 'New text element', size: 'base' };
      case 'image':
        return { src: 'https://via.placeholder.com/400x200', alt: 'Image' };
      case 'button':
        return { text: 'Click me', variant: 'solid' };
      case 'hero':
        return {
          title: 'Welcome to Our Website',
          subtitle: 'Build amazing experiences',
          buttonText: 'Get Started'
        };
      case 'card':
        return {
          title: 'Card Title',
          description: 'Card description goes here',
          linkText: 'Learn More'
        };
      default:
        return {};
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!website || !currentPage) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg text-red-500">Website or page not found</div>
      </div>
    );
  }

  const selectedComp = currentPage.components.find(c => c.id === selectedComponent);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen">
        <ComponentLibrary />
        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b p-2 flex justify-between items-center">
            <h2 className="font-semibold">{currentPage.name} - {website.name}</h2>
            <button
              onClick={handleExportCode}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Get Code
            </button>
          </div>
          <Canvas
            components={currentPage.components}
            onAddComponent={handleAddComponent}
            onUpdateComponent={handleUpdateComponent}
            onDeleteComponent={handleDeleteComponent}
            onReorderComponents={handleReorderComponents}
            selectedComponent={selectedComponent}
            onSelectComponent={setSelectedComponent}
          />
        </div>
        <PropertyPanel
          component={selectedComp || null}
          onUpdate={(updates) => selectedComp && handleUpdateComponent(selectedComp.id, updates)}
        />
      </div>
      <CodeModal
        isOpen={showCodeModal}
        onClose={() => setShowCodeModal(false)}
        html={exportedCode.html}
        css={exportedCode.css}
        combined={exportedCode.combined}
      />
    </DndProvider>
  );
};

export default WebsiteBuilder;