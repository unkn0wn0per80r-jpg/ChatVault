import React, { useState, useEffect } from 'react';
import { X, Key, Copy, Check, RefreshCw, Eye, EyeOff } from 'lucide-react';

export default function APISettings({ user, onClose }) {
  const [apiKey, setApiKey] = useState('');
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    // Generate or retrieve API key
    let key = localStorage.getItem(`api_key_${user.uid}`);
    if (!key) {
      key = generateAPIKey();
      localStorage.setItem(`api_key_${user.uid}`, key);
    }
    setApiKey(key);
  }, [user]);

  const generateAPIKey = () => {
    return 'cvk_' + Array.from(crypto.getRandomValues(new Uint8Array(32)))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  };

  const regenerateKey = () => {
    if (confirm('Regenerate API key? This will invalidate the old key.')) {
      const newKey = generateAPIKey();
      localStorage.setItem(`api_key_${user.uid}`, newKey);
      setApiKey(newKey);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const apiEndpoint = `${window.location.origin}/api/conversations`;
  
  const curlExample = `curl -X GET "${apiEndpoint}" \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json"`;

  const pythonExample = `import requests

headers = {
    "Authorization": "Bearer ${apiKey}",
    "Content-Type": "application/json"
}

response = requests.get("${apiEndpoint}", headers=headers)
conversations = response.json()
print(conversations)`;

  const jsExample = `fetch("${apiEndpoint}", {
  headers: {
    "Authorization": "Bearer ${apiKey}",
    "Content-Type": "application/json"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));`;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-black w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-black flex items-center justify-between sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <Key className="w-6 h-6 text-black" />
            <div>
              <h2 className="text-xl font-bold font-mono text-black">API_ACCESS</h2>
              <p className="text-xs text-gray-600 font-mono">External agent integration</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100">
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* API Key Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-mono font-bold text-black">YOUR_API_KEY</label>
              <button
                onClick={regenerateKey}
                className="text-xs font-mono px-3 py-1 border border-black hover:bg-gray-100 flex items-center gap-2"
              >
                <RefreshCw className="w-3 h-3" />
                REGENERATE
              </button>
            </div>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                readOnly
                className="w-full px-4 py-3 pr-24 bg-gray-50 border border-black font-mono text-sm"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="p-2 hover:bg-gray-200 transition-colors"
                  title={showKey ? 'Hide' : 'Show'}
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => copyToClipboard(apiKey)}
                  className="p-2 hover:bg-gray-200 transition-colors"
                  title="Copy"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-500 font-mono">
              ⚠ Keep this key secret. It provides full access to your conversations.
            </p>
          </div>

          {/* Endpoint Section */}
          <div>
            <label className="text-sm font-mono font-bold text-black block mb-3">API_ENDPOINT</label>
            <div className="relative">
              <input
                type="text"
                value={apiEndpoint}
                readOnly
                className="w-full px-4 py-3 pr-12 bg-gray-50 border border-black font-mono text-sm"
              />
              <button
                onClick={() => copyToClipboard(apiEndpoint)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-200 transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Usage Examples */}
          <div>
            <label className="text-sm font-mono font-bold text-black block mb-3">USAGE_EXAMPLES</label>
            
            <div className="space-y-4">
              {/* cURL */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-gray-600">cURL</span>
                  <button
                    onClick={() => copyToClipboard(curlExample)}
                    className="text-xs font-mono px-2 py-1 border border-gray-300 hover:border-black"
                  >
                    COPY
                  </button>
                </div>
                <pre className="bg-black text-white p-4 text-xs font-mono overflow-x-auto border border-black">
                  {curlExample}
                </pre>
              </div>

              {/* Python */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-gray-600">Python</span>
                  <button
                    onClick={() => copyToClipboard(pythonExample)}
                    className="text-xs font-mono px-2 py-1 border border-gray-300 hover:border-black"
                  >
                    COPY
                  </button>
                </div>
                <pre className="bg-black text-white p-4 text-xs font-mono overflow-x-auto border border-black">
                  {pythonExample}
                </pre>
              </div>

              {/* JavaScript */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-gray-600">JavaScript</span>
                  <button
                    onClick={() => copyToClipboard(jsExample)}
                    className="text-xs font-mono px-2 py-1 border border-gray-300 hover:border-black"
                  >
                    COPY
                  </button>
                </div>
                <pre className="bg-black text-white p-4 text-xs font-mono overflow-x-auto border border-black">
                  {jsExample}
                </pre>
              </div>
            </div>
          </div>

          {/* Response Format */}
          <div>
            <label className="text-sm font-mono font-bold text-black block mb-3">RESPONSE_FORMAT</label>
            <pre className="bg-gray-50 border border-black p-4 text-xs font-mono overflow-x-auto">
{`{
  "success": true,
  "count": 10,
  "conversations": [
    {
      "id": "1234567890",
      "title": "Conversation Title",
      "source": "ChatGPT",
      "messageCount": 15,
      "createdAt": 1234567890000,
      "tags": ["work", "ai"],
      "folder": "default",
      "messages": [
        {
          "role": "user",
          "content": "Hello!"
        },
        {
          "role": "assistant",
          "content": "Hi there!"
        }
      ]
    }
  ]
}`}
            </pre>
          </div>

          {/* Note */}
          <div className="bg-yellow-50 border border-yellow-300 p-4">
            <p className="text-xs font-mono text-yellow-800">
              <strong>NOTE:</strong> This is a client-side implementation. For production use, 
              you'll need to implement a proper backend API. Currently, the API key is stored 
              locally and can be used to access your encrypted data through a custom endpoint.
            </p>
          </div>
        </div>

        <div className="p-6 border-t border-black flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors font-mono font-bold text-sm"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
