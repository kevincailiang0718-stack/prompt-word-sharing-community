import React, { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, ArrowRight, Wand2, Tag, AlignLeft, Trash2, Layout, Star, Plus, Save } from 'lucide-react';
import { AI_TOOLS, ToolType, Post } from '../types';
import { generateImageMetadata, refinePrompt } from '../services/gemini';
import { PRESET_TAGS } from '../constants';

interface UploadModalProps {
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialPost?: Post | null;
}

const UploadModal: React.FC<UploadModalProps> = ({ onClose, onSubmit, initialPost }) => {
  const isEditMode = !!initialPost;

  // Form State - Initialize with initialPost data if available
  const [title, setTitle] = useState(initialPost?.title || '');
  const [description, setDescription] = useState(initialPost?.description || '');
  const [prompt, setPrompt] = useState(initialPost?.prompt || '');
  const [tool, setTool] = useState<ToolType>((initialPost?.tool as ToolType) || 'Midjourney');
  const [tags, setTags] = useState(initialPost?.tags.join(', ') || '');
  
  // Images logic: handle existing URLs and new Files
  const [images, setImages] = useState<{file?: File, preview: string}[]>(() => {
    if (initialPost) {
        if (initialPost.gallery && initialPost.gallery.length > 0) {
            return initialPost.gallery.map(url => ({ preview: url }));
        }
        return [{ preview: initialPost.imageUrl }];
    }
    return [];
  });
  
  // AI States
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    
    const files = Array.from(fileList) as File[];

    if (files.length > 0) {
      const newImages = await Promise.all(files.map(file => {
        return new Promise<{file: File, preview: string}>((resolve) => {
           const reader = new FileReader();
           reader.onloadend = () => {
             resolve({ file, preview: reader.result as string });
           };
           reader.readAsDataURL(file);
        });
      }));

      const updatedImages = [...images, ...newImages];
      setImages(updatedImages);
      
      // Analyze first image if it's the first upload and we are not in edit mode (or just explicit action)
      // In edit mode, we probably don't want to auto-overwrite existing metadata unless requested.
      if (!isEditMode && images.length === 0 && updatedImages.length > 0) {
        analyzeImage(updatedImages[0].preview);
      }
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
  };

  const setAsCover = (index: number) => {
    if (index === 0) return;
    const item = images[index];
    const rest = images.filter((_, i) => i !== index);
    const newImages = [item, ...rest];
    setImages(newImages);
  };

  const analyzeImage = async (base64: string) => {
    // Only analyze if it's a data URL (new upload), avoid re-analyzing http URLs
    if (!base64.startsWith('data:')) return;

    setIsAnalyzing(true);
    const base64Data = base64.split(',')[1];
    if (base64Data) {
        const data = await generateImageMetadata(base64Data);
        if (data) {
            setTitle(prev => prev || data.title || '');
            setDescription(prev => prev || data.description || '');
            setTags(prev => prev || (data.tags ? data.tags.join(', ') : ''));
        }
    }
    setIsAnalyzing(false);
  };

  const handleRefinePrompt = async () => {
    if (!prompt) return;
    setIsRefining(true);
    const improved = await refinePrompt(prompt);
    setPrompt(improved);
    setIsRefining(false);
  };

  const toggleTag = (tag: string) => {
    const currentTags = tags.split(',').map(t => t.trim()).filter(Boolean);
    let newTags;
    if (currentTags.includes(tag)) {
        newTags = currentTags.filter(t => t !== tag);
    } else {
        newTags = [...currentTags, tag];
    }
    setTags(newTags.join(', '));
  };

  const handleSubmit = () => {
    if (images.length === 0 || !title) return;
    
    onSubmit({
      images,
      title,
      description,
      prompt,
      tool,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean)
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-6xl h-[90vh] rounded-[2rem] overflow-hidden flex flex-col shadow-2xl ring-1 ring-white/10">
        
        {/* Header - Minimalist */}
        <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between bg-white z-20">
          <div>
             <h2 className="text-xl font-bold text-gray-900 tracking-tight">
               {isEditMode ? '编辑作品' : '发布创作'}
             </h2>
             <p className="text-xs text-gray-500 mt-0.5">
               {isEditMode ? '更新你的作品信息' : '与世界分享你的灵感瞬间'}
             </p>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-black">
               <X className="w-6 h-6" />
             </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
            
            {/* LEFT COLUMN: Dark Studio / Gallery Mode */}
            <div className="w-full md:w-5/12 bg-neutral-900 p-6 md:p-8 flex flex-col relative overflow-y-auto custom-scrollbar">
              
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-700 via-neutral-900 to-black"></div>

              {images.length > 0 ? (
                <div className="flex flex-col gap-6 relative z-10 h-full">
                    {/* Main Preview (Hero) */}
                    <div className="flex-1 min-h-[300px] flex items-center justify-center bg-black/40 rounded-2xl border border-white/10 overflow-hidden relative group">
                      <img 
                        src={images[0].preview} 
                        alt="Cover" 
                        className="w-full h-full object-contain" 
                      />
                      
                      {/* Cover Badge */}
                      <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/20 font-medium flex items-center gap-1.5">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          封面预览
                      </div>

                      {/* AI Status */}
                      {isAnalyzing && (
                        <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-xl text-white px-4 py-3 rounded-xl border border-white/10 flex items-center gap-3 animate-in slide-in-from-bottom-2">
                            <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
                            <div className="flex-1">
                                <p className="text-sm font-medium">Gemini 正在分析画面...</p>
                                <p className="text-xs text-gray-400">自动生成标题与描述</p>
                            </div>
                        </div>
                      )}
                    </div>

                    {/* Gallery Strip */}
                    <div>
                        <div className="flex items-center justify-between mb-3 text-white/60">
                            <span className="text-xs font-medium uppercase tracking-wider">Gallery ({images.length})</span>
                            <span className="text-[10px]">拖拽调整顺序</span>
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                             {/* Add Button */}
                             <button 
                                onClick={() => fileInputRef.current?.click()}
                                className="aspect-square rounded-xl border border-dashed border-white/20 hover:border-white/50 hover:bg-white/5 transition-all flex flex-col items-center justify-center text-white/40 hover:text-white group"
                             >
                                <Plus className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" />
                             </button>

                             {images.map((img, idx) => (
                                 <div 
                                    key={idx} 
                                    onClick={() => setAsCover(idx)}
                                    className={`relative group aspect-square rounded-xl overflow-hidden cursor-pointer transition-all ${idx === 0 ? 'ring-2 ring-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'opacity-70 hover:opacity-100 hover:ring-1 hover:ring-white/30'}`}
                                 >
                                     <img src={img.preview} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                                     <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                         <button 
                                            onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                                            className="p-1.5 bg-red-500/90 rounded-full text-white hover:bg-red-600 transition-colors"
                                         >
                                            <Trash2 className="w-3.5 h-3.5" />
                                         </button>
                                     </div>
                                 </div>
                             ))}
                        </div>
                    </div>
                </div>
              ) : (
                /* Empty State */
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 border border-dashed border-white/10 bg-white/5 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 hover:border-white/30 transition-all gap-6 group relative"
                >
                  <div className="w-24 h-24 bg-gradient-to-tr from-gray-800 to-gray-900 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-500 border border-white/5">
                    <ImageIcon className="w-10 h-10 text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-center px-8 z-10">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">上传作品图片</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        支持 JPG, PNG 高清原图<br/>
                        推荐尺寸 1024px 以上以获得最佳展示效果
                    </p>
                  </div>
                </div>
              )}
              
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                multiple 
                className="hidden" 
              />
            </div>

            {/* RIGHT COLUMN: Clean Form */}
            <div className="w-full md:w-7/12 bg-white flex flex-col">
                
                <div className="flex-1 overflow-y-auto p-8 md:p-10 space-y-8 custom-scrollbar">
                    
                    {/* Section: Basic Info */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2">作品标题</label>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="无题..."
                                className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 text-lg font-medium placeholder-gray-400 focus:ring-2 focus:ring-black/5 focus:bg-white transition-all outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                                <AlignLeft className="w-4 h-4 text-gray-400" />
                                创作背后的故事
                            </label>
                            <textarea 
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="分享你的创作灵感、构思过程..."
                                className="w-full h-32 bg-gray-50 border-none rounded-xl px-5 py-4 text-sm text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-black/5 focus:bg-white transition-all outline-none resize-none leading-relaxed"
                            />
                        </div>
                    </div>

                    <div className="h-px bg-gray-100 w-full my-2"></div>

                    {/* Section: Tech Specs */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                             <label className="text-sm font-bold text-gray-900 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-purple-600" />
                                提示词 (Prompt)
                             </label>
                             <button 
                                onClick={handleRefinePrompt}
                                disabled={!prompt || isRefining}
                                className="group flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition-all disabled:opacity-50"
                             >
                                {isRefining ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
                                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:opacity-80">
                                    AI 智能润色
                                </span>
                             </button>
                        </div>
                        <div className="relative">
                            <textarea 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g. A futuristic cyberpunk city..."
                                className="w-full h-36 bg-gray-900 text-gray-100 border-none rounded-xl px-5 py-4 text-sm font-mono focus:ring-2 focus:ring-purple-500/20 transition-all outline-none resize-none leading-relaxed custom-scrollbar"
                            />
                            <div className="absolute bottom-3 right-3 text-[10px] text-gray-500 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
                                {prompt.length} chars
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">工具 / Tool</label>
                                <div className="relative">
                                    <select 
                                        value={tool}
                                        onChange={(e) => setTool(e.target.value as ToolType)}
                                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-black/5 outline-none appearance-none cursor-pointer hover:bg-gray-100 transition-colors"
                                    >
                                        {AI_TOOLS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                        <ArrowRight className="w-4 h-4 rotate-90" />
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">标签 / Tags</label>
                                <div className="relative">
                                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input 
                                        type="text" 
                                        value={tags}
                                        onChange={(e) => setTags(e.target.value)}
                                        placeholder="Portrait, 8k..."
                                        className="w-full bg-gray-50 border-none rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-black/5 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Preset Tags */}
                        <div>
                            <div className="flex flex-wrap gap-2">
                                {PRESET_TAGS.map(tag => {
                                    const isActive = tags.split(',').map(t => t.trim()).includes(tag);
                                    return (
                                        <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 font-medium ${
                                                isActive 
                                                ? 'bg-black text-white border-black' 
                                                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-black hover:bg-gray-50'
                                            }`}
                                        >
                                            {tag}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Action Bar */}
                <div className="p-6 md:p-8 bg-white border-t border-gray-100 flex justify-between items-center z-10">
                    <span className="text-xs text-gray-400 font-medium hidden md:block">
                        * 提示词和工具信息有助于他人学习
                    </span>
                    <div className="flex gap-4 w-full md:w-auto">
                        <button 
                            onClick={onClose} 
                            className="flex-1 md:flex-none px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-xl text-sm font-bold transition-colors"
                        >
                            取消
                        </button>
                        <button 
                            onClick={handleSubmit}
                            disabled={images.length === 0 || !title}
                            className="flex-1 md:flex-none px-8 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-black/20 flex items-center justify-center gap-2"
                        >
                            {isEditMode ? (
                                <>
                                    <Save className="w-4 h-4" />
                                    保存修改
                                </>
                            ) : (
                                <>
                                    发布作品
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;