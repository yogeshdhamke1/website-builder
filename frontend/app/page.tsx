'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Website } from '../types';
import { websiteAPI, pageAPI } from '../lib/api';

export default function Dashboard() {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWebsites();
  }, []);

  const loadWebsites = async () => {
    try {
      const response = await websiteAPI.getAll();
      setWebsites(response.data);
    } catch (error) {
      console.error('Failed to load websites:', error);
    } finally {
      setLoading(false);
    }
  };

  const createWebsite = async () => {
    const name = prompt('Website name:');
    if (!name) return;

    const slug = name.toLowerCase().replace(/\s+/g, '-');
    
    try {
      const websiteResponse = await websiteAPI.create({
        name,
        slug,
        description: `${name} website`
      });

      // Create default home page
      await pageAPI.create({
        name: 'Home',
        slug: 'home',
        title: `${name} - Home`,
        websiteId: websiteResponse.data.id
      });

      loadWebsites();
    } catch (error) {
      console.error('Failed to create website:', error);
      alert('Failed to create website');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Website Builder</h1>
            <button
              onClick={createWebsite}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Create Website
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {websites.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-xl font-medium mb-2">No websites yet</h3>
              <p className="text-gray-600 mb-6">Create your first website to get started</p>
              <button
                onClick={createWebsite}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
              >
                Create Your First Website
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {websites.map((website) => (
                <div key={website.id} className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold mb-2">{website.name}</h3>
                  <p className="text-gray-600 mb-4">{website.description}</p>
                  <div className="flex space-x-2">
                    {website.pages.map((page) => (
                      <Link
                        key={page.id}
                        href={`/builder/${website.id}/${page.id}`}
                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                      >
                        Edit {page.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}