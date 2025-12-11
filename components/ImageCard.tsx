import React, { useState } from 'react';
import { Heart, Copy, Check, Trash2, Layers } from 'lucide-react';
import { Post } from '../types';

interface ImageCardProps {
  post: Post;
  onClick: (post: Post) => void;
  onDelete?: (postId: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ post, onClick, onDelete }) => {
  const [copied, setCopied] = useState(false);
  const isGallery = post.gallery && post.gallery.length > 1;

  const handleCopyPrompt = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(post.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除这个作品吗？此操作无法撤销。')) {
        onDelete?.(post.id);
    }
  };

  return (
    <div 
      className="relative group mb-4 break-inside-avoid cursor-zoom-in rounded-xl overflow-hidden bg-gray-100"
      onClick={() => onClick(post)}
    >
      <img 
        src={post.imageUrl} 
        alt={post.title} 
        loading="lazy"
        className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
      />
      
      {/* Multi-image Indicator */}
      {isGallery && (
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-white p-1.5 rounded-md border border-white/10 z-10">
            <Layers className="w-3.5 h-3.5" />
        </div>
      )}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        
        {/* Top Right Actions */}
        <div className="absolute top-3 right-3 flex gap-2">
             <span className="bg-black/50 backdrop-blur-md text-white text-xs px-2 py-1 rounded-md border border-white/10">
                {post.tool}
             </span>
             {onDelete && (
                <button 
                    onClick={handleDelete}
                    className="bg-red-500/80 hover:bg-red-600 backdrop-blur-md text-white p-1 rounded-md border border-white/10 transition-colors"
                    title="删除作品"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
             )}
        </div>

        {/* Bottom Metadata */}
        <div className="text-white">
          <h3 className="font-semibold text-sm mb-1 truncate">{post.title}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-gray-200">
               <img src={post.author.avatar} className="w-5 h-5 rounded-full" alt="author" />
               <span className="truncate max-w-[80px]">{post.author.name}</span>
            </div>
            
            <div className="flex items-center gap-3">
               <div className="flex items-center gap-1 text-xs">
                  <Heart className="w-3.5 h-3.5" />
                  <span>{post.likes}</span>
               </div>
               <button 
                onClick={handleCopyPrompt}
                className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full transition-colors ${copied ? 'bg-green-500 text-white' : 'bg-white/20 hover:bg-white/40 text-white'}`}
               >
                 {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                 {copied ? '已复制' : '提示词'}
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;