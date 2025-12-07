import React from 'react';
import { Download, Copy, Check, Tag, Folder, Archive, StickyNote, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import ExportModal from './ExportModal';

export default function ConversationView({ conversation, onUpdate }) {
  const [copied, setCopied] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState(conversation.notes || '');
  const [tags, setTags] = useState(conversation.tags || []);
  const [newTag, setNewTag] = useState('');
  const [folder, setFolder] = useState(conversation.folder || 'default');

  const copyToClipboard = () => {
    const text = conversation.messages
      .map(m => `${m.role === 'user' ? 'You' : 'Assistant'}: ${m.content}`)
      .join('\n\n');
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      const updatedTags = [...tags, newTag.trim()];
      setTags(updatedTags);
      setNewTag('');
      if (onUpdate) onUpdate({ ...conversation, tags: updatedTags });
    }
  };

  const removeTag = (tagToRemove) => {
    const updatedTags = tags.filter(t => t !== tagToRemove);
    setTags(updatedTags);
    if (onUpdate) onUpdate({ ...conversation, tags: updatedTags });
  };

  const saveNotes = () => {
    if (onUpdate) onUpdate({ ...conversation, notes });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-black bg-white">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2 font-mono text-black">{conversation.title}</h2>
            <div className="flex items-center gap-3 text-xs text-gray-600 font-mono flex-wrap">
              <span className="px-2 py-1 bg-black text-white">{conversation.source}</span>
              <span>{conversation.messageCount} messages</span>
              <span>{new Date(conversation.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowNotes(!showNotes)}
              className={`p-2 border border-black hover:bg-gray-100 transition-colors ${showNotes ? 'bg-black text-white' : ''}`}
              title="Notes"
            >
              <StickyNote className="w-5 h-5" />
            </button>
            <button
              onClick={copyToClipboard}
              className="p-2 border border-black hover:bg-gray-100 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5 text-black" />}
            </button>
            <button
              onClick={() => setShowExport(true)}
              className="p-2 border border-black hover:bg-gray-100 transition-colors"
              title="Export"
            >
              <Download className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* Tags Section */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-gray-600" />
            <span className="text-xs font-mono text-gray-600">TAGS:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-100 border border-gray-300 text-xs font-mono flex items-center gap-1 group"
              >
                {tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="opacity-0 group-hover:opacity-100 hover:text-red-600"
                >
                  ×
                </button>
              </span>
            ))}
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTag()}
              placeholder="+ add tag"
              className="px-2 py-1 border border-gray-300 text-xs font-mono w-24 focus:outline-none focus:border-black"
            />
          </div>
        </div>

        {/* Notes Section */}
        {showNotes && (
          <div className="mt-4 p-4 bg-gray-50 border border-gray-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-gray-600">MARKDOWN_NOTES:</span>
              <button
                onClick={saveNotes}
                className="text-xs font-mono px-3 py-1 bg-black text-white hover:bg-gray-800"
              >
                SAVE
              </button>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full h-32 p-3 border border-black font-mono text-sm resize-none focus:outline-none"
              placeholder="# Notes&#10;&#10;Write your notes here in markdown..."
            />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {(() => {
          console.log('🔍 Conversation data:', conversation);
          console.log('📝 Messages:', conversation.messages);
          console.log('📊 Message count:', conversation.messageCount);
          
          if (!conversation.messages || conversation.messages.length === 0) {
            return (
              <div className="text-center text-gray-500 font-mono text-sm py-12">
                <pre className="text-xs mb-4 text-left bg-white p-4 border border-gray-300 max-w-md mx-auto">
                  DEBUG INFO:{'\n'}
                  Messages: {JSON.stringify(conversation.messages, null, 2)}{'\n'}
                  Count: {conversation.messageCount}
                </pre>
                NO_MESSAGES_FOUND
              </div>
            );
          }
          
          return conversation.messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : ''}`}
            >
              <div
                className={`max-w-3xl ${
                  message.role === 'user'
                    ? 'bg-black text-white'
                    : 'bg-white text-black border border-gray-300'
                } p-4 shadow-sm`}
              >
                <div className="text-xs font-mono mb-2 opacity-70">
                  {message.role === 'user' ? '&gt; USER' : '&gt; ASSISTANT'}
                </div>
                <div className="whitespace-pre-wrap leading-relaxed font-mono text-sm">
                  {message.content}
                </div>
              </div>
            </div>
          ));
        })()}
      </div>

      {showExport && (
        <ExportModal
          conversation={conversation}
          onClose={() => setShowExport(false)}
        />
      )}
    </div>
  );
}
