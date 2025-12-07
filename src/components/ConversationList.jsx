import React from 'react';
import { MessageSquare, Trash2 } from 'lucide-react';

export default function ConversationList({ conversations, selectedId, onSelect, onDelete }) {
  if (conversations.length === 0) {
    return (
      <div className="p-6 text-center">
        <pre className="text-black text-[8px] leading-tight font-mono opacity-40 mb-4">
{`
  ╔═══════╗
  ║       ║
  ║   ∅   ║
  ║       ║
  ╚═══════╝
`}
        </pre>
        <p className="text-xs font-mono text-gray-500">VAULT_EMPTY</p>
        <p className="text-[10px] font-mono text-gray-400 mt-2">
          &gt; create your first<br />
          &gt; conversation
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200">
      {conversations.map((conv) => (
        <div
          key={conv.id}
          onClick={() => onSelect(conv)}
          className={`p-4 cursor-pointer transition-colors group ${
            selectedId === conv.id ? 'bg-white border-l-2 border-black' : 'hover:bg-white'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-mono text-sm truncate mb-1 text-black">
                {conv.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-gray-600 font-mono">
                <span className="px-2 py-0.5 bg-black text-white">
                  {conv.source}
                </span>
                <span>{conv.messageCount} msgs</span>
              </div>
              <p className="text-xs text-gray-500 mt-1 font-mono">
                {new Date(conv.createdAt).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(conv.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 transition-all"
            >
              <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
