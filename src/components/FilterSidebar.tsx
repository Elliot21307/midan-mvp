import React from 'react';
import { SlidersHorizontal, MapPin, Tag, ArrowUpDown } from 'lucide-react';
import { ALGERIAN_WILAYAS, SECTION_LABELS } from '../data/seedData';
import type { PostKind, SectionType } from '../types/midan';

interface FilterSidebarProps {
  section: SectionType;
  selectedWilaya: string;
  onWilayaChange: (w: string) => void;
  selectedCategory: string;
  onCategoryChange: (c: string) => void;
  selectedKind: PostKind | 'all';
  onKindChange: (k: PostKind | 'all') => void;
  sortBy: 'latest' | 'votes' | 'replies';
  onSortChange: (s: 'latest' | 'votes' | 'replies') => void;
  onClearFilters: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  section,
  selectedWilaya,
  onWilayaChange,
  selectedCategory,
  onCategoryChange,
  selectedKind,
  onKindChange,
  sortBy,
  onSortChange,
  onClearFilters,
}) => {
  const categories = SECTION_LABELS[section].categories;

  const kinds: { id: PostKind | 'all'; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'offer', label: 'عروض' },
    { id: 'request', label: 'طلبات' },
    { id: 'question', label: 'أسئلة' },
  ];

  const hasActiveFilters =
    selectedWilaya !== 'all' || selectedCategory !== 'all' || selectedKind !== 'all';

  return (
    <aside className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 font-bold text-[#101820] text-sm">
          <SlidersHorizontal className="w-4 h-4 text-[#167C70]" />
          <span>تصفية النتائج</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-xs font-semibold text-[#F4A62A] hover:underline"
          >
            إعادة ضبط
          </button>
        )}
      </div>

      {/* نوع المنشور */}
      <div>
        <label className="block text-xs font-bold text-slate-600 mb-2">نوع المنشور</label>
        <div className="grid grid-cols-2 gap-1.5">
          {kinds.map((k) => (
            <button
              key={k.id}
              onClick={() => onKindChange(k.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                selectedKind === k.id
                  ? 'bg-[#101820] text-white border-[#101820]'
                  : 'bg-[#F5F6F7] text-slate-700 border-transparent hover:border-slate-300'
              }`}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>

      {/* الولاية (69 ولاية) */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600 mb-2">
          <MapPin className="w-3.5 h-3.5 text-[#167C70]" />
          <span>الولاية</span>
        </label>
        <select
          value={selectedWilaya}
          onChange={(e) => onWilayaChange(e.target.value)}
          className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-[#101820] outline-none focus:border-[#167C70]"
        >
          <option value="all">جميع الولايات (69 ولاية)</option>
          {ALGERIAN_WILAYAS.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </div>

      {/* الفئة */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600 mb-2">
          <Tag className="w-3.5 h-3.5 text-[#167C70]" />
          <span>التخصص / الفئة</span>
        </label>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange('all')}
            className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              selectedCategory === 'all'
                ? 'bg-[#167C70]/10 text-[#167C70] font-bold'
                : 'text-slate-600 hover:bg-[#F5F6F7]'
            }`}
          >
            كل الفئات
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#167C70]/10 text-[#167C70] font-bold'
                  : 'text-slate-600 hover:bg-[#F5F6F7]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* الترتيب */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600 mb-2">
          <ArrowUpDown className="w-3.5 h-3.5 text-[#167C70]" />
          <span>ترتيب حسب</span>
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as 'latest' | 'votes' | 'replies')}
          className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-[#101820] outline-none focus:border-[#167C70]"
        >
          <option value="latest">الأحدث أولاً</option>
          <option value="votes">الأكثر تفاعلاً وتصويتاً</option>
          <option value="replies">الأكثر ردوداً</option>
        </select>
      </div>
    </aside>
  );
};