import React, { useState, useEffect } from 'react';
import { Bot, Plus, LogOut, Search, Lock, RefreshCw, Sparkles, ArrowRight, Key, Settings as SettingsIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ChatParser from './ChatParser';
import ConversationList from './ConversationList';
import ConversationView from './ConversationView';
import AIAgent from './AIAgent';
import SyncManager from './SyncManager';
import APISettings from './APISettings';
import Settings from './Settings';
import ASCIIArt from './ASCIIArt';
import FolderManager from './FolderManager';
import { encryptData, decryptData, generateKey } from '../utils/encryption';

function EmptyState({ onNewChat }) {
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(v => !v);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold font-mono mb-4">
            WELCOME_TO_VAULT
            <span className={`${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>_</span>
          </h2>
          <p className="text-gray-600 font-mono text-sm">
            &gt; Your encrypted conversation storage system
          </p>
        </div>

        <div className="flex justify-center">
          <ASCIIArt />
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <button
            onClick={onNewChat}
            className="bg-black text-white px-8 py-4 font-mono font-bold hover:bg-gray-800 transition-colors flex items-center gap-3 group"
          >
            <Plus className="w-5 h-5" />
            <span>CREATE_FIRST_CONVERSATION</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-xs text-gray-500 font-mono">
            or press <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 font-bold">N</kbd> to start
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [showParser, setShowParser] = useState(false);
  const [showAgent, setShowAgent] = useState(false);
  const [showSync, setShowSync] = useState(false);
  const [showAPI, setShowAPI] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [encryptionKey, setEncryptionKey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [selectedSource, setSelectedSource] = useState(null);

  useEffect(() => {
    initEncryption();
  }, [user]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // N key to create new conversation
      if (e.key === 'n' && !e.ctrlKey && !e.metaKey && !showParser && !showAgent && !showSync) {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
          setShowParser(true);
        }
      }
      // A key to open AI agent
      if (e.key === 'a' && !e.ctrlKey && !e.metaKey && !showParser && !showAgent && !showSync) {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
          setShowAgent(true);
        }
      }
      // Escape to close modals
      if (e.key === 'Escape') {
        setShowParser(false);
        setShowAgent(false);
        setShowSync(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showParser, showAgent, showSync]);

  const initEncryption = async () => {
    if (user) {
      const key = await generateKey(user.uid);
      setEncryptionKey(key);
      loadConversations(key);
    }
  };

  const loadConversations = async (key) => {
    try {
      const storageKey = `chatvault_convs_${user.uid}`;
      const stored = localStorage.getItem(storageKey);
      
      if (stored) {
        const encrypted = JSON.parse(stored);
        const decryptedConvs = await Promise.all(
          encrypted.map(async (item) => {
            const decrypted = await decryptData(item.encrypted, key);
            return { id: item.id, ...decrypted, createdAt: item.createdAt };
          })
        );
        setConversations(decryptedConvs.sort((a, b) => b.createdAt - a.createdAt));
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
    setLoading(false);
  };

  const saveConversation = async (parsedData) => {
    try {
      const encrypted = await encryptData(parsedData, encryptionKey);
      
      // Verify encryption is working
      console.log('🔒 Original data (first 100 chars):', JSON.stringify(parsedData).substring(0, 100));
      console.log('🔐 Encrypted data (first 50 bytes):', encrypted.data.slice(0, 50));
      
      const storageKey = `chatvault_convs_${user.uid}`;
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      
      const newConv = {
        id: Date.now().toString(),
        userId: user.uid,
        encrypted,
        createdAt: Date.now()
      };
      
      stored.push(newConv);
      localStorage.setItem(storageKey, JSON.stringify(stored));
      
      await loadConversations(encryptionKey);
      setShowParser(false);
    } catch (error) {
      console.error('Error saving conversation:', error);
    }
  };

  const deleteConversation = async (id) => {
    if (confirm('Delete this conversation?')) {
      const storageKey = `chatvault_convs_${user.uid}`;
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const filtered = stored.filter(c => c.id !== id);
      localStorage.setItem(storageKey, JSON.stringify(filtered));
      
      setConversations(conversations.filter(c => c.id !== id));
      if (selectedConv?.id === id) setSelectedConv(null);
    }
  };

  const handleSync = async (apiKeys) => {
    setSyncing(true);
    // Simulate sync - in production, this would call actual APIs
    setTimeout(() => {
      setSyncing(false);
    }, 2000);
  };

  const updateConversation = async (updatedConv) => {
    try {
      const encrypted = await encryptData(updatedConv, encryptionKey);
      const storageKey = `chatvault_convs_${user.uid}`;
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      
      const index = stored.findIndex(c => c.id === updatedConv.id);
      if (index !== -1) {
        stored[index] = {
          ...stored[index],
          encrypted,
        };
        localStorage.setItem(storageKey, JSON.stringify(stored));
        await loadConversations(encryptionKey);
      }
    } catch (error) {
      console.error('Error updating conversation:', error);
    }
  };

  const filteredConvs = conversations.filter(c => {
    // Filter by search
    const matchesSearch = c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.source?.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by folder
    const matchesFolder = selectedFolder === 'all' ? true :
      selectedFolder === 'archived' ? c.archived :
      (c.folder || 'default') === selectedFolder;
    
    // Filter by source
    const matchesSource = !selectedSource || c.source === selectedSource;
    
    return matchesSearch && matchesFolder && matchesSource;
  });

  return (
    <div className="h-screen flex flex-col bg-white text-black relative">
      {/* Animated ASCII Art Borders */}
      <div className="fixed left-0 top-0 bottom-0 w-8 pointer-events-none opacity-20 overflow-hidden">
        <pre className="text-[8px] leading-tight font-mono animate-scroll-up">
{`║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║`}
        </pre>
      </div>
      <div className="fixed right-0 top-0 bottom-0 w-8 pointer-events-none opacity-20 overflow-hidden">
        <pre className="text-[8px] leading-tight font-mono animate-scroll-down">
{`║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║
║`}
        </pre>
      </div>
      <style>{`
        @keyframes scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scroll-down {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .animate-scroll-up {
          animation: scroll-up 10s linear infinite;
        }
        .animate-scroll-down {
          animation: scroll-down 10s linear infinite;
        }
      `}</style>
      
      {/* Header */}
      <header className="border-b border-black bg-white relative z-10">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <pre className="text-black text-[6px] leading-tight font-mono hidden md:block">
{`╔═╗
║█║
╚═╝`}
            </pre>
            <div className="relative">
              <Lock className="w-6 h-6 text-black" />
              {syncing && (
                <RefreshCw className="w-3 h-3 text-black absolute -top-1 -right-1 animate-spin" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold font-mono">CHATVAULT</h1>
              <p className="text-xs text-gray-600 font-mono">encrypted • synchronized</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAgent(true)}
              className="px-4 py-2 bg-black text-white hover:bg-gray-800 transition-colors font-mono text-xs flex items-center gap-2"
              title="AI Agent"
            >
              <Bot className="w-4 h-4" />
              <span>AGENT</span>
            </button>
            <button
              onClick={() => setShowSync(true)}
              className="px-4 py-2 border border-black text-black hover:bg-gray-100 transition-colors font-mono text-xs flex items-center gap-2"
              title="Auto Sync"
            >
              <RefreshCw className="w-4 h-4" />
              <span>SYNC</span>
            </button>
            <button
              onClick={() => setShowAPI(true)}
              className="px-4 py-2 border border-black text-black hover:bg-gray-100 transition-colors font-mono text-xs flex items-center gap-2"
              title="API Access"
            >
              <Key className="w-4 h-4" />
              <span>API</span>
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 border border-black hover:bg-gray-100 transition-colors"
              title="Settings"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
            <span className="text-xs text-gray-600 font-mono">{user?.email}</span>
            <button
              onClick={logout}
              className="p-2 hover:bg-gray-100 transition-colors"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative" style={{ zIndex: 10 }}>
        {/* Sidebar */}
        <aside className="w-80 border-r border-black flex flex-col bg-gray-50">
          <div className="p-4 space-y-3">
            <button
              onClick={() => setShowParser(true)}
              className="w-full bg-black text-white py-3 px-4 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors font-mono font-bold text-sm"
            >
              <Plus className="w-5 h-5" />
              <span>NEW_CHAT</span>
            </button>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="search vault..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-xs"
              />
            </div>
          </div>

          <FolderManager
            conversations={conversations}
            selectedFolder={selectedFolder}
            onSelectFolder={setSelectedFolder}
            selectedSource={selectedSource}
            onSelectSource={setSelectedSource}
          />

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-8 text-center">
                <pre className="text-black text-[8px] leading-tight font-mono opacity-60 animate-pulse">
{`
  ╔═══════╗
  ║ ▓▓▓▓▓ ║
  ║ ▓▓▓▓▓ ║
  ║ ▓▓▓▓▓ ║
  ╚═══════╝
`}
                </pre>
                <p className="text-xs text-gray-600 font-mono mt-2">LOADING_VAULT...</p>
              </div>
            ) : (
              <ConversationList
                conversations={filteredConvs}
                selectedId={selectedConv?.id}
                onSelect={setSelectedConv}
                onDelete={deleteConversation}
              />
            )}
          </div>

          <div className="p-4 border-t border-black bg-white">
            <pre className="text-black text-[6px] leading-tight font-mono opacity-30 mb-3">
{`┌─────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓ SECURED ▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓ │
└─────────────┘`}
            </pre>
            <div className="space-y-2 text-xs text-gray-600 font-mono">
              <div className="flex items-center gap-2">
                <span className="text-black">●</span>
                <span>AES-256</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-black">●</span>
                <span>{conversations.length} CHATS</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-hidden bg-white">
          {selectedConv ? (
            <ConversationView 
              conversation={selectedConv}
              onUpdate={updateConversation}
            />
          ) : (
            <EmptyState onNewChat={() => setShowParser(true)} />
          )}
        </main>
      </div>

      {/* Modals */}
      {showParser && (
        <ChatParser
          onSave={saveConversation}
          onClose={() => setShowParser(false)}
        />
      )}
      
      {showAgent && (
        <AIAgent
          conversations={conversations}
          onClose={() => setShowAgent(false)}
        />
      )}
      
      {showSync && (
        <SyncManager
          onSync={handleSync}
          onClose={() => setShowSync(false)}
        />
      )}
      
      {showAPI && (
        <APISettings
          user={user}
          onClose={() => setShowAPI(false)}
        />
      )}
      
      {showSettings && (
        <Settings
          user={user}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
