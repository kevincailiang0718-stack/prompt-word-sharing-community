import React, { useState } from 'react';
import { X, Lock, ArrowRight, KeyRound } from 'lucide-react';
import { ACCESS_CODE } from '../constants';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSuccess }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === ACCESS_CODE) {
      localStorage.setItem('linggan_auth', code);
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden transform transition-all">
        
        <div className="relative p-8 flex flex-col items-center text-center">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3">
            <Lock className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">创作者入口</h2>
          <p className="text-gray-500 text-sm mb-8 px-4">
            请输入授权码以解锁发布权限、管理作品及参与评论互动。
          </p>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <KeyRound className="w-4 h-4 text-gray-400 group-focus-within:text-black transition-colors" />
              </div>
              <input 
                type="password" 
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError(false);
                }}
                className={`w-full bg-gray-50 border-2 rounded-xl py-3 pl-10 pr-4 text-center tracking-widest font-bold text-lg focus:bg-white transition-all outline-none ${
                  error 
                    ? 'border-red-500 text-red-500 focus:ring-red-200' 
                    : 'border-transparent focus:border-black focus:ring-4 focus:ring-gray-100'
                }`}
                placeholder="ACCESS CODE"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-red-500 text-xs font-medium animate-pulse">
                授权码错误，请重试 (默认: 8888)
              </p>
            )}

            <button 
              type="submit"
              className="w-full bg-black text-white py-3.5 rounded-xl font-bold text-sm hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              验证身份
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 text-xs text-gray-400">
            没有授权码？
            <button onClick={onClose} className="text-gray-900 font-semibold hover:underline ml-1">
              以访客身份浏览
            </button>
          </div>
        </div>
        
        {/* Decorative bottom bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      </div>
    </div>
  );
};

export default AuthModal;