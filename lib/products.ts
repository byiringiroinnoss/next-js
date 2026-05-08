// Sample e-commerce product data for ABC Company - Kimihurura, Kigali
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  stock: number;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    title: "Rwandan Coffee Premium Blend",
    description: "Finest Arabica coffee beans from the highlands of Rwanda, ethically sourced and carefully roasted to perfection.",
    price: 2500,
    category: "Beverages",
    image: "/images/coffee.jpg",
    rating: 4.8,
    stock: 45,
    featured: true
  },
  {
    id: "2",
    title: "Traditional Imigongo Art",
    description: "Handcrafted traditional Rwandan art made from natural colors and cow dung, representing our rich cultural heritage.",
    price: 15000,
    category: "Art & Crafts",
    image: "/images/imigongo.jpg",
    rating: 4.9,
    stock: 12,
    featured: true
  },
  {
    id: "3",
    title: "Organic Tea Collection",
    description: "Premium black and green tea leaves grown organically in the fertile soils of Northern Rwanda.",
    price: 3200,
    category: "Beverages",
    image: "/images/tea.jpg",
    rating: 4.6,
    stock: 67
  },
  {
    id: "4",
    title: "Handwoven Agaseke Basket",
    description: "Beautifully woven traditional basket made by local women artisans, perfect for home decoration or gifting.",
    price: 8500,
    category: "Art & Crafts",
    image: "/images/basket.jpg",
    rating: 4.7,
    stock: 23
  },
  {
    id: "5",
    title: "Rwandan Spice Set",
    description: "Authentic Rwandan spices包括 paprika, curry, and berbere blends to bring traditional flavors to your kitchen.",
    price: 4500,
    category: "Food",
    image: "/images/spices.jpg",
    rating: 4.5,
    stock: 89
  },
  {
    id: "6",
    title: "Modern African Print Dress",
    description: "Stylish dress made from vibrant African print fabric, designed for comfort and elegance.",
    price: 18000,
    category: "Fashion",
    image: "/images/dress.jpg",
    rating: 4.8,
    stock: 15,
    featured: true
  },
  {
    id: "7",
    title: "Artisanal Wooden Sculpture",
    description: "Exquisite hand-carved wooden sculpture depicting Rwandan wildlife, crafted by master artisans.",
    price: 25000,
    category: "Art & Crafts",
    image: "/images/sculpture.jpg",
    rating: 4.9,
    stock: 8
  },
  {
    id: "8",
    title: "Honey from Rwandan Hives",
    description: "Pure, natural honey produced by local beekeepers, rich in flavor and nutritional benefits.",
    price: 3800,
    category: "Food",
    image: "/images/honey.jpg",
    rating: 4.7,
    stock: 34
  },
  {
    id: "9",
    title: "Leather Crossbody Bag",
    description: "Handcrafted leather bag with traditional patterns, combining style and functionality.",
    price: 22000,
    category: "Fashion",
    image: "/images/bag.jpg",
    rating: 4.6,
    stock: 19
  },
  {
    id: "10",
    title: "Rwandan Coffee Table Book",
    description: "Stunning photography book showcasing Rwanda's landscapes, culture, and people.",
    price: 12000,
    category: "Books",
    image: "/images/book.jpg",
    rating: 4.8,
    stock: 28
  },
  {
    id: "11",
    title: "Ceramic Pottery Set",
    description: "Set of hand-thrown ceramic pots with traditional Rwandan motifs, microwave and dishwasher safe.",
    price: 9500,
    category: "Home Decor",
    image: "/images/pottery.jpg",
    rating: 4.4,
    stock: 41
  },
  {
    id: "12",
    title: "Organic Skincare Bundle",
    description: "Natural skincare products made from Rwandan ingredients like shea butter and baobab oil.",
    price: 15000,
    category: "Beauty",
    image: "/images/skincare.jpg",
    rating: 4.7,
    stock: 52
  }
];

// Get all unique categories
export const categories = [...new Set(products.map(p => p.category))];

// Get featured products
export const featuredProducts = products.filter(p => p.featured);
