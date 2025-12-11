import React from 'react';
import { MapPin, Calendar, Settings, Share2, Edit3, Image as ImageIcon, Grid, Heart, Bookmark, Camera } from 'lucide-react';
import { Post, User } from '../types';
import ImageCard from './ImageCard';

interface UserProfileProps {
  user: User;
  posts: Post[];
  onPostClick: (post: Post) => void;
  onDeletePost: (postId: string) => void;
  onEditProfile: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, posts, onPostClick, onDeletePost, onEditProfile }) => {
  const totalLikes = posts.reduce((acc, curr) => acc + curr.likes, 0);
  const totalViews = posts.reduce((acc, curr) => acc + curr.views, 0);

  return (
    <div className="w-full min-h-screen bg-gray-50 pb-20">
      {/* 1. Header Banner */}
      <div className="group relative h-64 md:h-80 w-full overflow-hidden bg-gray-800">
         {/* Decorative Gradient & Pattern */}
         <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 opacity-90"></div>
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
         
         {/* Edit Cover Button (Hover) */}
         <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
             <button className="bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-full hover:bg-black/60 transition-colors text-sm font-medium flex items-center gap-2 border border-white/20">
                <Camera className="w-4 h-4" />
                更换封面
             </button>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* 2. Floating Profile Info Card */}
        <div className="relative -mt-20 mb-10 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-start gap-6 z-10">
            
            {/* Avatar Section */}
            <div className="relative -mt-24 md:-mt-24 flex-shrink-0 mx-auto md:mx-0 group">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-[6px] border-white shadow-xl overflow-hidden bg-white">
                    <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                </div>
                <button 
                  onClick={onEditProfile}
                  className="absolute bottom-2 right-2 p-2.5 bg-white rounded-full shadow-lg text-gray-600 hover:text-brand-600 border border-gray-100 transition-colors"
                >
                    <Edit3 className="w-4 h-4" />
                </button>
            </div>
            
            {/* User Details */}
            <div className="flex-1 text-center md:text-left w-full pt-2">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center justify-center md:justify-start gap-2">
                            {user.name}
                            <span className="px-2 py-0.5 bg-brand-50 text-brand-600 text-xs rounded-full border border-brand-100 font-medium">PRO</span>
                        </h1>
                        <p className="text-gray-500 font-medium tracking-wide">@creative_soul_ai</p>
                        
                        <p className="text-gray-600 mt-4 max-w-2xl text-sm leading-relaxed mx-auto md:mx-0 whitespace-pre-line">
                            {user.bio || "这个人很懒，什么都没有写..."}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 justify-center md:justify-end mt-4 md:mt-0 flex-shrink-0">
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-medium transition-colors text-sm">
                            <Share2 className="w-4 h-4" />
                            分享
                        </button>
                        <button 
                          onClick={onEditProfile}
                          className="flex items-center gap-2 px-5 py-2.5 bg-black text-white hover:bg-gray-800 rounded-full font-medium transition-colors text-sm shadow-md hover:shadow-lg"
                        >
                            <Settings className="w-4 h-4" />
                            编辑资料
                        </button>
                    </div>
                </div>
                
                {/* Meta Info & Stats */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-4 gap-x-8 mt-8 text-sm text-gray-500 border-t border-gray-100 pt-6">
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{user.location || "Earth"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>加入于 2023年10月</span>
                    </div>
                    
                    <div className="w-px h-4 bg-gray-200 hidden md:block mx-2"></div>
                    
                    <div className="flex gap-8">
                         <div className="flex flex-col md:flex-row items-center gap-1">
                            <span className="text-lg font-bold text-gray-900">{posts.length}</span>
                            <span className="text-gray-500 text-xs uppercase tracking-wider">作品</span>
                         </div>
                         <div className="flex flex-col md:flex-row items-center gap-1">
                            <span className="text-lg font-bold text-gray-900">{(totalLikes / 1000).toFixed(1)}k</span>
                            <span className="text-gray-500 text-xs uppercase tracking-wider">获赞</span>
                         </div>
                         <div className="flex flex-col md:flex-row items-center gap-1">
                            <span className="text-lg font-bold text-gray-900">{(totalViews / 1000).toFixed(1)}k</span>
                            <span className="text-gray-500 text-xs uppercase tracking-wider">浏览</span>
                         </div>
                    </div>
                </div>
            </div>
        </div>

        {/* 3. Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-gray-200 mb-8 px-2">
            <nav className="flex space-x-2 md:space-x-8">
                <button className="group flex items-center gap-2 border-b-2 border-black pb-4 px-2 text-sm font-bold text-black transition-all">
                    <Grid className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    我的作品
                    <span className="bg-black text-white px-2 py-0.5 rounded-full text-xs ml-1">{posts.length}</span>
                </button>
                <button className="group flex items-center gap-2 border-b-2 border-transparent pb-4 px-2 text-sm font-medium text-gray-500 hover:text-gray-800 hover:border-gray-300 transition-all">
                    <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    赞过的
                </button>
                <button className="group flex items-center gap-2 border-b-2 border-transparent pb-4 px-2 text-sm font-medium text-gray-500 hover:text-gray-800 hover:border-gray-300 transition-all">
                    <Bookmark className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    收藏夹
                </button>
            </nav>
            
             {/* Filter Dropdown (Visual) */}
             <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 pb-4">
                <span className="text-gray-400">排序:</span>
                <select className="bg-transparent border-none font-medium text-gray-700 focus:ring-0 cursor-pointer text-sm hover:text-black transition-colors">
                    <option>最新发布</option>
                    <option>最多点赞</option>
                    <option>最多浏览</option>
                </select>
             </div>
        </div>

        {/* 4. Content Grid */}
        <div className="min-h-[400px]">
            {posts.length > 0 ? (
                <div className="columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
                  {posts.map(post => (
                    <ImageCard 
                      key={post.id} 
                      post={post} 
                      onClick={onPostClick}
                      onDelete={onDeletePost} 
                    />
                  ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-dashed border-gray-200 text-center shadow-sm">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 ring-8 ring-gray-50/50">
                        <ImageIcon className="w-10 h-10 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">这里空空如也</h3>
                    <p className="text-gray-500 max-w-sm mx-auto mb-8 leading-relaxed">
                        还没有发布任何作品。上传你的第一个 AI 艺术创作，记录灵感，开启你的创作分享之旅吧！
                    </p>
                    <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        立即上传作品
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;