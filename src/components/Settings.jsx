import React, { useState } from 'react';
import { X, Settings as SettingsIcon, User, Lock, Bell, Palette, Database, Trash2 } from 'lucide-react';

export default function Settings({ user, onClose }) {
  const [activeTab, setActiveTab] = useState('account');
  const [settings, setSettings] = useState({
    // Account
    email: user?.email || '',
    displayName: '',
    
    // Privacy
    encryptionEnabled: true,
    autoLock: false,
    autoLockTime: 15,
    
    // Notifications
    syncNotifications: true,
    exportNotifications: true,
    
    // Appearance
    theme: 'light',
    fontSize: 'medium',
    compactMode: false,
    
    // Data
    autoBackup: false,
    backupFrequency: 'daily',
    storageUsed: '2.4 MB'
  });

  const tabs = [
    { id: 'account', name: 'Account', icon: User },
    { id: 'privacy', name: 'Privacy & Security', icon: Lock },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'data', name: 'Data & Storage', icon: Database },
  ];

  const handleSave = () => {
    localStorage.setItem('chatvault_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  const handleClearData = () => {
    if (confirm('Are you sure? This will delete all conversations and cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-black w-full max-w-4xl h-[80vh] flex">
        {/* Sidebar */}
        <div className="w-64 border-r border-black bg-gray-50">
          <div className="p-4 border-b border-black">
            <div className="flex items-center gap-2">
              <SettingsIcon className="w-5 h-5" />
              <h2 className="text-lg font-bold font-mono">SETTINGS</h2>
            </div>
          </div>
          
          <div className="p-2">
            {tabs.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full px-4 py-3 flex items-center gap-3 font-mono text-sm transition-colors ${
                  activeTab === id
                    ? 'bg-black text-white'
                    : 'hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <div className="p-6 border-b border-black flex items-center justify-between">
            <h3 className="text-xl font-bold font-mono">
              {tabs.find(t => t.id === activeTab)?.name}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* Account Tab */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-mono mb-2">EMAIL</label>
                  <input
                    type="email"
                    value={settings.email}
                    disabled
                    className="w-full px-4 py-2 border border-black bg-gray-100 font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500 font-mono mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-sm font-mono mb-2">DISPLAY NAME</label>
                  <input
                    type="text"
                    value={settings.displayName}
                    onChange={(e) => setSettings({ ...settings, displayName: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-2 border border-black font-mono text-sm"
                  />
                </div>

                <div className="pt-4 border-t border-gray-300">
                  <button className="text-sm font-mono text-red-600 hover:text-red-800">
                    CHANGE_PASSWORD
                  </button>
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm font-bold">END-TO-END ENCRYPTION</div>
                    <div className="text-xs text-gray-600 font-mono">AES-256-GCM encryption</div>
                  </div>
                  <div className="px-3 py-1 bg-green-100 border border-green-500 text-green-700 text-xs font-mono">
                    ACTIVE
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm font-bold">AUTO-LOCK</div>
                    <div className="text-xs text-gray-600 font-mono">Lock after inactivity</div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={settings.autoLock}
                      onChange={(e) => setSettings({ ...settings, autoLock: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-full h-full bg-gray-300 peer-checked:bg-black transition-colors cursor-pointer"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>

                {settings.autoLock && (
                  <div>
                    <label className="block text-sm font-mono mb-2">AUTO-LOCK TIME (minutes)</label>
                    <input
                      type="number"
                      value={settings.autoLockTime}
                      onChange={(e) => setSettings({ ...settings, autoLockTime: e.target.value })}
                      className="w-full px-4 py-2 border border-black font-mono text-sm"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm font-bold">SYNC NOTIFICATIONS</div>
                    <div className="text-xs text-gray-600 font-mono">Notify when sync completes</div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={settings.syncNotifications}
                      onChange={(e) => setSettings({ ...settings, syncNotifications: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-full h-full bg-gray-300 peer-checked:bg-black transition-colors cursor-pointer"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm font-bold">EXPORT NOTIFICATIONS</div>
                    <div className="text-xs text-gray-600 font-mono">Notify when export completes</div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={settings.exportNotifications}
                      onChange={(e) => setSettings({ ...settings, exportNotifications: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-full h-full bg-gray-300 peer-checked:bg-black transition-colors cursor-pointer"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-mono mb-2">THEME</label>
                  <select
                    value={settings.theme}
                    onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                    className="w-full px-4 py-2 border border-black font-mono text-sm"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark (Coming Soon)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-mono mb-2">FONT SIZE</label>
                  <select
                    value={settings.fontSize}
                    onChange={(e) => setSettings({ ...settings, fontSize: e.target.value })}
                    className="w-full px-4 py-2 border border-black font-mono text-sm"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm font-bold">COMPACT MODE</div>
                    <div className="text-xs text-gray-600 font-mono">Reduce spacing</div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={settings.compactMode}
                      onChange={(e) => setSettings({ ...settings, compactMode: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-full h-full bg-gray-300 peer-checked:bg-black transition-colors cursor-pointer"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>
              </div>
            )}

            {/* Data Tab */}
            {activeTab === 'data' && (
              <div className="space-y-6">
                <div className="p-4 bg-gray-100 border border-gray-300">
                  <div className="text-sm font-mono mb-1">STORAGE USED</div>
                  <div className="text-2xl font-bold font-mono">{settings.storageUsed}</div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm font-bold">AUTO BACKUP</div>
                    <div className="text-xs text-gray-600 font-mono">Automatic local backups</div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={settings.autoBackup}
                      onChange={(e) => setSettings({ ...settings, autoBackup: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-full h-full bg-gray-300 peer-checked:bg-black transition-colors cursor-pointer"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-6"></div>
                  </label>
                </div>

                <div className="pt-4 border-t border-gray-300">
                  <button
                    onClick={handleClearData}
                    className="flex items-center gap-2 text-sm font-mono text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                    CLEAR_ALL_DATA
                  </button>
                  <p className="text-xs text-gray-500 font-mono mt-1">
                    This will delete all conversations permanently
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-black flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-black hover:bg-gray-100 transition-colors font-mono text-sm"
            >
              CANCEL
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors font-mono font-bold text-sm"
            >
              SAVE_CHANGES
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
