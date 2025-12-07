import React, { useState } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';

export default function ChatParser({ onSave, onClose }) {
  const [rawText, setRawText] = useState('');
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [parsing, setParsing] = useState(false);

  const parseConversation = () => {
    const lines = rawText.split('\n').filter(line => line.trim());
    const messages = [];
    let currentRole = null;
    let currentContent = '';

    // Try structured format first (You: / Assistant:)
    let hasStructuredFormat = false;
    lines.forEach(line => {
      const userMatch = line.match(/^(You|User|Human):\s*(.*)$/i);
      const assistantMatch = line.match(/^(Assistant|AI|Bot|ChatGPT|Claude|Gemini|Grok):\s*(.*)$/i);
      
      if (userMatch || assistantMatch) {
        hasStructuredFormat = true;
        if (currentRole && currentContent) {
          messages.push({ role: currentRole, content: currentContent.trim() });
        }
        currentRole = userMatch ? 'user' : 'assistant';
        currentContent = (userMatch || assistantMatch)[2];
      } else if (currentRole) {
        currentContent += '\n' + line;
      }
    });

    if (currentRole && currentContent) {
      messages.push({ role: currentRole, content: currentContent.trim() });
    }

    // If no structured format found, treat as alternating messages
    if (!hasStructuredFormat && rawText.trim()) {
      const paragraphs = rawText.split('\n\n').filter(p => p.trim());
      
      if (paragraphs.length > 0) {
        paragraphs.forEach((para, idx) => {
          messages.push({
            role: idx % 2 === 0 ? 'user' : 'assistant',
            content: para.trim()
          });
        });
      } else {
        // Single block of text - treat as one user message
        messages.push({
          role: 'user',
          content: rawText.trim()
        });
      }
    }

    return messages;
  };

  const handleSave = () => {
    if (!rawText.trim()) {
      alert('Please paste a conversation first!');
      return;
    }

    setParsing(true);
    const messages = parseConversation();
    
    if (messages.length === 0) {
      alert('No messages found! Please paste some text.');
      setParsing(false);
      return;
    }

    console.log('💾 Saving conversation:', {
      title: title || 'Untitled Conversation',
      source: source || 'Unknown',
      messages,
      messageCount: messages.length
    });
    
    onSave({
      title: title || 'Untitled Conversation',
      source: source || 'Unknown',
      messages,
      messageCount: messages.length,
      createdAt: Date.now(),
      tags: [],
      folder: 'default',
      notes: ''
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-black w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <pre className="text-black text-[8px] leading-tight font-mono opacity-60">
{`╔═╗
║↓║
╚═╝`}
            </pre>
            <div>
              <h2 className="text-2xl font-bold font-mono text-black">IMPORT_CONVERSATION</h2>
              <p className="text-xs text-gray-600 font-mono">&gt; paste your chat history</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100">
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600">TITLE</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-sm"
                placeholder="conversation_title"
              />
            </div>
            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600">SOURCE</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-sm"
              >
                <option value="">select_source</option>
                <option value="ChatGPT">ChatGPT</option>
                <option value="Claude">Claude</option>
                <option value="Gemini">Gemini</option>
                <option value="Copilot">Copilot</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono mb-2 text-gray-600">
              PASTE_CONVERSATION
            </label>
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full h-96 px-4 py-3 bg-white border border-black focus:border-black focus:outline-none font-mono text-sm resize-none text-black"
              placeholder="Paste any conversation here...&#10;&#10;Supports:&#10;- Structured: You: / Assistant:&#10;- Paragraphs (alternating user/assistant)&#10;- Plain text (saved as single message)"
            />
            <p className="mt-2 text-xs text-gray-500 font-mono">
              &gt; Auto-detects format or treats paragraphs as alternating messages
            </p>
          </div>
        </div>

        <div className="p-6 border-t border-black flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-black text-black hover:bg-gray-100 transition-colors font-mono text-sm"
          >
            CANCEL
          </button>
          <button
            onClick={handleSave}
            disabled={!rawText.trim() || parsing}
            className="px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 font-mono font-bold text-sm"
          >
            {parsing ? 'SAVING...' : 'SAVE'}
          </button>
        </div>
      </div>
    </div>
  );
}
