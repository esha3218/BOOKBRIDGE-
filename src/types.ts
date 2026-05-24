export type UserRole = 'student' | 'working' | 'professor' | 'business' | 'other';
export type BookType = 'sale' | 'rent' | 'donation';
export type BookCondition = 'new' | 'like-new' | 'good' | 'fair' | 'poor';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role?: UserRole;
  age?: number;
  phone?: string;
  language?: string;
  theme?: 'light' | 'dark';
  createdAt: string;
}

export interface BookListing {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  category: string;
  condition: BookCondition;
  type: BookType;
  sellerId: string;
  sellerName: string;
  images: string[];
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  isAvailable: boolean;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  participants: string[];
  lastMessage?: string;
  lastMessageAt?: string;
  bookId?: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'file';
  createdAt: string;
}
