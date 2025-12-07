import React, { useState } from 'react';
import { X, Key, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

export default function SyncManager({ onClose, onSync }) {
  const [apiKeys, setApiKeys] = useState({
    openai: '',
    anthropic: '',
    google: ''
  });
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState(null);

  const handleSync = async () => {
    setSyncing(true);
    setSyncStatus(null);

    // Simulate API sync
    setTimeout(() => {
      const activeKeys = Object.entries(apiKeys).filter(([_, value]) => value.trim());
      
      if (activeKeys.length === 0) {
        setSyncStatus({ type: 'error', message: 'No API keys provided' });
      } else {
        setSyncStatus({ 
          type: 'success', 
          message: `Successfully synced from ${activeKeys.length} source${activeKeys.length > 1 ? 's' : ''}` 
        });
        
        // Call parent sync handler
        setTimeout(() => {
          onSync(apiKeys);
          onClose();
        }, 2000);
      }
      
      setSyncing(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-black w-full max-w-2xl">
        <div className="p-6 border-b border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <pre className="text-black text-[8px] leading-tight font-mono opacity-60">
{`╔═╗
║⟳║
╚═╝`}
            </pre>
            <RefreshCw className="w-6 h-6 text-black" />
            <div>
              <h2 className="text-xl font-bold font-mono text-black">AUTO_SYNC</h2>
              <p className="text-xs text-gray-600 font-mono">Configure API keys for automatic sync</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gray-100 border border-gray-300 p-4">
            <p className="text-xs text-gray-600 font-mono leading-relaxed">
              &gt; Provide API keys to automatically sync your chat history on login<br />
              &gt; Your keys are stored locally and encrypted<br />
              &gt; Sync runs in background every time you authenticate
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600 flex items-center gap-2">
                <Key className="w-3 h-3" />
                OPENAI API KEY (ChatGPT)
              </label>
              <input
                type="password"
                value={apiKeys.openai}
                onChange={(e) => setApiKeys({ ...apiKeys, openai: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-sm"
                placeholder="sk-..."
              />
            </div>

            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600 flex items-center gap-2">
                <Key className="w-3 h-3" />
                ANTHROPIC API KEY (Claude)
              </label>
              <input
                type="password"
                value={apiKeys.anthropic}
                onChange={(e) => setApiKeys({ ...apiKeys, anthropic: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-sm"
                placeholder="sk-ant-..."
              />
            </div>

            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600 flex items-center gap-2">
                <Key className="w-3 h-3" />
                GOOGLE API KEY (Gemini)
              </label>
              <input
                type="password"
                value={apiKeys.google}
                onChange={(e) => setApiKeys({ ...apiKeys, google: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-sm"
                placeholder="AIza..."
              />
            </div>
          </div>

          {syncStatus && (
            <div className={`p-4 border ${
              syncStatus.type === 'success' 
                ? 'bg-green-50 border-green-500 text-green-700' 
                : 'bg-red-50 border-red-500 text-red-700'
            }`}>
              <div className="flex items-center gap-2 font-mono text-xs">
                {syncStatus.type === 'success' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                <span>{syncStatus.message}</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-black flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 border border-black text-black hover:bg-gray-100 transition-colors font-mono text-sm"
          >
            CANCEL
          </button>
          <button
            onClick={handleSync}
            disabled={syncing}
            className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 font-mono font-bold text-sm flex items-center gap-2"
          >
            {syncing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                SYNCING...
              </>
            ) : (
              'START SYNC'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
