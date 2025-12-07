import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, X, Sparkles } from 'lucide-react';

export default function AIAgent({ conversations, onClose }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { role: 'agent', content: 'Hello! I can search through your chat history. Try asking me something like "Find conversations about Python" or "What did I discuss about AI?"' }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const searchConversations = (searchQuery) => {
    const query = searchQuery.toLowerCase();
    const results = [];

    conversations.forEach(conv => {
      let relevance = 0;
      const matchedMessages = [];

      // Search in title
      if (conv.title.toLowerCase().includes(query)) {
        relevance += 10;
      }

      // Search in messages
      conv.messages.forEach((msg, idx) => {
        if (msg.content.toLowerCase().includes(query)) {
          relevance += 5;
          matchedMessages.push({ index: idx, content: msg.content.substring(0, 150) });
        }
      });

      if (relevance > 0) {
        results.push({
          conversation: conv,
          relevance,
          matchedMessages: matchedMessages.slice(0, 3)
        });
      }
    });

    return results.sort((a, b) => b.relevance - a.relevance).slice(0, 5);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setLoading(true);

    try {
      // Search local conversations
      const results = searchConversations(query);
      
      // Build context for LLM
      let context = `You are a helpful AI assistant for ChatVault. The user has ${conversations.length} conversations stored.\n\n`;
      
      if (results.length > 0) {
        context += `I found ${results.length} relevant conversations:\n`;
        results.forEach((result, idx) => {
          context += `${idx + 1}. "${result.conversation.title}" (${result.conversation.source}) - ${result.conversation.messageCount} messages\n`;
          if (result.matchedMessages.length > 0) {
            context += `   Sample: "${result.matchedMessages[0].content.substring(0, 100)}..."\n`;
          }
        });
      }
      
      context += `\nUser question: ${query}\n\nProvide a helpful response about their conversations.`;

      // Call Groq API (free LLM)
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('groq_api_key') || 'gsk_demo_key'}`
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: 'You are a helpful assistant for ChatVault, a conversation storage system.' },
            { role: 'user', content: context }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      if (response.ok) {
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        setMessages(prev => [...prev, { role: 'agent', content: aiResponse }]);
      } else {
        // Fallback to local search if API fails
        let fallbackResponse = '';
        if (results.length === 0) {
          fallbackResponse = `I couldn't find any conversations matching "${query}". Try different keywords or check if you have conversations stored.`;
        } else {
          fallbackResponse = `Found ${results.length} relevant conversation${results.length > 1 ? 's' : ''}:\n\n`;
          results.forEach((result, idx) => {
            fallbackResponse += `${idx + 1}. **${result.conversation.title}** (${result.conversation.source})\n`;
            fallbackResponse += `   ${result.conversation.messageCount} messages • ${new Date(result.conversation.createdAt).toLocaleDateString()}\n`;
            if (result.matchedMessages.length > 0) {
              fallbackResponse += `   Preview: "${result.matchedMessages[0].content.substring(0, 100)}..."\n`;
            }
            fallbackResponse += '\n';
          });
        }
        setMessages(prev => [...prev, { role: 'agent', content: fallbackResponse }]);
      }
    } catch (error) {
      console.error('Agent error:', error);
      setMessages(prev => [...prev, { 
        role: 'agent', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    }
    
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-black w-full max-w-3xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <pre className="text-black text-[8px] leading-tight font-mono opacity-60">
{`╔═╗
║◉║
╚═╝`}
            </pre>
            <div className="relative">
              <Bot className="w-6 h-6 text-black" />
              <Sparkles className="w-3 h-3 text-black absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-mono text-black">VAULT_AGENT</h2>
              <p className="text-xs text-gray-600 font-mono">AI-powered search assistant</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
            >
              {msg.role === 'agent' && (
                <div className="w-8 h-8 bg-black text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[80%] p-3 font-mono text-sm ${
                  msg.role === 'user'
                    ? 'bg-black text-white'
                    : 'bg-white text-black border border-gray-300'
                }`}
              >
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed">
                  {msg.content}
                </pre>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-black text-white flex items-center justify-center">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
              <div className="bg-white text-black border border-gray-300 p-3">
                <span className="font-mono text-xs">Searching vault...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-black bg-white">
          {!localStorage.getItem('groq_api_key') && (
            <div className="mb-3 p-2 bg-yellow-50 border border-yellow-300 text-xs font-mono">
              <span className="text-yellow-800">⚠ No API key set. </span>
              <a 
                href="https://console.groq.com/keys" 
                target="_blank" 
                rel="noopener noreferrer"
                className="underline text-blue-600"
              >
                Get free Groq API key
              </a>
              <input
                type="password"
                placeholder="Paste API key here..."
                onBlur={(e) => {
                  if (e.target.value.trim()) {
                    localStorage.setItem('groq_api_key', e.target.value.trim());
                    e.target.value = '';
                  }
                }}
                className="w-full mt-2 px-2 py-1 border border-gray-300 text-xs"
              />
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask me anything about your conversations..."
              className="flex-1 px-4 py-3 bg-white border border-black focus:border-black focus:outline-none text-black font-mono text-sm"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 font-mono font-bold text-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
