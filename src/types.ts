export type DietType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  priceNote?: string;
  description: string;
  category: string;
  subCategory?: string;
  diet: DietType;
  isChefSpecial?: boolean;
  image?: string;
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'dishes' | 'drinks' | 'facade';
  image: string;
  videoUrl?: string;
  caption?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  text: string;
  avatar?: string;
  favoriteDish?: string;
}

export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seating?: string;
  specialRequests?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  recommendedDishes?: MenuItem[];
}
