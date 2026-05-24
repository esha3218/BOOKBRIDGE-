import { BookListing } from '../types';

export const DEFAULT_BOOKS: BookListing[] = [
  {
    id: 'default-1',
    title: 'Data Science Handbook',
    author: 'Jake VanderPlas',
    description: 'Essential guide for data analysis using Python, Pandas, and Scikit-Learn. Highly recommended for beginners and computer science students looking to dive into Machine Learning.',
    price: 200,
    category: 'Academic',
    condition: 'good',
    type: 'sale',
    sellerId: 'system-seller-1',
    sellerName: 'Esha Verma',
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600'],
    location: {
      lat: 12.9716,
      lng: 77.5946,
      address: 'Indiranagar, Bangalore (2.3 km away)'
    },
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'default-2',
    title: 'Machine Learning',
    author: 'Tom M. Mitchell',
    description: 'The definitive textbook for competitive examinations, college lectures, and foundational ML algorithms. Covers Decision Trees, Neural Networks, and Reinforcement Learning.',
    price: 250,
    category: 'Competitive',
    condition: 'like-new',
    type: 'sale',
    sellerId: 'system-seller-2',
    sellerName: 'Prof. Rahul Sen',
    images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600'],
    location: {
      lat: 12.9279,
      lng: 77.6271,
      address: 'Koramangala, Bangalore (3 km away)'
    },
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'default-3',
    title: 'Python Programming',
    author: 'John Zelle',
    description: 'Excellent textbook for school, college level, and pure introductory coding. Safe deposit is fully refundable upon returning the renting inventory in fine health.',
    price: 40, // ₹40 / week
    category: 'Academic',
    condition: 'good',
    type: 'rent',
    sellerId: 'system-seller-3',
    sellerName: 'Central Library Store',
    images: ['https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600'],
    location: {
      lat: 12.9345,
      lng: 77.5345,
      address: 'Vijayanagar Public Library'
    },
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'default-4',
    title: 'UPSC Indian Polity',
    author: 'M. Laxmikanth',
    description: 'The bible for civil service exam preparation. Entirely clean and fresh pages without ink marks or torn pages. Prefer immediate student collection.',
    price: 320,
    category: 'Competitive',
    condition: 'like-new',
    type: 'sale',
    sellerId: 'system-seller-4',
    sellerName: 'Karan Mehra',
    images: ['https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600'],
    location: {
      lat: 12.9591,
      lng: 77.6978,
      address: 'Marathahalli, Bangalore'
    },
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'default-5',
    title: 'Physics for Scientists',
    author: 'H.C. Verma',
    description: 'Unused physics book perfect for JEE Mains/Advanced aspirants. Looking to donate immediately to an NGO or a deserving student who cannot afford brand new guides.',
    price: 0,
    category: 'NGO Donations',
    condition: 'good',
    type: 'donation',
    sellerId: 'system-seller-5',
    sellerName: 'Nisha Sundar',
    images: ['https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600'],
    location: {
      lat: 13.0354,
      lng: 77.5978,
      address: 'Hebbal NGO Hub, Bangalore'
    },
    isAvailable: true,
    createdAt: new Date().toISOString()
  }
];

export const MOCK_REQUESTS = [
  { id: 'req-1', title: 'UPSC Civil Services Geography', budget: 300, location: 'Bangalore East', urgency: 'High' },
  { id: 'req-2', title: 'Introduction to Algorithms (CLRS)', budget: 450, location: 'Pune University Campus', urgency: 'Urgent' },
  { id: 'req-3', title: 'NCERT Chemistry Grade 11 & 12', budget: 100, location: 'New Delhi', urgency: 'Moderate' }
];

export const SECURITY_FUNDAMENTALS = [
  {
    title: 'Cryptographic Hashing (SHA-256)',
    desc: 'Passwords and authentication parameters are securely hashed at the server gateway before any database storage to defend against eavesdropping and dictionary attacks.'
  },
  {
    title: 'Prevention of SQL Injection / NoSQL Injection',
    desc: 'Using absolute firestore query binding and parameter binding, sanitizing input vectors entirely to prevent remote code injection attacks.'
  },
  {
    title: 'Secure File and Image Uploads',
    desc: 'Strict checking on uploaded binary types, guarding input elements with MIME verification and size constraint policies (Max 5MB).'
  },
  {
    title: 'Encrypted Payments Strategy',
    desc: 'PhonePe and UPI deep-linking simulation with high security levels. Includes checksum tokenization using AES payload hashing for transactions integrity.'
  }
];
