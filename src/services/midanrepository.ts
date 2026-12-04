import type { BusinessProfile, MidanPost, Reply, UserProfile } from '../types/midan';
import { CURRENT_USER, INITIAL_BUSINESSES, INITIAL_POSTS } from '../data/seedData';

const STORAGE_KEYS = {
  POSTS: 'midan_mvp_posts_v1',
  USER: 'midan_mvp_user_v1',
  BUSINESSES: 'midan_mvp_businesses_v1',
};

/**
 * واجهة مستودع البيانات (Repository Interface)
 * مصممة بحيث يمكن استبدال التنفيذ المحلي بـ Supabase Client لاحقاً دون تغيير واجهة المستخدم.
 */
export interface IMidanRepository {
  getPosts(): MidanPost[];
  addPost(post: Omit<MidanPost, 'id' | 'createdAt' | 'votes' | 'replies'>): MidanPost;
  addReply(postId: string, reply: Omit<Reply, 'id' | 'createdAt'>): MidanPost[];
  toggleVote(postId: string): MidanPost[];
  getUser(): UserProfile;
  toggleSavePost(postId: string): UserProfile;
  getBusinesses(): BusinessProfile[];
  resetDemoData(): void;
}

class LocalMidanRepository implements IMidanRepository {
  getPosts(): MidanPost[] {
    const raw = localStorage.getItem(STORAGE_KEYS.POSTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(INITIAL_POSTS));
      return INITIAL_POSTS;
    }
    try {
      return JSON.parse(raw) as MidanPost[];
    } catch {
      return INITIAL_POSTS;
    }
  }

  addPost(newPostData: Omit<MidanPost, 'id' | 'createdAt' | 'votes' | 'replies'>): MidanPost {
    const posts = this.getPosts();
    const created: MidanPost = {
      ...newPostData,
      id: `post-${Date.now()}`,
      createdAt: 'الآن',
      votes: 1,
      replies: [],
    };
    const updated = [created, ...posts];
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
    return created;
  }

  addReply(postId: string, replyData: Omit<Reply, 'id' | 'createdAt'>): MidanPost[] {
    const posts = this.getPosts();
    const updated = posts.map((post) => {
      if (post.id !== postId) return post;
      const newReply: Reply = {
        ...replyData,
        id: `rep-${Date.now()}`,
        createdAt: 'الآن',
      };
      return { ...post, replies: [...post.replies, newReply] };
    });
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
    return updated;
  }

  toggleVote(postId: string): MidanPost[] {
    const posts = this.getPosts();
    const updated = posts.map((post) =>
      post.id === postId ? { ...post, votes: post.votes + 1 } : post
    );
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
    return updated;
  }

  getUser(): UserProfile {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(CURRENT_USER));
      return CURRENT_USER;
    }
    try {
      return JSON.parse(raw) as UserProfile;
    } catch {
      return CURRENT_USER;
    }
  }

  toggleSavePost(postId: string): UserProfile {
    const user = this.getUser();
    const exists = user.savedPostIds.includes(postId);
    const savedPostIds = exists
      ? user.savedPostIds.filter((id) => id !== postId)
      : [...user.savedPostIds, postId];
    const updated = { ...user, savedPostIds };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    return updated;
  }

  getBusinesses(): BusinessProfile[] {
    const raw = localStorage.getItem(STORAGE_KEYS.BUSINESSES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify(INITIAL_BUSINESSES));
      return INITIAL_BUSINESSES;
    }
    try {
      return JSON.parse(raw) as BusinessProfile[];
    } catch {
      return INITIAL_BUSINESSES;
    }
  }

  resetDemoData(): void {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(INITIAL_POSTS));
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(CURRENT_USER));
    localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify(INITIAL_BUSINESSES));
  }
}

export const midanRepository: IMidanRepository = new LocalMidanRepository();