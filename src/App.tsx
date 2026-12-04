import { useState, useMemo } from 'react';
import type {
  BusinessProfile,
  MidanPost,
  PostKind,
  SectionType,
  UserProfile,
} from './types/midan';
import { SECTION_LABELS } from './data/seedData';
import { midanRepository } from './services/midanrepository';
import { Navbar } from './components/Navbar';
import { FilterSidebar } from './components/FilterSidebar';
import { PostCard } from './components/PostCard';
import { PostComposerModal } from './components/PostComposerModal';
import {
  BusinessDirectoryView,
  UserProfileView,
} from './components/BusinessAndProfileViews.tsx';
import { Sparkles, Inbox } from 'lucide-react';

export function App() {
  const [posts, setPosts] = useState<MidanPost[]>(() => midanRepository.getPosts());
  const [user, setUser] = useState<UserProfile>(() => midanRepository.getUser());
  const [businesses] = useState<BusinessProfile[]>(() =>
    midanRepository.getBusinesses()
  );

  // الأقسام الثلاثة المعتمدة فقط + عرض النشاط التجاري والملف الشخصي
  const [activeTab, setActiveTab] = useState<SectionType | 'business' | 'profile'>(
    'market'
  );
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(
    businesses[0]?.id || null
  );

  // البحث والفلترة والترتيب
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWilaya, setSelectedWilaya] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedKind, setSelectedKind] = useState<PostKind | 'all'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'votes' | 'replies'>('latest');

  // نافذة إضافة منشور
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  const currentFeedSection: SectionType =
    activeTab === 'market' || activeTab === 'services' || activeTab === 'community'
      ? activeTab
      : 'market';

  const handleSelectTab = (tab: SectionType | 'business' | 'profile') => {
    setActiveTab(tab);
    setSelectedCategory('all');
    setSelectedKind('all');
  };

  const handleOpenBusiness = (businessId: string) => {
    setSelectedBusinessId(businessId);
    setActiveTab('business');
  };

  const handleVote = (postId: string) => {
    const updated = midanRepository.toggleVote(postId);
    setPosts(updated);
  };

  const handleToggleSave = (postId: string) => {
    const updatedUser = midanRepository.toggleSavePost(postId);
    setUser(updatedUser);
  };

  const handleAddReply = (postId: string, content: string, quoteAmount?: number) => {
    const updated = midanRepository.addReply(postId, {
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role,
      content,
      quoteAmount,
    });
    setPosts(updated);
  };

  const handleCreatePost = (
    newPost: Omit<MidanPost, 'id' | 'createdAt' | 'votes' | 'replies'>
  ) => {
    midanRepository.addPost(newPost);
    setPosts(midanRepository.getPosts());
    setActiveTab(newPost.section);
  };

  const handleResetDemo = () => {
    midanRepository.resetDemoData();
    setPosts(midanRepository.getPosts());
    setUser(midanRepository.getUser());
    setSearchQuery('');
    setSelectedWilaya('all');
    setSelectedCategory('all');
    setSelectedKind('all');
    setActiveTab('market');
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = posts.filter((post) => {
      if (post.section !== currentFeedSection) return false;
      if (selectedWilaya !== 'all' && post.wilaya !== selectedWilaya) return false;
      if (selectedCategory !== 'all' && post.category !== selectedCategory) return false;
      if (selectedKind !== 'all' && post.kind !== selectedKind) return false;

      if (q) {
        const haystack = [
          post.title,
          post.description,
          post.authorName,
          post.wilaya,
          post.category,
          ...post.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'votes') {
      return [...list].sort((a, b) => b.votes - a.votes);
    }
    if (sortBy === 'replies') {
      return [...list].sort((a, b) => b.replies.length - a.replies.length);
    }
    return list;
  }, [
    posts,
    currentFeedSection,
    searchQuery,
    selectedWilaya,
    selectedCategory,
    selectedKind,
    sortBy,
  ]);

  const sectionMeta = SECTION_LABELS[currentFeedSection];

  return (
    <div className="min-h-screen bg-[#F5F6F7] text-[#101820] flex flex-col">
      <Navbar
        activeSection={activeTab}
        onSelectSection={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenComposer={() => setIsComposerOpen(true)}
        onResetDemo={handleResetDemo}
        userName={user.name}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'business' ? (
          <BusinessDirectoryView
            businesses={businesses}
            selectedBusinessId={selectedBusinessId}
            onSelectBusiness={setSelectedBusinessId}
          />
        ) : activeTab === 'profile' ? (
          <UserProfileView user={user} posts={posts} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* عمود الفلترة */}
            <div className="lg:col-span-3">
              <FilterSidebar
                section={currentFeedSection}
                selectedWilaya={selectedWilaya}
                onWilayaChange={setSelectedWilaya}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedKind={selectedKind}
                onKindChange={setSelectedKind}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onClearFilters={() => {
                  setSelectedWilaya('all');
                  setSelectedCategory('all');
                  setSelectedKind('all');
                  setSearchQuery('');
                }}
              />
            </div>

            {/* عمود المنشورات الرئيسي */}
            <div className="lg:col-span-9 space-y-4">
              {/* ترويسة القسم النشط */}
              <div className="bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl font-extrabold text-[#101820]">
                      {sectionMeta.title}
                    </h1>
                    <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#167C70]/10 text-[#167C70] px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" />
                      {filteredPosts.length} نتيجة
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {sectionMeta.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => setIsComposerOpen(true)}
                  className="bg-[#101820] hover:bg-[#1e2b38] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                >
                  + نشر في {sectionMeta.title}
                </button>
              </div>

              {/* قائمة المنشورات */}
              {filteredPosts.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200/80 p-10 text-center space-y-3">
                  <Inbox className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="font-bold text-base text-[#101820]">
                    لا توجد منشورات مطابقة للتصفية الحالية
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    جرّب تغيير الولاية أو الفئة المختارة، أو أضف منشوراً جديداً في هذا القسم.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedWilaya('all');
                      setSelectedCategory('all');
                      setSelectedKind('all');
                      setSearchQuery('');
                    }}
                    className="inline-block mt-2 px-4 py-2 rounded-lg text-xs font-bold bg-[#F4A62A] text-[#101820]"
                  >
                    إظهار جميع منشورات {sectionMeta.title}
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      isSaved={user.savedPostIds.includes(post.id)}
                      onVote={handleVote}
                      onToggleSave={handleToggleSave}
                      onAddReply={handleAddReply}
                      onOpenBusiness={handleOpenBusiness}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* تذييل بسيط */}
      <footer className="bg-white border-t border-slate-200/80 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="font-bold text-[#101820]">
            ميدان | MIDAN — كل شيء يبدأ من هنا
          </div>
          <div>السوق • الخدمات • المجتمع — منصة اقتصادية جزائرية</div>
        </div>
      </footer>

      <PostComposerModal
        isOpen={isComposerOpen}
        defaultSection={currentFeedSection}
        currentUser={user}
        onClose={() => setIsComposerOpen(false)}
        onCreatePost={handleCreatePost}
      />
    </div>
  );
}

export default App;