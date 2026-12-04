import React, { useState } from 'react';
import {
  ArrowBigUp,
  MessageSquare,
  Bookmark,
  MapPin,
  BadgeCheck,
  Star,
  Clock,
  Send,
  Banknote,
} from 'lucide-react';
import type { MidanPost } from '../types/midan';

interface PostCardProps {
  post: MidanPost;
  isSaved: boolean;
  onVote: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onAddReply: (postId: string, content: string, quoteAmount?: number) => void;
  onOpenBusiness: (businessId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  isSaved,
  onVote,
  onToggleSave,
  onAddReply,
  onOpenBusiness,
}) => {
  const [showReplies, setShowReplies] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [quoteInput, setQuoteInput] = useState('');

  const kindBadge = {
    offer: { label: 'عرض', cls: 'bg-[#167C70]/10 text-[#167C70] border-[#167C70]/25' },
    request: { label: 'طلب', cls: 'bg-[#F4A62A]/15 text-[#9a6209] border-[#F4A62A]/40' },
    question: { label: 'سؤال', cls: 'bg-[#101820]/10 text-[#101820] border-[#101820]/20' },
  }[post.kind];

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const amount = quoteInput.trim() ? Number(quoteInput) : undefined;
    onAddReply(post.id, replyText.trim(), amount && amount > 0 ? amount : undefined);
    setReplyText('');
    setQuoteInput('');
    setShowReplies(true);
  };

  return (
    <article className="bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-xs hover:border-slate-300 transition">
      <div className="flex gap-3 sm:gap-4">
        {/* عمود التصويت */}
        <div className="flex flex-col items-center shrink-0">
          <button
            onClick={() => onVote(post.id)}
            className="w-10 h-10 rounded-lg bg-[#F5F6F7] hover:bg-[#F4A62A]/20 text-[#101820] hover:text-[#101820] flex flex-col items-center justify-center transition active:scale-95"
            title="تصويت إيجابي"
          >
            <ArrowBigUp className="w-5 h-5" />
          </button>
          <span className="text-xs font-extrabold text-[#101820] mt-1">{post.votes}</span>
        </div>

        {/* محتوى المنشور */}
        <div className="flex-1 min-w-0">
          {/* الشارات العليا */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${kindBadge.cls}`}
              >
                {kindBadge.label}
              </span>
              <span className="text-xs font-semibold text-slate-500 bg-[#F5F6F7] px-2.5 py-0.5 rounded-full">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-[#167C70]" />
                {post.wilaya}
              </span>
            </div>

            <span className="text-xs text-slate-400">{post.createdAt}</span>
          </div>

          {/* العنوان */}
          <h3 className="text-base sm:text-lg font-bold text-[#101820] leading-snug mb-1.5">
            {post.title}
          </h3>

          {/* الوصف */}
          <p className="text-sm text-slate-600 leading-relaxed mb-3">{post.description}</p>

          {/* تفاصيل السوق / الخدمات */}
          {(post.price !== undefined || post.rating !== undefined || post.condition) && (
            <div className="flex flex-wrap items-center gap-3 bg-[#F5F6F7] rounded-lg px-3 py-2 mb-3 text-xs">
              {post.price !== undefined && (
                <div className="flex items-center gap-1.5 font-extrabold text-[#101820]">
                  <Banknote className="w-4 h-4 text-[#167C70]" />
                  <span>
                    {post.price.toLocaleString('ar-DZ')} {post.priceUnit || 'د.ج'}
                  </span>
                </div>
              )}

              {post.condition && (
                <span className="px-2 py-0.5 rounded bg-white text-slate-700 font-semibold border border-slate-200/70">
                  الحالة: {post.condition}
                </span>
              )}

              {post.rating !== undefined && (
                <span className="inline-flex items-center gap-1 font-bold text-[#101820]">
                  <Star className="w-3.5 h-3.5 fill-[#F4A62A] text-[#F4A62A]" />
                  {post.rating} ({post.reviewsCount || 0} تقييم)
                </span>
              )}

              {post.responseTime && (
                <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#167C70]" />
                  {post.responseTime}
                </span>
              )}
            </div>
          )}

          {/* الوسوم */}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* التذييل: الكاتب + أزرار التفاعل */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs">
              {post.isBusiness && post.businessId ? (
                <button
                  onClick={() => onOpenBusiness(post.businessId!)}
                  className="inline-flex items-center gap-1 font-bold text-[#167C70] hover:underline"
                >
                  <BadgeCheck className="w-4 h-4" />
                  <span>{post.authorName}</span>
                </button>
              ) : (
                <span className="font-bold text-[#101820]">{post.authorName}</span>
              )}
              <span className="text-slate-400">•</span>
              <span className="text-slate-500">{post.authorRole}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowReplies((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#F5F6F7] hover:bg-slate-200/70 text-[#101820] transition"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#167C70]" />
                <span>
                  {post.section === 'services' && post.kind === 'request'
                    ? `عروض الأسعار (${post.replies.length})`
                    : `الردود (${post.replies.length})`}
                </span>
              </button>

              <button
                onClick={() => onToggleSave(post.id)}
                className={`p-1.5 rounded-lg border transition ${
                  isSaved
                    ? 'bg-[#F4A62A]/15 border-[#F4A62A] text-[#101820]'
                    : 'bg-white border-slate-200 text-slate-500 hover:text-[#101820]'
                }`}
                title={isSaved ? 'محفوظ' : 'حفظ المنشور'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#F4A62A]' : ''}`} />
              </button>
            </div>
          </div>

          {/* قسم الردود وعروض الأسعار */}
          {showReplies && (
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
              {post.replies.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-2">
                  لا توجد ردود بعد. كن أول من يشارك برأيه أو عرضه.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {post.replies.map((rep) => (
                    <div
                      key={rep.id}
                      className="bg-[#F5F6F7] rounded-lg p-3 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-[#101820]">{rep.authorName}</span>
                          <span className="text-slate-400">({rep.authorRole})</span>
                        </div>
                        <span className="text-slate-400">{rep.createdAt}</span>
                      </div>

                      {rep.quoteAmount !== undefined && (
                        <div className="inline-block bg-[#167C70]/10 text-[#167C70] font-extrabold px-2.5 py-0.5 rounded">
                          عرض سعر: {rep.quoteAmount.toLocaleString('ar-DZ')} د.ج
                        </div>
                      )}

                      <p className="text-slate-700 leading-relaxed">{rep.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* نموذج إضافة رد / عرض سعر */}
              <form onSubmit={handleReplySubmit} className="space-y-2 pt-1">
                {post.section === 'services' && post.kind === 'request' && (
                  <input
                    type="number"
                    value={quoteInput}
                    onChange={(e) => setQuoteInput(e.target.value)}
                    placeholder="قيمة عرض السعر بالدينار الجزائري (اختياري، مثال: 75000)"
                    className="w-full bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#167C70]"
                  />
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="اكتب ردك أو استفسارك هنا..."
                    className="flex-1 bg-[#F5F6F7] border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#167C70]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 bg-[#167C70] hover:bg-[#12665c] text-white font-bold text-xs px-3.5 py-2 rounded-lg transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>إرسال</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};