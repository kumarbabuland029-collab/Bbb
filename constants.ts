
import { Author, Category, Post } from './types';

export const AUTHOR_JANE: Author = {
  name: "Jane Doe",
  avatarUrl: "https://picsum.photos/id/1027/100/100",
  bio: "A passionate traveler exploring the world one city at a time. Join me on my adventures as I share stories, tips, and inspiration for your next journey."
};

export const CATEGORIES: Category[] = [
  { id: "destinations", name: "Destinations" },
  { id: "travel-tips", name: "Travel Tips" },
  { id: "photography", name: "Photography" },
  { id: "budgeting", name: "Budgeting" },
  { id: "packing", name: "Packing" },
  { id: "safety", name: "Safety" },
];

export const MOCK_POSTS: Post[] = [
  {
    id: "1",
    title: "A Week in the Heart of Japan: Tokyo & Kyoto",
    slug: "a-week-in-tokyo-kyoto",
    excerpt: "Discover the vibrant contrast between Tokyo's bustling cityscape and Kyoto's serene temples in this week-long itinerary.",
    content: "## Journey Through Japan\n\nJapan is a country of ancient traditions and futuristic technology. This guide will walk you through an unforgettable week exploring two of its most iconic cities.\n\n### Tokyo: The Electric Capital\n\n*   **Shibuya Crossing:** Experience the world's busiest intersection.\n*   **Akihabara:** Dive into the heart of anime and gaming culture.\n*   **Senso-ji Temple:** Visit Tokyo's oldest temple in Asakusa.\n\n![Tokyo Street](https://picsum.photos/id/1060/800/600)\n\n### Kyoto: The Soul of Old Japan\n\n*   **Fushimi Inari Shrine:** Walk through thousands of iconic red torii gates.\n*   **Arashiyama Bamboo Grove:** Find peace in this magical bamboo forest.\n*   **Gion District:** Spot a geisha in the traditional entertainment district.",
    imageUrl: "https://picsum.photos/id/1018/1200/800",
    author: AUTHOR_JANE,
    category: CATEGORIES[0],
    publishedDate: "2024-07-15",
    tags: ["Japan", "Tokyo", "Kyoto", "Culture"],
    continent: 'Asia',
    travelType: 'Cultural'
  },
  {
    id: "2",
    title: "Hiking the Inca Trail to Machu Picchu",
    slug: "hiking-the-inca-trail",
    excerpt: "A breathtaking 4-day trek through the Andes, culminating in the stunning sunrise over the lost city of Machu Picchu.",
    content: "## The Ultimate Adventure\n\nThe Inca Trail is one of the world's most famous hikes. It's a journey of physical challenge, historical discovery, and stunning natural beauty.\n\n### What to Expect\n\nThe trail covers 26 miles (42 km) and reaches altitudes of over 13,800 feet (4,200 m). Proper acclimatization is key.\n\n*   Day 1: Easy start, getting used to the altitude.\n*   Day 2: The toughest day, crossing Dead Woman's Pass.\n*   Day 3: A beautiful day of hiking through cloud forests.\n*   Day 4: Early rise to reach the Sun Gate for sunrise at Machu Picchu.\n\n![Inca Trail](https://picsum.photos/id/103/800/600)\n\nIt's a life-changing experience that I recommend to any adventure seeker.",
    imageUrl: "https://picsum.photos/id/10/1200/800",
    author: AUTHOR_JANE,
    category: CATEGORIES[0],
    publishedDate: "2024-06-22",
    tags: ["Peru", "Hiking", "Adventure", "Machu Picchu"],
    continent: 'South America',
    travelType: 'Adventure'
  },
  {
    id: "3",
    title: "10 Essential Packing Tips for Savvy Travelers",
    slug: "essential-packing-tips",
    excerpt: "Pack smarter, not harder. My top 10 tips to save space, time, and stress on your next trip.",
    content: "## Pack Like a Pro\n\n1.  **Use Packing Cubes:** They are a game-changer for organization.\n2.  **Roll, Don't Fold:** It minimizes wrinkles and saves space.\n3.  **Solid Toiletries:** Shampoo bars, solid perfumes, etc., to avoid liquid restrictions.\n4.  **Download Offline Maps:** Save data and navigate without an internet connection.\n5.  **Bring a Portable Charger:** A must-have for long days of exploring.\n6.  **Pack a Reusable Water Bottle:** Stay hydrated and be eco-friendly.\n7.  **Limit Your Shoes:** They are the bulkiest items. Stick to 3 versatile pairs.\n8.  **Carry a Scarf or Sarong:** Incredibly versatile as a blanket, towel, or cover-up.\n9.  **Pack a Basic First-Aid Kit:** Band-aids, pain relievers, and any personal medications.\n10. **Leave Some Room:** You'll want space for souvenirs!",
    imageUrl: "https://picsum.photos/id/102/1200/800",
    author: AUTHOR_JANE,
    category: CATEGORIES[4],
    publishedDate: "2024-05-30",
    tags: ["Tips", "Packing", "Budget"],
    continent: 'Europe', // Placeholder
    travelType: 'City Break' // Placeholder
  },
  {
    id: "4",
    title: "Exploring the Charm of Rome on a Budget",
    slug: "rome-on-a-budget",
    excerpt: "Indulge in la dolce vita without breaking the bank. Here's how to experience the best of Rome affordably.",
    content: "## The Eternal City, for Less\n\nRome can be an expensive city, but with a few tricks, you can enjoy it on a budget.\n\n*   **Free Attractions:** Visit the Pantheon, Trevi Fountain, and Spanish Steps for free.\n*   **Trastevere:** Wander through the charming streets of this neighborhood for an authentic, less touristy experience.\n*   **Aperitivo:** Enjoy a pre-dinner drink that comes with a buffet of free snacks.\n\n![Rome](https://picsum.photos/id/1047/800/600)\n\nEnjoy the history, the food, and the incredible atmosphere of Rome!",
    imageUrl: "https://picsum.photos/id/1040/1200/800",
    author: AUTHOR_JANE,
    category: CATEGORIES[3],
    publishedDate: "2024-07-01",
    tags: ["Italy", "Rome", "Budget", "Europe"],
    continent: 'Europe',
    travelType: 'City Break'
  },
];

export const NAV_LINKS = [
  { name: "Home", href: "#/" },
  { name: "Destinations", href: "#/destinations" },
  { name: "Travel Tips", href: "#/tips" },
  { name: "About", href: "#/about" },
  { name: "Contact", href: "#/contact" },
];
