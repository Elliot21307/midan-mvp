import React from 'react';
import {
  Search,
  Plus,
  Store,
  Wrench,
  Users,
  Building2,
  UserCircle2,
  RotateCcw,
} from 'lucide-react';
import type { SectionType } from '../types/midan';

interface NavbarProps {
  activeSection: SectionType | 'business' | 'profile';
  onSelectSection: (sec: SectionType | 'business' | 'profile') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenComposer: () => void;
  onResetDemo: () => void;
  userName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  onOpenComposer,
  onResetDemo,
  userName,
}) => {
  const navItems: { id: SectionType; label: string; icon: React.ReactNode }[] = [
    { id: 'market', label: 'السوق', icon: <Store className="w-4 h-4" /> },
    { id: 'services', label: 'الخدمات', icon: <Wrench className="w-4 h-4" /> },
    { id: 'community', label: 'المجتمع', icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#101820] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* الصف العلوي: الهوية + البحث + أزرار الإجراءات */}
        <div className="h-16 flex items-center justify-between gap-3">
          {/* الشعار */}
          <button
            onClick={() => onSelectSection('market')}
            className="flex items-center gap-2.5 text-right group shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-[#F4A62A] text-[#101820] font-extrabold flex items-center justify-center text-lg shadow-sm group-hover:scale-105 transition">
              م
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-base tracking-wide">ميدان</span>
                <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-[#F4A62A]">
                  MIDAN
                </span>
              </div>
              <span className="text-[11px] text-slate-300 hidden sm:block mt-0.5">
                كل شيء يبدأ من هنا
              </span>
            </div>
          </button>

          {/* شريط البحث */}
          <div className="flex-1 max-w-md hidden md:block relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث عن منتج، حرفي، أو استشارة..."
              className="w-full bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-[#101820] placeholder:text-slate-400 text-sm rounded-lg pr-10 pl-4 py-2 outline-none transition"
            />
          </div>

          {/* أزرار الحساب وإضافة منشور */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onSelectSection('business')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeSection === 'business'
                  ? 'bg-[#167C70] text-white'
                  : 'bg-white/10 hover:bg-white/15 text-slate-200'
              }`}
              title="النشاط التجاري"
            >
              <Building2 className="w-4 h-4" />
              <span>النشاط التجاري</span>
            </button>

            <button
              onClick={() => onSelectSection('profile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeSection === 'profile'
                  ? 'bg-[#167C70] text-white'
                  : 'bg-white/10 hover:bg-white/15 text-slate-200'
              }`}
              title="الملف الشخصي"
            >
              <UserCircle2 className="w-4 h-4" />
              <span className="hidden lg:inline">{userName.split(' ')[0]}</span>
            </button>

            <button
              onClick={onResetDemo}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 transition"
              title="استعادة البيانات التجريبية"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenComposer}
              className="flex items-center gap-1.5 bg-[#F4A62A] hover:bg-[#e3961c] text-[#101820] font-bold text-xs sm:text-sm px-3.5 py-2 rounded-lg shadow-sm transition active:scale-[0.99]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>أضف منشوراً</span>
            </button>
          </div>
        </div>

        {/* شريط الأقسام الثلاثة المعتمدة فقط */}
        <nav className="flex items-center gap-1 border-t border-white/10 pt-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold border-b-2 transition ${
                  isActive
                    ? 'border-[#F4A62A] text-[#F4A62A]'
                    : 'border-transparent text-slate-300 hover:text-white hover:border-white/20'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* بحث الموبايل */}
        <div className="py-2.5 md:hidden">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث في ميدان..."
              className="w-full bg-white/10 text-white placeholder:text-slate-400 text-sm rounded-lg pr-9 pl-3 py-1.5 outline-none"
            />
          </div>
        </div>
      </div>
    </header>
  );
};