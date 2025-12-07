import React, { useState } from 'react';
import { Folder, Archive, Plus, ChevronRight, ChevronDown, MessageSquare } from 'lucide-react';

export default function FolderManager({ conversations, selectedFolder, onSelectFolder, selectedSource, onSelectSource }) {
  const [foldersExpanded, setFoldersExpanded] = useState(true);
  const [sourcesExpanded, setSourcesExpanded] = useState(true);

  const folderList = [
    { id: 'all', name: 'All Conversations', icon: Folder },
    { id: 'default', name: 'Uncategorized', icon: Folder },
    { id: 'work', name: 'Work', icon: Folder },
    { id: 'personal', name: 'Personal', icon: Folder },
    { id: 'research', name: 'Research', icon: Folder },
    { id: 'archived', name: 'Archived', icon: Archive },
  ];

  // Group conversations by source
  const sourceGroups = conversations.reduce((acc, conv) => {
    const source = conv.source || 'Other';
    if (!acc[source]) acc[source] = 0;
    acc[source]++;
    return acc;
  }, {});

  const sources = Object.entries(sourceGroups).sort((a, b) => b[1] - a[1]);

  return (
    <div>
      {/* Folders Section */}
      <div className="border-b border-black">
        <button
          onClick={() => setFoldersExpanded(!foldersExpanded)}
          className="w-full p-3 flex items-center justify-between hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <Folder className="w-4 h-4" />
            <span>FOLDERS</span>
          </div>
          {foldersExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        {foldersExpanded && (
          <div className="pb-2">
            {folderList.map(({ id, name, icon: Icon }) => {
              const count = conversations.filter(c => 
                id === 'all' ? true : 
                id === 'archived' ? c.archived : 
                (c.folder || 'default') === id
              ).length;

              return (
                <button
                  key={id}
                  onClick={() => {
                    onSelectFolder(id);
                    if (onSelectSource) onSelectSource(null);
                  }}
                  className={`w-full px-4 py-2 flex items-center justify-between hover:bg-gray-100 transition-colors font-mono text-xs ${
                    selectedFolder === id && !selectedSource ? 'bg-white border-l-2 border-black' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3 h-3" />
                    <span>{name}</span>
                  </div>
                  <span className="text-gray-500">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Sources Section */}
      <div className="border-b border-black">
        <button
          onClick={() => setSourcesExpanded(!sourcesExpanded)}
          className="w-full p-3 flex items-center justify-between hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <MessageSquare className="w-4 h-4" />
            <span>SOURCES</span>
          </div>
          {sourcesExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        {sourcesExpanded && (
          <div className="pb-2">
            {sources.map(([source, count]) => (
              <button
                key={source}
                onClick={() => {
                  if (onSelectSource) onSelectSource(source);
                  onSelectFolder('all');
                }}
                className={`w-full px-4 py-2 flex items-center justify-between hover:bg-gray-100 transition-colors font-mono text-xs ${
                  selectedSource === source ? 'bg-white border-l-2 border-black' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span>{source}</span>
                </div>
                <span className="text-gray-500">{count}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
