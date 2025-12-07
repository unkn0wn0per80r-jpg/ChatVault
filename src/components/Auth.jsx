import React, { useState, useEffect } from 'react';
import { Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import FloatingParticles from './FloatingParticles';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const asciiLogo = `
 ██████╗██╗  ██╗ █████╗ ████████╗
██╔════╝██║  ██║██╔══██╗╚══██╔══╝
██║     ███████║███████║   ██║   
██║     ██╔══██║██╔══██║   ██║   
╚██████╗██║  ██║██║  ██║   ██║   
 ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   
██╗   ██╗ █████╗ ██╗   ██╗██╗  ████████╗
██║   ██║██╔══██╗██║   ██║██║  ╚══██╔══╝
██║   ██║███████║██║   ██║██║     ██║   
╚██╗ ██╔╝██╔══██║██║   ██║██║     ██║   
 ╚████╔╝ ██║  ██║╚██████╔╝███████╗██║   
  ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝   
  `;

  return (
    <div className="min-h-screen bg-white text-black flex relative overflow-hidden">
      <FloatingParticles />
      
      {/* Left side - ASCII Branding */}
      <div className="hidden lg:flex lg:w-1/2 p-16 flex-col justify-between relative z-10 bg-black text-white">
        <div>
          <pre className="text-white text-[8px] leading-tight mb-8 font-mono opacity-80">
            {asciiLogo}
          </pre>
          
          <div className="space-y-8 max-w-md">
            <div className="border-l-2 border-white pl-6">
              <h2 className="text-4xl font-bold leading-tight mb-4">
                ENCRYPTED.<br />
                SYNCHRONIZED.<br />
                INTELLIGENT.
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed font-mono">
                &gt; Auto-sync from ChatGPT, Claude, Gemini<br />
                &gt; AI-powered search agent<br />
                &gt; End-to-end encryption<br />
                &gt; Zero-knowledge architecture
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2 text-xs text-gray-500 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-white">●</span>
            <span>ENCRYPTION: AES-256-GCM</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white">●</span>
            <span>SYNC: REAL-TIME</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white">●</span>
            <span>AGENT: ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Right side - Auth form */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md bg-white border border-black p-8">
          <div className="lg:hidden mb-8">
            <h1 className="text-2xl font-bold font-mono">CHATVAULT</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2 font-mono">
              {isLogin ? 'ACCESS_VAULT' : 'CREATE_ACCOUNT'}
            </h2>
            <p className="text-gray-600 text-sm font-mono">
              {isLogin ? 'authenticate to continue' : 'initialize new vault'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600">EMAIL</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-black focus:border-black focus:outline-none transition-colors text-black font-mono text-sm"
                  placeholder="user@domain.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono mb-2 text-gray-600">PASSWORD</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-black focus:border-black focus:outline-none transition-colors text-black font-mono text-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-500 text-red-700 text-xs font-mono">
                ERROR: {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 font-mono font-bold hover:bg-gray-800 transition-colors disabled:opacity-50 text-sm"
            >
              {loading ? 'PROCESSING...' : isLogin ? 'AUTHENTICATE' : 'INITIALIZE'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-xs text-gray-600 hover:text-black transition-colors font-mono"
            >
              {isLogin ? '&gt; create_new_account' : '&gt; login_existing'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
