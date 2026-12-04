export type SectionType = 'market' | 'services' | 'community';
export type PostKind = 'offer' | 'request' | 'question';

export interface Reply {
  id: string;
  authorName: string;
  authorRole: string;
  authorId: string;
  isBusiness?: boolean;
  content: string;
  createdAt: string;
  quoteAmount?: number;
}

export interface MidanPost {
  id: string;
  section: SectionType;
  kind: PostKind;
  title: string;
  description: string;
  category: string;
  wilaya: string;
  price?: number;
  priceUnit?: string;
  condition?: 'جديد' | 'مستعمل - ممتاز' | 'حسب الطلب';
  rating?: number;
  reviewsCount?: number;
  responseTime?: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  isBusiness: boolean;
  businessId?: string;
  createdAt: string;
  votes: number;
  replies: Reply[];
  tags: string[];
}

export interface BusinessProfile {
  id: string;
  name: string;
  tagline: string;
  category: string;
  wilaya: string;
  address: string;
  phone: string;
  verified: boolean;
  rating: number;
  reviewsCount: number;
  completedOrders: number;
  workingHours: string;
  about: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  wilaya: string;
  bio: string;
  joinedAt: string;
  reputation: number;
  savedPostIds: string[];
}