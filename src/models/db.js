// Central In-Memory Database Store
export const db = {
  products: [
    {
      id: "1",
      name: "Ultra Wireless Headphones",
      description: "Experience premium sound quality with active noise cancellation, deep bass, and a 40-hour battery life. Designed with memory foam earcups for ultimate comfort.",
      price: 199.99,
      category: "Electronics",
      stock: 15,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "2",
      name: "Minimalist Leather Watch",
      description: "Elegant quartz watch featuring a genuine full-grain leather strap, scratch-resistant sapphire glass, and a sleek modern dial. Water-resistant up to 50 meters.",
      price: 129.50,
      category: "Accessories",
      stock: 8,
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "3",
      name: "Ergonomic Office Chair",
      description: "High-back mesh chair featuring dynamic lumbar support, 3D adjustable armrests, pneumatic seat height adjustment, and tilt lock. Perfect for long working hours.",
      price: 349.99,
      category: "Furniture",
      stock: 5,
      imageUrl: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "4",
      name: "Smart Fitness Tracker",
      description: "Track your daily steps, heart rate, oxygen levels, sleep quality, and 20+ sports modes. Features an AMOLED touch screen and up to 14 days of battery life.",
      price: 49.99,
      category: "Electronics",
      stock: 25,
      imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "5",
      name: "Insulated Stainless Steel Bottle",
      description: "Double-walled vacuum insulated bottle that keeps your drinks ice-cold for up to 24 hours or steaming hot for 12. Leak-proof cap with a convenient carry loop.",
      price: 24.95,
      category: "Home & Kitchen",
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "6",
      name: "Mechanical Gaming Keyboard",
      description: "Tactile brown mechanical switches with vibrant per-key RGB backlighting. Crafted with a premium aluminum top frame and detachable wrist rest.",
      price: 109.99,
      category: "Electronics",
      stock: 12,
      imageUrl: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80"
    }
  ],
  orders: [],
  cart: [] // list of { productId, quantity }
};

// Utility function to generate a unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
};
