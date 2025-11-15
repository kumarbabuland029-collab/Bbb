
export interface Author {
  name: string;
  avatarUrl: string;
  bio: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // Markdown content
  imageUrl: string;
  author: Author;
  category: Category;
  publishedDate: string;
  tags: string[];
  continent: 'Asia' | 'Europe' | 'North America' | 'South America' | 'Africa' | 'Oceania' | 'Antarctica';
  travelType: 'Adventure' | 'City Break' | 'Beach' | 'Cultural';
}
