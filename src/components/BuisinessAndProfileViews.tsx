import React from 'react';
import {
  BadgeCheck,
  MapPin,
  Phone,
  Clock,
  Star,
  CheckCircle2,
  Bookmark,
  Award,
} from 'lucide-react';
import type { BusinessProfile, MidanPost, UserProfile } from '../types/midan';

interface BusinessViewProps {
  businesses: BusinessProfile[];
  selectedBusinessId: string | null;
  onSelectBusiness: (id: string) => void;
}

export const BusinessDirectoryView: React.FC<BusinessViewProps> = ({
  businesses,
  selectedBusinessId,
  onSelectBusiness,
}) => {
  const activeBiz =
    businesses.find((b) => b.id === selectedBusinessId) || businesses[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4 space-y-3">
        <div className="bg-white rounded-xl border border-slate-200/80 p-4">
          <h2 className="font-extrabold text-base text-[#101820] mb-1">
            دليل الأنشطة التجارية والحرفية
          </h2>
          <p className="text-xs text-slate-500">
            مؤسسات وورشات معتمدة تقدم منتجات وخدمات موثوقة.
          </p>
        </div>

        {businesses.map((biz) => {
          const isSelected = activeBiz?.id === biz.id;
          return (
            <button
              key={biz.id}
              onClick={() => onSelectBusiness(biz.id)}
              className={`w-full text-right bg-white rounded-xl border p-4 transition ${
                isSelected
                  ? 'border-[#167C70] ring-2 ring-[#167C70]/15'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-bold text-sm text-[#101820]">{biz.name}</span>
                {biz.verified && (
                  <BadgeCheck className="w-4 h-4 text-[#167C70] shrink-0 mt-0.5" />
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{biz.tagline}</p>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-600">
                <span>{biz.wilaya}</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#101820]">
                  <Star className="w-3.5 h-3.5 fill-[#F4A62A] text-[#F4A62A]" />
                  {biz.rating}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {activeBiz && (
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200/80 p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-[#101820]">{activeBiz.name}</h1>
                {activeBiz.verified && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#167C70]/10 text-[#167C70] px-2.5 py-0.5 rounded-full">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    نشاط موثق
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600 mt-1">{activeBiz.tagline}</p>
            </div>

            <div className="bg-[#F5F6F7] rounded-xl px-4 py-2.5 text-center">
              <div className="flex items-center justify-center gap-1 font-extrabold text-base text-[#101820]">
                <Star className="w-4 h-4 fill-[#F4A62A] text-[#F4A62A]" />
                <span>{activeBiz.rating}</span>
              </div>
              <span className="text-[11px] text-slate-500">
                {activeBiz.reviewsCount} تقييم
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{activeBiz.about}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2.5 bg-[#F5F6F7] p-3 rounded-lg">
              <MapPin className="w-4 h-4 text-[#167C70] shrink-0" />
              <div>
                <span className="text-slate-400 block">العنوان والولاية</span>
                <span className="font-bold text-[#101820]">
                  {activeBiz.address} — {activeBiz.wilaya}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-[#F5F6F7] p-3 rounded-lg">
              <Phone className="w-4 h-4 text-[#167C70] shrink-0" />
              <div>
                <span className="text-slate-400 block">رقم الهاتف</span>
                <span className="font-bold text-[#101820]" dir="ltr">
                  {activeBiz.phone}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-[#F5F6F7] p-3 rounded-lg">
              <Clock className="w-4 h-4 text-[#167C70] shrink-0" />
              <div>
                <span className="text-slate-400 block">أوقات العمل</span>
                <span className="font-bold text-[#101820]">{activeBiz.workingHours}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-[#F5F6F7] p-3 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-[#167C70] shrink-0" />
              <div>
                <span className="text-slate-400 block">الطلبات والخدمات المنجزة</span>
                <span className="font-bold text-[#101820]">
                  +{activeBiz.completedOrders} عملية ناجحة
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface ProfileViewProps {
  user: UserProfile;
  posts: MidanPost[];
}

export const UserProfileView: React.FC<ProfileViewProps> = ({ user, posts }) => {
  const userPosts = posts.filter((p) => p.authorId === user.id);
  const savedPosts = posts.filter((p) => user.savedPostIds.includes(p.id));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/80 p-5 space-y-4 h-fit">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[#101820] text-[#F4A62A] font-extrabold text-xl flex items-center justify-center">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-extrabold text-base text-[#101820]">{user.name}</h2>
            <p className="text-xs text-slate-500">{user.role}</p>
            <span className="inline-block text-[11px] font-semibold text-[#167C70] mt-0.5">
              {user.wilaya}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
          {user.bio}
        </p>

        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <div className="bg-[#F5F6F7] rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 font-extrabold text-base text-[#101820]">
              <Award className="w-4 h-4 text-[#F4A62A]" />
              <span>{user.reputation}</span>
            </div>
            <span className="text-[11px] text-slate-500">نقاط السمعة</span>
          </div>

          <div className="bg-[#F5F6F7] rounded-xl p-3 text-center">
            <div className="font-extrabold text-base text-[#101820]">{userPosts.length}</div>
            <span className="text-[11px] text-slate-500">منشوراتي</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-5">
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 space-y-3">
          <div className="flex items-center gap-2 font-extrabold text-sm text-[#101820]">
            <Bookmark className="w-4 h-4 text-[#F4A62A]" />
            <span>المنشورات المحفوظة ({savedPosts.length})</span>
          </div>

          {savedPosts.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              لم تقم بحفظ أي منشور بعد.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {savedPosts.map((sp) => (
                <div key={sp.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#101820]">{sp.title}</h4>
                    <span className="text-xs text-slate-500">
                      {sp.wilaya} • {sp.authorName}
                    </span>
                  </div>
                  {sp.price !== undefined && (
                    <span className="text-xs font-extrabold text-[#167C70] shrink-0">
                      {sp.price.toLocaleString('ar-DZ')} د.ج
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200/80 p-5 space-y-3">
          <h3 className="font-extrabold text-sm text-[#101820]">منشوراتي في المنصة</h3>
          {userPosts.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              أضف أول منشور لك عبر زر "أضف منشوراً" في الأعلى.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {userPosts.map((up) => (
                <div key={up.id} className="py-3">
                  <h4 className="text-sm font-bold text-[#101820]">{up.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{up.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};