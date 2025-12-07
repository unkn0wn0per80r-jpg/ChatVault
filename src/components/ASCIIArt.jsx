import React, { useState, useEffect } from 'react';

export default function ASCIIArt() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(prev => (prev + 1) % 4);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const lockFrames = [
    `
    ┌─────────┐
    │  ╔═══╗  │
    │  ║ ◉ ║  │
    │  ╚═══╝  │
    └─────────┘
    `,
    `
    ┌─────────┐
    │  ╔═══╗  │
    │  ║ ◎ ║  │
    │  ╚═══╝  │
    └─────────┘
    `,
    `
    ┌─────────┐
    │  ╔═══╗  │
    │  ║ ○ ║  │
    │  ╚═══╝  │
    └─────────┘
    `,
    `
    ┌─────────┐
    │  ╔═══╗  │
    │  ║ ◉ ║  │
    │  ╚═══╝  │
    └─────────┘
    `
  ];

  const vaultArt = `
╔═══════════════════════════════════════════════╗
║                                               ║
║    ██████╗██╗  ██╗ █████╗ ████████╗          ║
║   ██╔════╝██║  ██║██╔══██╗╚══██╔══╝          ║
║   ██║     ███████║███████║   ██║             ║
║   ██║     ██╔══██║██╔══██║   ██║             ║
║   ╚██████╗██║  ██║██║  ██║   ██║             ║
║    ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝             ║
║                                               ║
║   ██╗   ██╗ █████╗ ██╗   ██╗██╗  ████████╗  ║
║   ██║   ██║██╔══██╗██║   ██║██║  ╚══██╔══╝  ║
║   ██║   ██║███████║██║   ██║██║     ██║     ║
║   ╚██╗ ██╔╝██╔══██║██║   ██║██║     ██║     ║
║    ╚████╔╝ ██║  ██║╚██████╔╝███████╗██║     ║
║     ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝     ║
║                                               ║
╚═══════════════════════════════════════════════╝`;

  const networkArt = `
   ◉───────◉───────◉
   │       │       │
   │   ╔═══╧═══╗   │
   ◉───║ VAULT ║───◉
   │   ╚═══╤═══╝   │
   │       │       │
   ◉───────◉───────◉
  `;

  return (
    <div className="space-y-8 flex flex-col items-center">
      <pre className="text-black text-[10px] leading-tight font-mono opacity-60 text-center">
        {vaultArt}
      </pre>
      
      <pre className="text-black text-xs leading-tight font-mono opacity-40 text-center">
        {networkArt}
      </pre>

      <pre className="text-black text-sm leading-tight font-mono opacity-50 text-center">
        {lockFrames[frame]}
      </pre>

      <div className="border-t border-b border-black py-4 my-6">
        <div className="grid grid-cols-3 gap-4 text-center font-mono text-xs">
          <div>
            <div className="text-2xl font-bold">256</div>
            <div className="text-gray-500">BIT_ENCRYPTION</div>
          </div>
          <div>
            <div className="text-2xl font-bold">∞</div>
            <div className="text-gray-500">CONVERSATIONS</div>
          </div>
          <div>
            <div className="text-2xl font-bold">0</div>
            <div className="text-gray-500">KNOWLEDGE</div>
          </div>
        </div>
      </div>

      <div className="space-y-2 text-xs font-mono text-gray-600">
        <div className="flex items-center gap-2">
          <span className="text-black">▸</span>
          <span>PASTE_CONVERSATIONS</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-black">▸</span>
          <span>AUTO_SYNC_ENABLED</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-black">▸</span>
          <span>AI_AGENT_READY</span>
        </div>
      </div>
    </div>
  );
}
