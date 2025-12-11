import React, { useEffect, useState, useCallback } from 'react';
import { X, Heart, MessageCircle, Share2, Copy, Check, Send, ChevronLeft, ChevronRight, Edit3, Grid, ExternalLink } from 'lucide-react';
import { Post, User } from '../types';

interface PostDetailModalProps {
  post: Post;
  relatedPosts?: Post[]; // List of posts for the sidebar
  currentUser: User;
  onClose: () => void;
  onComment: (postId: string, content: string) => void;
  onEdit?: (post: Post) => void;
  onPostChange?: (post: Post) => void; // Handler to switch post without closing modal
}

const PostDetailModal: React.FC<PostDetailModalProps> = ({ 
  post, 
  relatedPosts = [], 
  currentUser, 
  onClose, 
  onComment, 
  onEdit,
  onPostChange 
}) => {
  const [copied, setCopied] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const isAuthor = currentUser.id === post.author.id;

  // Reset image index when post changes
  useEffect(() => {
    setCurrentImageIndex(0);
    setCommentText('');
    
    // CRITICAL: Scroll to top of the modal container when post changes
    const modalContainer = document.querySelector('.modal-scroll-container');
    if (modalContainer) {
        modalContainer.scrollTop = 0;
    }
  }, [post.id]);

  // Prepare images list: Gallery or just single ImageUrl
  const allImages = post.gallery && post.gallery.length > 0 
    ? post.gallery 
    : [post.imageUrl];

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Filter out current post from related list (SHOW ALL, NO SLICE LIMIT)
  const sidebarPosts = relatedPosts
    .filter(p => p.id !== post.id);

  // Navigation Logic
  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  }, [allImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  }, [allImages.length]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextImage, prevImage, onClose]);

  const handleCopy = () => {
    navigator.clipboard.writeText(post.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-md animate-in fade-in duration-200 custom-scrollbar modal-scroll-container" onClick={onClose}>
      
      {/* Close Button (Fixed relative to screen) */}
      <button 
        onClick={onClose}
        className="fixed top-6 right-6 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full z-[60] transition-all"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main Container Layout: Scrollable wrapper */}
      {/* 
         LAYOUT EXPLANATION:
         - flex items-start: Ensures the Main Card (left) and Sidebar (right) align at the top.
         - gap-6 lg:gap-8: Spacing between the card and the sidebar.
      */}
      <div className="min-h-screen w-full flex items-start justify-center p-4 md:p-8 gap-6 lg:gap-8 py-12">
        
        {/* === LEFT COLUMN: MAIN CARD === */}
        {/* sticky top-6: This makes the card "stick" to the top of the viewport when scrolling down the long sidebar */}
        <div 
          className="sticky top-6 bg-white flex-1 min-w-0 max-w-5xl h-[85vh] md:h-[90vh] rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-2xl relative shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image Carousel Container */}
          <div className="lg:w-2/3 h-[45vh] lg:h-full bg-black relative flex items-center justify-center group overflow-hidden select-none">
             
             {/* Main Image */}
             <img 
              src={allImages[currentImageIndex]} 
              alt={`${post.title} - ${currentImageIndex + 1}`} 
              className="w-full h-full object-contain transition-opacity duration-300" 
             />
             
             {/* Navigation UI */}
             {allImages.length > 1 && (
               <>
                 <button 
                   onClick={(e) => { e.stopPropagation(); prevImage(); }}
                   className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 outline-none"
                 >
                   <ChevronLeft className="w-6 h-6" />
                 </button>

                 <button 
                   onClick={(e) => { e.stopPropagation(); nextImage(); }}
                   className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 outline-none"
                 >
                   <ChevronRight className="w-6 h-6" />
                 </button>
                 
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-10 px-4 py-2 rounded-full bg-black/20 backdrop-blur-sm">
                   {allImages.map((_, idx) => (
                     <button
                       key={idx}
                       onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                       className={`h-2 rounded-full transition-all duration-300 ${
                         idx === currentImageIndex 
                           ? 'bg-white w-6' 
                           : 'bg-white/30 w-2 hover:bg-white/50'
                       }`}
                     />
                   ))}
                 </div>
               </>
             )}
          </div>

          {/* Info & Interaction */}
          <div className="lg:w-1/3 h-[55vh] lg:h-full bg-white flex flex-col border-l border-gray-100">
            
            {/* Header: Author */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white flex-shrink-0">
              <div className="flex items-center gap-3">
                <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full border border-gray-100" />
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight truncate max-w-[150px]">{post.title}</h3>
                  <p className="text-sm text-gray-500">by <span className="text-black font-medium">{post.author.name}</span></p>
                </div>
              </div>
              
              {isAuthor ? (
                  <button 
                      onClick={() => onEdit && onEdit(post)}
                      className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 bg-gray-100 hover:bg-gray-200 px-4 py-1.5 rounded-full transition-colors"
                  >
                      <Edit3 className="w-3.5 h-3.5" />
                      编辑
                  </button>
              ) : (
                  <button className="text-sm font-semibold text-brand-600 hover:bg-brand-50 px-3 py-1.5 rounded-full transition-colors">
                      关注
                  </button>
              )}
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {post.description && (
                <p className="text-gray-600 leading-relaxed text-sm">
                  {post.description}
                </p>
              )}

              {/* Prompt Section */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    Prompt
                  </div>
                  <button 
                    onClick={handleCopy}
                    className={`text-xs flex items-center gap-1 px-2 py-1 rounded border transition-all ${copied ? 'border-green-500 text-green-600 bg-green-50' : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-800 bg-white'}`}
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copied ? '已复制' : '复制'}
                  </button>
                </div>
                <p className="text-sm text-gray-700 font-mono break-words leading-relaxed max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                  {post.prompt}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 cursor-pointer transition-colors">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="text-xs text-gray-400 pt-2 border-t border-gray-50 flex items-center gap-4">
                 <span>发布于 {post.createdAt}</span>
                 <span>{post.views.toLocaleString()} 次浏览</span>
              </div>

              {/* Comments */}
              <div>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      评论 <span className="text-gray-400 font-normal text-sm">{post.comments.length}</span>
                  </h4>
                  {post.comments.length > 0 ? (
                      <div className="space-y-4 pb-2">
                          {post.comments.map(comment => (
                              <div key={comment.id} className="flex gap-3">
                                  <img src={comment.user.avatar} alt={comment.user.name} className="w-8 h-8 rounded-full flex-shrink-0" />
                                  <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-0.5">
                                          <span className="font-semibold text-sm text-gray-900">{comment.user.name}</span>
                                          <span className="text-xs text-gray-400">{comment.createdAt}</span>
                                      </div>
                                      <p className="text-sm text-gray-700 leading-relaxed">{comment.user.id === 'u4' ? '宫崎骏风格拿捏得很到位啊，很有意境。' : comment.content}</p>
                                  </div>
                              </div>
                          ))}
                      </div>
                  ) : (
                      <div className="text-center py-6 text-gray-400 text-sm bg-gray-50 rounded-lg">
                          <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          暂无评论
                      </div>
                  )}
              </div>
            </div>

            {/* Footer Input */}
            <div className="p-4 border-t border-gray-100 bg-white">
              <form onSubmit={handleSubmitComment} className="flex gap-2 relative">
                  <img src={currentUser.avatar} alt="Me" className="w-8 h-8 rounded-full flex-shrink-0 mt-1" />
                  <div className="flex-1 relative">
                      <input 
                          type="text" 
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder="写下你的想法..." 
                          className="w-full bg-gray-100 border-none rounded-2xl py-2 pl-4 pr-10 text-sm focus:ring-2 focus:ring-gray-200 focus:bg-white transition-all"
                      />
                      <button 
                          type="submit"
                          disabled={!commentText.trim()}
                          className="absolute right-1 top-1 p-1.5 text-brand-600 hover:bg-brand-50 rounded-full disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                      >
                          <Send className="w-4 h-4" />
                      </button>
                  </div>
              </form>
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN: SIDEBAR === */}
        {/* hidden lg:flex ensures it only appears on large screens. */}
        <div className="hidden lg:flex flex-col gap-4 w-28 shrink-0 z-10 mt-2 pb-20">
            <div className="text-white/80 text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 mb-2 bg-black/40 backdrop-blur-md py-2 rounded-full border border-white/10">
                <Grid className="w-3 h-3" />
                更多灵感
            </div>
            
            <div className="flex flex-col gap-4 items-center py-2">
                {sidebarPosts.map((relatedPost) => (
                    <div 
                        key={relatedPost.id}
                        className="group relative w-24 h-24 rounded-2xl overflow-hidden cursor-pointer shadow-lg transition-all hover:scale-105 hover:ring-2 hover:ring-white ring-1 ring-white/20 bg-gray-900 flex-shrink-0"
                        onClick={(e) => {
                            e.stopPropagation();
                            onPostChange?.(relatedPost);
                        }}
                        title={relatedPost.title}
                    >
                        <img 
                            src={relatedPost.imageUrl} 
                            alt={relatedPost.title} 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                        
                        {/* Tool Badge on Hover */}
                        <div className="absolute bottom-0 left-0 right-0 p-1.5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 flex justify-center">
                             <span className="text-[10px] bg-black/60 backdrop-blur-md text-white px-1.5 py-0.5 rounded-md truncate max-w-full">
                                {relatedPost.tool}
                             </span>
                        </div>
                    </div>
                ))}
                
                {sidebarPosts.length === 0 && (
                    <div className="text-white/40 text-xs text-center mt-10 px-2">
                        没有更多相似作品了
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default PostDetailModal;