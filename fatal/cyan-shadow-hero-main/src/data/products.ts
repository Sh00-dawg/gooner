
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  game: string;
  badges: string[];
  features: string[];
  images: string[];
  description: string;
  compatibility: string[];
  reviews: Array<{
    user: string;
    rating: number;
    comment: string;
  }>;
  durations: Array<{
    value: string;
    label: string;
    multiplier: number;
  }>;
  cardImage: string;
  isFeatured: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Valorant Full",
    price: 6.49,
    originalPrice: 9.99,
    game: "valorant",
    badges: ["UNDETECTED", "SALE"],
    features: ["Aimbot", "ESP/Wallhack", "Exploits", "Triggerbot"],
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7"
    ],
    description: "Advanced Valorant cheat with premium features including aimbot, ESP, and exploits.",
    compatibility: ["Windows 10", "Windows 11"],
    reviews: [
      { user: "Player123", rating: 5, comment: "Amazing cheat, works perfectly!" },
      { user: "GamerPro", rating: 4, comment: "Good features, easy to use." }
    ],
    durations: [
      { value: "1-day", label: "1 Day", multiplier: 0.1 },
      { value: "1-week", label: "1 Week", multiplier: 0.5 },
      { value: "1-month", label: "1 Month", multiplier: 1 },
      { value: "3-months", label: "3 Months", multiplier: 2.5 },
      { value: "lifetime", label: "Lifetime", multiplier: 10 }
    ],
    cardImage: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    isFeatured: true
  },
  {
    id: 2,
    name: "Rust Private",
    price: 6.99,
    originalPrice: 12.99,
    game: "rust",
    badges: ["UNDETECTED", "SALE"],
    features: ["Advanced Aimbot", "Premium ESP", "Radar", "No Recoil"],
    images: [
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
      "https://images.unsplash.com/photo-1518770660439-4636190af475"
    ],
    description: "Premium Rust cheat with advanced aimbot, ESP, and radar features.",
    compatibility: ["Windows 10", "Windows 11"],
    reviews: [
      { user: "RustPlayer", rating: 5, comment: "Best Rust cheat I've ever used!" },
      { user: "ProGamer", rating: 4, comment: "Great features, but setup was a bit tricky." }
    ],
    durations: [
      { value: "1-day", label: "1 Day", multiplier: 0.1 },
      { value: "1-week", label: "1 Week", multiplier: 0.5 },
      { value: "1-month", label: "1 Month", multiplier: 1 },
      { value: "3-months", label: "3 Months", multiplier: 2.5 },
      { value: "lifetime", label: "Lifetime", multiplier: 10 }
    ],
    cardImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    isFeatured: true
  },
  {
    id: 3,
    name: "R6 SiegeX Private",
    price: 7.99,
    originalPrice: 12.99,
    game: "r6",
    badges: ["UNDETECTED", "SALE"],
    features: ["Advanced Aimbot", "Premium ESP", "Exclusive Features", "No Recoil"],
    images: [
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    ],
    description: "Exclusive Rainbow Six Siege cheat with advanced aimbot, ESP, and exclusive features.",
    compatibility: ["Windows 10", "Windows 11"],
    reviews: [
      { user: "SiegeMaster", rating: 5, comment: "Unbeatable cheat for R6!" },
      { user: "R6Pro", rating: 4, comment: "Excellent features, but could use more customization." }
    ],
    durations: [
      { value: "1-day", label: "1 Day", multiplier: 0.1 },
      { value: "1-week", label: "1 Week", multiplier: 0.5 },
      { value: "1-month", label: "1 Month", multiplier: 1 },
      { value: "3-months", label: "3 Months", multiplier: 2.5 },
      { value: "lifetime", label: "Lifetime", multiplier: 10 }
    ],
    cardImage: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
    isFeatured: true
  },
  {
    id: 4,
    name: "CS2 Premium",
    price: 29.99,
    originalPrice: 39.99,
    game: "cs2",
    badges: ["UNDETECTED", "PREMIUM"],
    features: ["Aimbot", "Wallhack", "ESP", "Triggerbot"],
    images: [
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    ],
    description: "Professional CS2 cheat with advanced features for competitive play.",
    compatibility: ["Windows 10", "Windows 11"],
    reviews: [
      { user: "CS2Pro", rating: 5, comment: "Perfect for competitive matches!" },
      { user: "GlobalElite", rating: 4, comment: "Great cheat, very reliable." }
    ],
    durations: [
      { value: "1-day", label: "1 Day", multiplier: 0.1 },
      { value: "1-week", label: "1 Week", multiplier: 0.5 },
      { value: "1-month", label: "1 Month", multiplier: 1 },
      { value: "3-months", label: "3 Months", multiplier: 2.5 },
      { value: "lifetime", label: "Lifetime", multiplier: 10 }
    ],
    cardImage: "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
    isFeatured: false
  },
  {
    id: 5,
    name: "Fortnite Elite",
    price: 19.99,
    originalPrice: 29.99,
    game: "fortnite",
    badges: ["UNDETECTED", "POPULAR"],
    features: ["Aimbot", "ESP", "Speed Hack", "Building Assist"],
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    ],
    description: "Elite Fortnite cheat with aimbot, ESP, and building assistance.",
    compatibility: ["Windows 10", "Windows 11"],
    reviews: [
      { user: "FortniteKing", rating: 5, comment: "Best Fortnite cheat ever!" },
      { user: "VictoryRoyale", rating: 4, comment: "Great features, easy wins." }
    ],
    durations: [
      { value: "1-day", label: "1 Day", multiplier: 0.1 },
      { value: "1-week", label: "1 Week", multiplier: 0.5 },
      { value: "1-month", label: "1 Month", multiplier: 1 },
      { value: "3-months", label: "3 Months", multiplier: 2.5 },
      { value: "lifetime", label: "Lifetime", multiplier: 10 }
    ],
    cardImage: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    isFeatured: false
  },
  {
    id: 6,
    name: "HWID Spoofer Pro",
    price: 15.99,
    originalPrice: 24.99,
    game: "hwid",
    badges: ["UNDETECTED", "ESSENTIAL"],
    features: ["Hardware Spoofing", "Anti-Detection", "Multi-Game Support", "Easy Setup"],
    images: [
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    ],
    description: "Professional HWID spoofer with multi-game support and anti-detection features.",
    compatibility: ["Windows 10", "Windows 11"],
    reviews: [
      { user: "SpoofMaster", rating: 5, comment: "Works perfectly, never detected!" },
      { user: "AntiDetect", rating: 4, comment: "Great tool for staying safe." }
    ],
    durations: [
      { value: "1-day", label: "1 Day", multiplier: 0.1 },
      { value: "1-week", label: "1 Week", multiplier: 0.5 },
      { value: "1-month", label: "1 Month", multiplier: 1 },
      { value: "3-months", label: "3 Months", multiplier: 2.5 },
      { value: "lifetime", label: "Lifetime", multiplier: 10 }
    ],
    cardImage: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
    isFeatured: false
  }
];
