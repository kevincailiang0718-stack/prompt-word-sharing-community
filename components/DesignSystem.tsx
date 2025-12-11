
import React from 'react';
import { ArrowLeft, Search, Upload, Bell, Heart, Share2, MessageCircle, Copy, Check, Trash2, Camera, Settings, MapPin, Grid, Bookmark, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { CURRENT_USER, MOCK_POSTS } from '../constants';
import ImageCard from './ImageCard';
import Navbar from './Navbar';

interface DesignSystemProps {
  onBack: () => void;
}

const DesignSystem: React.FC<DesignSystemProps> = ({ onBack }) => {
  const samplePost = MOCK_POSTS[0];

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-20">
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">UI Design System & Component Library</h1>
          <p className="text-sm text-gray-500 mt-1">用于 UI 视觉调整、切图与规范验收</p>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回应用
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12 space-y-16">

        {/* 1. Colors */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">01</span> 
            Color Palette / 品牌色板
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {/* Grayscale */}
            <div className="space-y-2">
                <div className="h-24 rounded-lg bg-black shadow-lg flex items-end p-3 text-white font-mono text-xs">#000000</div>
                <div className="h-12 rounded-lg bg-gray-900"></div>
                <div className="h-12 rounded-lg bg-gray-800"></div>
                <div className="h-12 rounded-lg bg-gray-500"></div>
                <div className="h-12 rounded-lg bg-gray-200"></div>
                <div className="h-12 rounded-lg bg-gray-100"></div>
                <div className="h-12 rounded-lg bg-gray-50 border"></div>
                <span className="text-xs text-gray-500 block text-center mt-2">Grayscale / Neutral</span>
            </div>
            
            {/* Brand Blue */}
            <div className="space-y-2">
                <div className="h-24 rounded-lg bg-[#0c4a6e] shadow-lg flex items-end p-3 text-white font-mono text-xs">Brand 900</div>
                <div className="h-12 rounded-lg bg-[#0284c7]"></div>
                <div className="h-12 rounded-lg bg-[#0ea5e9] flex items-center justify-center text-white text-xs">Brand 500 (Main)</div>
                <div className="h-12 rounded-lg bg-[#e0f2fe]"></div>
                <div className="h-12 rounded-lg bg-[#f0f9ff]"></div>
                <span className="text-xs text-gray-500 block text-center mt-2">Brand Colors</span>
            </div>

            {/* Semantic */}
            <div className="space-y-2">
                <div className="h-16 rounded-lg bg-red-500 flex items-end p-2 text-white text-xs">Error / Red 500</div>
                <div className="h-16 rounded-lg bg-green-500 flex items-end p-2 text-white text-xs">Success / Green 500</div>
                <div className="h-16 rounded-lg bg-yellow-400 flex items-end p-2 text-white text-xs">Warning / Yellow 400</div>
                <div className="h-16 rounded-lg bg-purple-500 flex items-end p-2 text-white text-xs">Accent / Purple 500</div>
                <span className="text-xs text-gray-500 block text-center mt-2">Semantic</span>
            </div>
          </div>
        </section>

        {/* 2. Typography */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">02</span> 
            Typography / 字体排版
          </h2>
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
             <div>
                <span className="text-xs text-gray-400 mb-1 block font-mono">H1 / Bold / 30px</span>
                <h1 className="text-3xl font-bold text-gray-900">The quick brown fox jumps over the lazy dog</h1>
                <h1 className="text-3xl font-bold text-gray-900 mt-2">灵感社区 - 探索 AI 艺术的无限可能</h1>
             </div>
             <div>
                <span className="text-xs text-gray-400 mb-1 block font-mono">H2 / Bold / 24px</span>
                <h2 className="text-2xl font-bold text-gray-900">用户个人中心设计规范</h2>
             </div>
             <div>
                <span className="text-xs text-gray-400 mb-1 block font-mono">H3 / Bold / 20px</span>
                <h3 className="text-xl font-bold text-gray-900">作品标题与副标题</h3>
             </div>
             <div>
                <span className="text-xs text-gray-400 mb-1 block font-mono">Body / Regular / 14px - 16px</span>
                <p className="text-base text-gray-600 leading-relaxed max-w-2xl">
                    这是一段正文文本。通常用于文章详情、作品描述或长篇评论。我们使用 Inter 和 Noto Sans SC 作为主要字体，确保在不同操作系统下都有良好的阅读体验。行高设置为 relaxed 以增加可读性。
                </p>
             </div>
             <div>
                <span className="text-xs text-gray-400 mb-1 block font-mono">Caption / Small / 12px</span>
                <p className="text-xs text-gray-500">辅助说明文字，通常用于日期、标签或元数据。</p>
             </div>
          </div>
        </section>

        {/* 3. Buttons & Interactives */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">03</span> 
            Buttons & Inputs / 按钮与输入
          </h2>
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-8">
            
            {/* Buttons */}
            <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Buttons</h4>
                <div className="flex flex-wrap items-center gap-4">
                    <button className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                        Primary Button
                    </button>
                    <button className="bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        Icon Button
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                        Secondary
                    </button>
                    <button className="border border-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                        Outline
                    </button>
                    <button className="text-gray-600 hover:text-black font-medium hover:underline px-4">
                        Ghost / Link
                    </button>
                    <button disabled className="bg-gray-200 text-gray-400 px-6 py-2 rounded-lg font-medium cursor-not-allowed">
                        Disabled
                    </button>
                </div>
            </div>

            {/* Inputs */}
            <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Form Elements</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Text Input</label>
                        <input type="text" placeholder="Placeholder text..." className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-black outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Active Input</label>
                        <input type="text" defaultValue="Focused value" className="w-full border border-black ring-2 ring-gray-100 rounded-lg px-4 py-2 text-sm outline-none" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Textarea</label>
                        <textarea placeholder="Type something..." className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm h-24 resize-none outline-none"></textarea>
                    </div>
                </div>
            </div>

             {/* Tags */}
             <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Tags & Chips</h4>
                <div className="flex gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">#TagDefault</span>
                    <span className="px-3 py-1 bg-black text-white text-xs rounded-full">#ActiveTag</span>
                    <span className="px-3 py-1 bg-brand-50 text-brand-600 border border-brand-100 text-xs rounded-full">#BrandTag</span>
                </div>
             </div>
          </div>
        </section>

        {/* 4. Navigation & Cards */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">04</span> 
            Components / 组件展示
          </h2>
          
          <div className="space-y-8">
            {/* Navbar Preview */}
            <div className="border border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                <p className="text-xs text-gray-400 mb-2 font-mono">Component: Navbar</p>
                <div className="pointer-events-none">
                    <Navbar 
                        user={CURRENT_USER} 
                        isAuthenticated={true} 
                        onUploadClick={() => {}} 
                        onSearch={() => {}} 
                        onHomeClick={() => {}} 
                        onProfileClick={() => {}} 
                        onLoginClick={() => {}}
                    />
                </div>
            </div>

            {/* Cards Preview */}
            <div className="border border-dashed border-gray-300 rounded-lg p-8 bg-gray-50">
                <p className="text-xs text-gray-400 mb-4 font-mono">Component: ImageCard (Masonry Grid Simulation)</p>
                <div className="columns-2 md:columns-4 gap-4">
                    <ImageCard post={MOCK_POSTS[0]} onClick={() => {}} />
                    <ImageCard post={MOCK_POSTS[1]} onClick={() => {}} />
                    <ImageCard post={MOCK_POSTS[2]} onClick={() => {}} />
                    <ImageCard post={MOCK_POSTS[3]} onClick={() => {}} />
                </div>
            </div>

             {/* Profile Header Preview */}
             <div className="border border-dashed border-gray-300 rounded-lg bg-white overflow-hidden">
                <p className="text-xs text-gray-400 p-4 font-mono border-b">Component: User Profile Header (Partial)</p>
                <div className="relative">
                    <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600"></div>
                    <div className="px-8 pb-8">
                        <div className="relative -mt-16 mb-4">
                             <img src={CURRENT_USER.avatar} className="w-32 h-32 rounded-full border-4 border-white shadow-lg" />
                        </div>
                        <h1 className="text-2xl font-bold">{CURRENT_USER.name}</h1>
                        <p className="text-gray-500">@username</p>
                    </div>
                </div>
             </div>
          </div>
        </section>

        {/* 5. Icons */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">05</span> 
            Icons / 图标集 (Lucide React)
          </h2>
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
             <div className="grid grid-cols-6 md:grid-cols-12 gap-6 text-gray-600">
                <Search className="w-6 h-6" />
                <Bell className="w-6 h-6" />
                <Upload className="w-6 h-6" />
                <Heart className="w-6 h-6" />
                <Share2 className="w-6 h-6" />
                <MessageCircle className="w-6 h-6" />
                <Copy className="w-6 h-6" />
                <Check className="w-6 h-6" />
                <Trash2 className="w-6 h-6" />
                <Settings className="w-6 h-6" />
                <Camera className="w-6 h-6" />
                <MapPin className="w-6 h-6" />
                <Grid className="w-6 h-6" />
                <Bookmark className="w-6 h-6" />
                <Sparkles className="w-6 h-6" />
                <Wand2 className="w-6 h-6" />
             </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default DesignSystem;
