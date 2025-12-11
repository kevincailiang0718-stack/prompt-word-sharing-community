
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ImageCard from './components/ImageCard';
import PostDetailModal from './components/PostDetailModal';
import UploadModal from './components/UploadModal';
import UserProfile from './components/UserProfile';
import AuthModal from './components/AuthModal';
import EditProfileModal from './components/EditProfileModal';
import DesignSystem from './components/DesignSystem';
import { MOCK_POSTS, CURRENT_USER, ACCESS_CODE } from './constants';
import { Post, User } from './types';
import { Sparkles, Palette } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Modal States
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [showDesignSystem, setShowDesignSystem] = useState(false);
  
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<'home' | 'profile'>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check auth on load
  useEffect(() => {
    const savedAuth = localStorage.getItem('linggan_auth');
    if (savedAuth === ACCESS_CODE) {
        setIsAuthenticated(true);
    }
  }, []);

  const handleAuthSuccess = () => {
      setIsAuthenticated(true);
      setIsAuthOpen(false);
  };

  const checkAuth = (action: () => void) => {
    if (isAuthenticated) {
        action();
    } else {
        setIsAuthOpen(true);
    }
  };

  const handleSavePost = (data: any) => {
    // Extract images from data
    const allPreviews = data.images.map((img: any) => img.preview);
    
    if (editingPost) {
        // Update existing post
        const updatedPost: Post = {
            ...editingPost,
            title: data.title,
            description: data.description,
            prompt: data.prompt,
            tool: data.tool,
            tags: data.tags,
            imageUrl: allPreviews[0], // Cover is first image
            gallery: allPreviews,
            // Keep existing author, stats, comments, dates
        };
        
        setPosts(prev => prev.map(p => p.id === editingPost.id ? updatedPost : p));
        setEditingPost(null);
        
        // Optionally update selectedPost if it was the one being edited
        if (selectedPost && selectedPost.id === editingPost.id) {
             setSelectedPost(updatedPost);
        }
    } else {
        // Create new post
        const newPost: Post = {
          id: Math.random().toString(36).substr(2, 9),
          title: data.title,
          description: data.description,
          imageUrl: allPreviews[0], // Cover image is the first one
          gallery: allPreviews, // Store all images in gallery
          prompt: data.prompt,
          tool: data.tool,
          tags: data.tags,
          author: currentUser, // Use current state user
          likes: 0,
          views: 0,
          createdAt: new Date().toLocaleDateString(),
          comments: []
        };
        setPosts([newPost, ...posts]);
        setCurrentView('profile');
    }
    
    setIsUploadOpen(false);
  };

  const handleDeletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    // Also update author info in existing posts for consistency in this session
    setPosts(prev => prev.map(p => {
        if (p.author.id === updatedUser.id) {
            return { ...p, author: updatedUser };
        }
        return p;
    }));
  };

  const handleAddComment = (postId: string, content: string) => {
    const newComment = {
      id: Date.now().toString(),
      user: currentUser,
      content,
      createdAt: '刚刚'
    };

    const updatedPosts = posts.map(p => {
      if (p.id === postId) {
        return { ...p, comments: [...p.comments, newComment] };
      }
      return p;
    });

    setPosts(updatedPosts);

    if (selectedPost && selectedPost.id === postId) {
       const updatedPost = updatedPosts.find(p => p.id === postId);
       if (updatedPost) setSelectedPost(updatedPost);
    }
  };
  
  const openUploadModal = () => {
      setEditingPost(null); // Ensure we are not in edit mode
      setIsUploadOpen(true);
  };

  // Filter posts based on search (Global search)
  const filteredPosts = useMemo(() => {
    if (!searchQuery) return posts;
    const lowerQ = searchQuery.toLowerCase();
    return posts.filter(p => 
      p.title.toLowerCase().includes(lowerQ) || 
      p.tags.some(t => t.toLowerCase().includes(lowerQ)) ||
      p.tool.toLowerCase().includes(lowerQ)
    );
  }, [posts, searchQuery]);

  // Filter for Profile View
  const userPosts = useMemo(() => {
    return posts.filter(p => p.author.id === currentUser.id);
  }, [posts, currentUser]);

  // Determine which list to pass to the modal as "Related"
  const currentContextPosts = currentView === 'home' ? filteredPosts : userPosts;

  // If Design System view is active
  if (showDesignSystem) {
      return <DesignSystem onBack={() => setShowDesignSystem(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 relative">
      <Navbar 
        user={currentUser}
        isAuthenticated={isAuthenticated}
        onUploadClick={() => checkAuth(openUploadModal)} 
        onSearch={setSearchQuery}
        onHomeClick={() => setCurrentView('home')}
        onProfileClick={() => checkAuth(() => setCurrentView('profile'))}
        onLoginClick={() => setIsAuthOpen(true)}
      />

      {currentView === 'home' ? (
        <>
          {/* Hero / Filter Section */}
          <div className="bg-white border-b border-gray-100 py-6 px-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
                   {['为你推荐', '最新发布', 'Midjourney', 'Stable Diffusion', 'Flux'].map((tab, i) => (
                     <button 
                      key={tab}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                     >
                       {tab}
                     </button>
                   ))}
                </div>
                <div className="text-sm text-gray-500 hidden md:block">
                    发现 {posts.length} 个灵感作品
                </div>
            </div>
          </div>

          {/* Main Grid Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {filteredPosts.length > 0 ? (
                <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                  {filteredPosts.map(post => (
                    <ImageCard 
                      key={post.id} 
                      post={post} 
                      onClick={setSelectedPost} 
                    />
                  ))}
                </div>
              ) : (
                 <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <Sparkles className="w-12 h-12 mb-4 text-gray-300" />
                    <p>没有找到相关灵感，试着搜搜别的？</p>
                 </div>
              )}
            </div>
          </main>
        </>
      ) : (
        /* Profile View */
        <UserProfile 
          user={currentUser}
          posts={userPosts}
          onPostClick={setSelectedPost}
          onDeletePost={handleDeletePost}
          onEditProfile={() => setIsEditProfileOpen(true)}
        />
      )}

      {/* Floating UI Kit Toggle Button (Dev Only) */}
      <button 
        onClick={() => setShowDesignSystem(true)}
        className="fixed bottom-4 left-4 z-50 bg-black text-white p-3 rounded-full shadow-xl hover:bg-gray-800 transition-all hover:scale-110 flex items-center gap-2 group"
        title="Open UI Kit / Design System"
      >
        <Palette className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
            UI Kit
        </span>
      </button>

      {/* Modals */}
      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          relatedPosts={currentContextPosts} // Pass the context playlist
          currentUser={currentUser}
          onClose={() => setSelectedPost(null)} 
          onComment={(postId, content) => checkAuth(() => handleAddComment(postId, content))}
          onPostChange={setSelectedPost} // Handle sidebar clicks
          onEdit={(post) => {
              setSelectedPost(null); // Close detail modal
              setEditingPost(post);
              setIsUploadOpen(true);
          }}
        />
      )}

      {isUploadOpen && (
        <UploadModal 
          onClose={() => {
              setIsUploadOpen(false);
              setEditingPost(null);
          }} 
          onSubmit={handleSavePost} 
          initialPost={editingPost}
        />
      )}

      {isAuthOpen && (
        <AuthModal 
          onClose={() => setIsAuthOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {isEditProfileOpen && (
        <EditProfileModal
          user={currentUser}
          onClose={() => setIsEditProfileOpen(false)}
          onUpdate={handleUpdateProfile}
        />
      )}

    </div>
  );
};

export default App;