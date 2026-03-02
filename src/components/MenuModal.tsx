import React from 'react';
import { X, Globe, HelpCircle, Send, MessageCircle, Moon, Sun, Zap } from 'lucide-react';
import { useTheme } from '../ThemeContext';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 transition-opacity">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Меню</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-4 flex flex-col gap-2">
          <a href="https://k-svoe.ru/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors">
            <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
              <Globe className="w-5 h-5" />
            </div>
            <span className="font-medium text-gray-900">Наш сайт</span>
          </a>
          <a href="#" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors">
            <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
              <HelpCircle className="w-5 h-5" />
            </div>
            <span className="font-medium text-gray-900">Информация / FAQ</span>
          </a>
          <a href="https://t.me/syvenirshop" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
              <Send className="w-5 h-5" />
            </div>
            <span className="font-medium text-gray-900">Наш Telegram канал</span>
          </a>
          <a href="#" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors">
            <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="font-medium text-gray-900">Связь с менеджером</span>
          </a>
        </div>
        
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Тема оформления</h3>
          <div className="grid grid-cols-3 gap-3">
            <button 
              onClick={() => setTheme('light')}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
            >
              <Sun className={`w-6 h-6 ${theme === 'light' ? 'text-indigo-600' : 'text-gray-500'}`} />
              <span className={`text-xs font-medium ${theme === 'light' ? 'text-indigo-600' : 'text-gray-700'}`}>Светлая</span>
            </button>
            <button 
              onClick={() => setTheme('dark')}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
            >
              <Moon className={`w-6 h-6 ${theme === 'dark' ? 'text-indigo-600' : 'text-gray-500'}`} />
              <span className={`text-xs font-medium ${theme === 'dark' ? 'text-indigo-600' : 'text-gray-700'}`}>Тёмная</span>
            </button>
            <button 
              onClick={() => setTheme('modern')}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === 'modern' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
            >
              <Zap className={`w-6 h-6 ${theme === 'modern' ? 'text-indigo-600' : 'text-gray-500'}`} />
              <span className={`text-xs font-medium ${theme === 'modern' ? 'text-indigo-600' : 'text-gray-700'}`}>2026</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
