import React, { useState } from 'react';
import { X, Download, FileText, FileJson, File } from 'lucide-react';

export default function ExportModal({ conversation, onClose }) {
  const [format, setFormat] = useState('txt');
  const [exporting, setExporting] = useState(false);

  const exportFormats = {
    txt: { name: 'Plain Text', ext: 'txt', icon: FileText },
    json: { name: 'JSON', ext: 'json', icon: FileJson },
    md: { name: 'Markdown', ext: 'md', icon: File },
    csv: { name: 'CSV', ext: 'csv', icon: File },
  };

  const handleExport = () => {
    setExporting(true);
    let content = '';
    let mimeType = 'text/plain';

    switch (format) {
      case 'txt':
        content = conversation.messages
          .map(m => `${m.role === 'user' ? 'You' : 'Assistant'}: ${m.content}`)
          .join('\n\n');
        break;

      case 'json':
        content = JSON.stringify(conversation, null, 2);
        mimeType = 'application/json';
        break;

      case 'md':
        content = `# ${conversation.title}\n\n`;
        content += `**Source:** ${conversation.source}  \n`;
        content += `**Date:** ${new Date(conversation.createdAt).toLocaleDateString()}  \n`;
        content += `**Messages:** ${conversation.messageCount}\n\n---\n\n`;
        conversation.messages.forEach(m => {
          content += `### ${m.role === 'user' ? '👤 You' : '🤖 Assistant'}\n\n`;
          content += `${m.content}\n\n`;
        });
        break;

      case 'csv':
        content = 'Role,Content,Timestamp\n';
        conversation.messages.forEach((m, idx) => {
          const escapedContent = `"${m.content.replace(/"/g, '""')}"`;
          content += `${m.role},${escapedContent},${conversation.createdAt + idx}\n`;
        });
        mimeType = 'text/csv';
        break;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${conversation.title}.${exportFormats[format].ext}`;
    a.click();
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setExporting(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-black w-full max-w-md">
        <div className="p-6 border-b border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Download className="w-6 h-6 text-black" />
            <div>
              <h2 className="text-xl font-bold font-mono text-black">EXPORT</h2>
              <p className="text-xs text-gray-600 font-mono">Choose format</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100">
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {Object.entries(exportFormats).map(([key, { name, icon: Icon }]) => (
            <button
              key={key}
              onClick={() => setFormat(key)}
              className={`w-full p-4 border-2 transition-all font-mono text-left flex items-center gap-3 ${
                format === key
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300 hover:border-black'
              }`}
            >
              <Icon className="w-5 h-5" />
              <div>
                <div className="font-bold">{name}</div>
                <div className="text-xs opacity-70">.{exportFormats[key].ext}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-6 border-t border-black flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-black text-black hover:bg-gray-100 transition-colors font-mono text-sm"
          >
            CANCEL
          </button>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 font-mono font-bold text-sm flex items-center gap-2"
          >
            {exporting ? (
              <>
                <Download className="w-4 h-4 animate-bounce" />
                EXPORTING...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                EXPORT
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
