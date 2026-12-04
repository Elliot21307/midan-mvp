import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ALGERIAN_WILAYAS, SECTION_LABELS } from '../data/seedData';
import type { MidanPost, PostKind, SectionType, UserProfile } from '../types/midan';

interface PostComposerModalProps {
  isOpen: boolean;
  defaultSection: SectionType;
  currentUser: UserProfile;
  onClose: () => void;
  onCreatePost: (post: Omit<MidanPost, 'id' | 'createdAt' | 'votes' | 'replies'>) => void;
}

export const PostComposerModal: React.FC<PostComposerModalProps> = ({
  isOpen,
  defaultSection,
  currentUser,
  onClose,
  onCreatePost,
}) => {
  const [section, setSection] = useState<SectionType>(defaultSection);
  const [kind, setKind] = useState<PostKind>('offer');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>(SECTION_LABELS[defaultSection].categories[0]);
  const [wilaya, setWilaya] = useState<string>(currentUser.wilaya || ALGERIAN_WILAYAS[22]);
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<'جديد' | 'مستعمل - ممتاز' | 'حسب الطلب'>('جديد');
  const [tagsText, setTagsText] = useState('');

  useEffect(() => {
    setSection(defaultSection);
    setCategory(SECTION_LABELS[defaultSection].categories[0]);
    if (defaultSection === 'community') {
      setKind('question');
    } else {
      setKind('offer');
    }
  }, [defaultSection, isOpen]);

  if (!isOpen) return null;

  const handleSectionChange = (nextSec: SectionType) => {
    setSection(nextSec);
    setCategory(SECTION_LABELS[nextSec].categories[0]);
    if (nextSec === 'community') setKind('question');
    else if (kind === 'question') setKind('offer');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onCreatePost({
      section,
      kind,
      title: title.trim(),
      description: description.trim(),
      category,
      wilaya,
      price: price.trim() ? Number(price) : undefined,
      priceUnit: price.trim() ? 'د.ج' : undefined,
      condition: section === 'market' ? condition : undefined,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      isBusiness: false,
      tags: tags.length > 0 ? tags : [category, wilaya.split(' - ')[1] || wilaya],
    });

    setTitle('');
    setDescription('');
    setPrice('');
    setTagsText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#101820]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-xl border border-slate-200 shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 bg-[#101820] text-white">
          <h2 className="font-bold text-base">إضافة منشور جديد في ميدان</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto text-sm">
          {/* اختيار القسم الرئيسي (3 أقسام فقط) */}
          <div className="grid grid-cols-3 gap-2">
            {(['market', 'services', 'community'] as SectionType[]).map((sec) => (
              <button
                type="button"
                key={sec}
                onClick={() => handleSectionChange(sec)}
                className={`py-2 rounded-lg font-bold text-xs border transition ${
                  section === sec
                    ? 'bg-[#167C70] text-white border-[#167C70]'
                    : 'bg-[#F5F6F7] text-slate-700 border-slate-200'
                }`}
              >
                {SECTION_LABELS[sec].title}
              </button>
            ))}
          </div>

          {/* نوع المنشور + الفئة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">نوع المنشور</label>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value as PostKind)}
                className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none"
              >
                <option value="offer">عرض</option>
                <option value="request">طلب</option>
                <option value="question">سؤال / استشارة</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">الفئة</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none"
              >
                {SECTION_LABELS[section].categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* الولاية والسعر */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">الولاية</label>
              <select
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none"
              >
                {ALGERIAN_WILAYAS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            {section !== 'community' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  السعر أو الميزانية (د.ج)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="مثال: 45000"
                  className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#167C70]"
                />
              </div>
            )}
          </div>

          {section === 'market' && (
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">حالة المنتج</label>
              <select
                value={condition}
                onChange={(e) =>
                  setCondition(e.target.value as 'جديد' | 'مستعمل - ممتاز' | 'حسب الطلب')
                }
                className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold outline-none"
              >
                <option value="جديد">جديد</option>
                <option value="مستعمل - ممتاز">مستعمل - ممتاز</option>
                <option value="حسب الطلب">حسب الطلب</option>
              </select>
            </div>
          )}

          {/* العنوان */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">عنوان المنشور *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="اكتب عنواناً واضحاً ومباشراً..."
              className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#167C70]"
            />
          </div>

          {/* الوصف */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">التفاصيل والوصف *</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اذكر المواصفات، الشروط، أو تفاصيل الاستفسار بدقة..."
              className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#167C70]"
            />
          </div>

          {/* الوسوم */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              وسوم إضافية (مفصولة بفاصلة)
            </label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="مثال: توصيل، ضمان، جملة"
              className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#167C70]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 bg-[#F5F6F7] hover:bg-slate-200 transition"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-extrabold bg-[#F4A62A] hover:bg-[#e3961c] text-[#101820] transition"
            >
              نشر الآن
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};