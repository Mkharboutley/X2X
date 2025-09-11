// Run with: node seeder.cjs

const fs = require("fs");
const path = require("path");
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getAuth } = require("firebase-admin/auth");

// Load service account
const saPath = path.resolve(__dirname, "../config/serviceAccount.json");
if (!fs.existsSync(saPath)) {
  console.error("❌ serviceAccount.json not found at:", saPath);
  process.exit(1);
}
const serviceAccount = JSON.parse(fs.readFileSync(saPath, "utf8"));

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();
const auth = getAuth();

// Default amenities data
const defaultAmenities = [
  { id: 'wifi', name: 'WiFi', icon: 'wifi', category: 'connectivity' },
  { id: 'parking', name: 'Free Parking', icon: 'car', category: 'parking' },
  { id: 'pool', name: 'Swimming Pool', icon: 'waves', category: 'recreation' },
  { id: 'gym', name: 'Gym/Fitness Center', icon: 'dumbbell', category: 'recreation' },
  { id: 'kitchen', name: 'Full Kitchen', icon: 'chef-hat', category: 'kitchen' },
  { id: 'washer', name: 'Washer & Dryer', icon: 'washing-machine', category: 'laundry' },
  { id: 'ac', name: 'Air Conditioning', icon: 'snowflake', category: 'climate' },
  { id: 'heating', name: 'Heating', icon: 'thermometer', category: 'climate' },
  { id: 'tv', name: 'TV with Cable', icon: 'tv', category: 'entertainment' },
  { id: 'balcony', name: 'Balcony/Patio', icon: 'home', category: 'outdoor' },
  { id: 'garden', name: 'Garden/Yard', icon: 'trees', category: 'outdoor' },
  { id: 'bbq', name: 'BBQ Grill', icon: 'flame', category: 'outdoor' },
  { id: 'security', name: '24/7 Security', icon: 'shield', category: 'safety' },
  { id: 'elevator', name: 'Elevator Access', icon: 'move-vertical', category: 'accessibility' },
  { id: 'pets', name: 'Pet Friendly', icon: 'heart', category: 'policies' },
  { id: 'smoking', name: 'Smoking Allowed', icon: 'cigarette', category: 'policies' },
  { id: 'breakfast', name: 'Breakfast Included', icon: 'coffee', category: 'food' },
  { id: 'concierge', name: 'Concierge Service', icon: 'bell', category: 'service' },
  { id: 'spa', name: 'Spa/Wellness', icon: 'sparkles', category: 'recreation' },
  { id: 'business', name: 'Business Center', icon: 'briefcase', category: 'business' }
];


// Default categories data
const defaultCategories = [
  { 
    id: 'residential', 
    name: 'Residential', 
    description: 'Properties for living',
    subcategories: [
      { id: 'apartment', name: 'Apartment', description: 'Multi-unit residential building' },
      { id: 'house', name: 'House', description: 'Single-family detached home' },
      { id: 'villa', name: 'Villa', description: 'Luxury detached house' },
      { id: 'townhouse', name: 'Townhouse', description: 'Multi-story attached home' },
      { id: 'condo', name: 'Condominium', description: 'Privately owned unit in building' },
      { id: 'studio', name: 'Studio', description: 'Single room living space' },
      { id: 'loft', name: 'Loft', description: 'Open-plan converted space' },
      { id: 'penthouse', name: 'Penthouse', description: 'Top-floor luxury unit' }
    ]
  },
  { 
    id: 'commercial', 
    name: 'Commercial', 
    description: 'Properties for business use',
    subcategories: [
      { id: 'office', name: 'Office Space', description: 'Professional workspace' },
      { id: 'retail', name: 'Retail Store', description: 'Commercial retail space' },
      { id: 'restaurant', name: 'Restaurant', description: 'Food service establishment' },
      { id: 'warehouse', name: 'Warehouse', description: 'Storage and distribution facility' },
      { id: 'hotel', name: 'Hotel', description: 'Hospitality accommodation' },
      { id: 'coworking', name: 'Co-working Space', description: 'Shared office environment' }
    ]
  },
  { 
    id: 'vacation', 
    name: 'Vacation Rental', 
    description: 'Short-term rental properties',
    subcategories: [
      { id: 'beach-house', name: 'Beach House', description: 'Coastal vacation property' },
      { id: 'cabin', name: 'Cabin', description: 'Rustic retreat property' },
      { id: 'resort', name: 'Resort', description: 'Full-service vacation facility' },
      { id: 'bnb', name: 'Bed & Breakfast', description: 'Small lodging with breakfast' },
      { id: 'hostel', name: 'Hostel', description: 'Budget shared accommodation' }
    ]
  }
];

// Property conditions
const propertyConditions = [
  { id: 'excellent', name: 'Excellent', description: 'Recently renovated, pristine condition' },
  { id: 'good', name: 'Good', description: 'Well-maintained, minor wear' },
  { id: 'fair', name: 'Fair', description: 'Some maintenance needed' },
  { id: 'needs-work', name: 'Needs Work', description: 'Requires significant renovation' }
];

// Property facing options
const facingOptions = [
  { id: 'north', name: 'North Facing' },
  { id: 'south', name: 'South Facing' },
  { id: 'east', name: 'East Facing' },
  { id: 'west', name: 'West Facing' },
  { id: 'northeast', name: 'Northeast Facing' },
  { id: 'northwest', name: 'Northwest Facing' },
  { id: 'southeast', name: 'Southeast Facing' },
  { id: 'southwest', name: 'Southwest Facing' }
];

// Popular locations/cities
const locations = [
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    state: 'Dubai',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    popular: true,
    timezone: 'Asia/Dubai'
  },
  {
    id: 'abu-dhabi',
    name: 'Abu Dhabi',
    country: 'UAE',
    state: 'Abu Dhabi',
    coordinates: { lat: 24.4539, lng: 54.3773 },
    popular: true,
    timezone: 'Asia/Dubai'
  },
  {
    id: 'sharjah',
    name: 'Sharjah',
    country: 'UAE',
    state: 'Sharjah',
    coordinates: { lat: 25.3463, lng: 55.4209 },
    popular: true,
    timezone: 'Asia/Dubai'
  },
  {
    id: 'ajman',
    name: 'Ajman',
    country: 'UAE',
    state: 'Ajman',
    coordinates: { lat: 25.4052, lng: 55.5136 },
    popular: false,
    timezone: 'Asia/Dubai'
  },
  {
    id: 'ras-al-khaimah',
    name: 'Ras Al Khaimah',
    country: 'UAE',
    state: 'Ras Al Khaimah',
    coordinates: { lat: 25.7889, lng: 55.9598 },
    popular: false,
    timezone: 'Asia/Dubai'
  }
];

// Sample property listings
const sampleListings = [
  {
    id: 'luxury-villa-dubai',
    title: 'Luxury Villa with Private Pool in Dubai Marina',
    description: 'Stunning 4-bedroom villa with panoramic views of Dubai Marina. Features include private pool, garden, and premium finishes throughout.',
    type: 'sale',
    category: 'residential',
    subcategory: 'villa',
    price: 2500000,
    currency: 'AED',
    location: {
      city: 'Dubai',
      area: 'Dubai Marina',
      address: 'Marina Walk, Dubai Marina',
      coordinates: { lat: 25.0757, lng: 55.1395 }
    },
    details: {
      bedrooms: 4,
      bathrooms: 5,
      area: 3500,
      areaUnit: 'sqft',
      floors: 2,
      totalFloors: 2,
      facing: 'south',
      condition: 'excellent',
      furnished: 'fully',
      parking: 2,
      elevator: false
    },
    amenities: ['pool', 'garden', 'parking', 'security', 'ac', 'kitchen'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    featured: true,
    status: 'active',
    views: 245,
    likes: 18
  },
  {
    id: 'modern-apartment-downtown',
    title: 'Modern 2BR Apartment in Downtown Dubai',
    description: 'Contemporary apartment with Burj Khalifa views. Perfect for professionals or small families.',
    type: 'rent',
    category: 'residential',
    subcategory: 'apartment',
    price: 8500,
    currency: 'AED',
    priceType: 'monthly',
    location: {
      city: 'Dubai',
      area: 'Downtown Dubai',
      address: 'Boulevard Heights, Downtown Dubai',
      coordinates: { lat: 25.1972, lng: 55.2744 }
    },
    details: {
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      areaUnit: 'sqft',
      floors: 1,
      totalFloors: 45,
      facing: 'north',
      condition: 'excellent',
      furnished: 'semi',
      parking: 1,
      elevator: true
    },
    amenities: ['gym', 'pool', 'parking', 'security', 'ac', 'elevator'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ],
    featured: false,
    status: 'active',
    views: 156,
    likes: 12
  },
  {
    id: 'beachfront-penthouse',
    title: 'Beachfront Penthouse with Panoramic Sea Views',
    description: 'Exclusive penthouse offering 360-degree views of the Arabian Gulf. Premium location in JBR.',
    type: 'sale',
    category: 'residential',
    subcategory: 'penthouse',
    price: 4200000,
    currency: 'AED',
    location: {
      city: 'Dubai',
      area: 'JBR',
      address: 'Jumeirah Beach Residence',
      coordinates: { lat: 25.0657, lng: 55.1364 }
    },
    details: {
      bedrooms: 3,
      bathrooms: 4,
      area: 2800,
      areaUnit: 'sqft',
      floors: 1,
      totalFloors: 40,
      facing: 'west',
      condition: 'excellent',
      furnished: 'fully',
      parking: 2,
      elevator: true
    },
    amenities: ['pool', 'gym', 'spa', 'parking', 'security', 'ac', 'elevator', 'balcony'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
    ],
    featured: true,
    status: 'active',
    views: 389,
    likes: 31
  }
];

// Sample reviews
const sampleReviews = [
  {
    id: 'review-1',
    listingId: 'luxury-villa-dubai',
    userId: 'guest-user-1',
    userName: 'Sarah Johnson',
    rating: 5,
    title: 'Amazing villa with perfect location',
    comment: 'The villa exceeded our expectations. Beautiful interiors, great amenities, and the host was very responsive. Would definitely book again!',
    images: ['https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=400'],
    helpful: 8,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'review-2',
    listingId: 'modern-apartment-downtown',
    userId: 'guest-user-2',
    userName: 'Ahmed Al-Rashid',
    rating: 4,
    title: 'Great apartment, minor issues',
    comment: 'Overall a good stay. The apartment is modern and well-located. Only issue was the AC in one bedroom needed maintenance.',
    helpful: 3,
    createdAt: new Date('2024-02-20')
  },
  {
    id: 'review-3',
    listingId: 'beachfront-penthouse',
    userId: 'guest-user-3',
    userName: 'Maria Rodriguez',
    rating: 5,
    title: 'Luxury at its finest',
    comment: 'Absolutely stunning penthouse with breathtaking views. Every detail was perfect. Worth every penny for a special occasion.',
    helpful: 12,
    createdAt: new Date('2024-03-10')
  }
];

// Sample bookings
const sampleBookings = [
  {
    id: 'booking-1',
    listingId: 'luxury-villa-dubai',
    guestId: 'guest-user-1',
    hostId: 'owner-user-1',
    checkIn: new Date('2024-04-15'),
    checkOut: new Date('2024-04-20'),
    guests: 6,
    totalPrice: 15000,
    currency: 'AED',
    status: 'confirmed',
    paymentStatus: 'paid',
    guestDetails: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1234567890'
    },
    specialRequests: 'Late check-in requested',
    createdAt: new Date('2024-03-01')
  },
  {
    id: 'booking-2',
    listingId: 'modern-apartment-downtown',
    guestId: 'guest-user-2',
    hostId: 'owner-user-2',
    checkIn: new Date('2024-05-01'),
    checkOut: new Date('2024-05-31'),
    guests: 2,
    totalPrice: 8500,
    currency: 'AED',
    status: 'pending',
    paymentStatus: 'pending',
    guestDetails: {
      firstName: 'Ahmed',
      lastName: 'Al-Rashid',
      email: 'ahmed.rashid@email.com',
      phone: '+971501234567'
    },
    createdAt: new Date('2024-04-01')
  }
];

// Currency options
const currencies = [
  { id: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rate: 1 },
  { id: 'USD', name: 'US Dollar', symbol: '$', rate: 0.27 },
  { id: 'EUR', name: 'Euro', symbol: '€', rate: 0.25 },
  { id: 'GBP', name: 'British Pound', symbol: '£', rate: 0.22 },
  { id: 'SAR', name: 'Saudi Riyal', symbol: 'ر.س', rate: 1.02 }
];

// Sample reservations
const sampleReservations = [
  {
    id: 'reservation-1',
    listingId: 'luxury-villa-dubai',
    guestId: 'guest-user-1',
    hostId: 'host-user-1',
    checkIn: new Date('2025-10-01'),
    checkOut: new Date('2025-10-05'),
    status: 'confirmed',
    totalPrice: 20000,
    currency: 'AED',
    guests: 4,
    createdAt: new Date('2025-09-11T09:06:21.633Z')
  },
  {
    id: 'reservation-2',
    listingId: 'modern-apartment-downtown',
    guestId: 'guest-user-2',
    hostId: 'host-user-1',
    checkIn: new Date('2025-11-15'),
    checkOut: new Date('2025-11-20'),
    status: 'confirmed',
    totalPrice: 8500,
    currency: 'AED',
    guests: 2,
    createdAt: new Date('2025-09-10T15:30:00.000Z')
  }
];

// Sample KYC requests
const sampleKycRequests = [
  {
    id: 'kyc-1',
    userId: 'guest-user-1',
    status: 'pending',
    documentType: 'passport',
    documentNumber: 'P123456789',
    fullName: 'John Smith',
    dateOfBirth: new Date('1990-05-15'),
    nationality: 'US',
    submittedAt: new Date('2025-09-11T09:06:21.633Z'),
    reviewedAt: null,
    reviewedBy: null,
    rejectionReason: null
  },
  {
    id: 'kyc-2',
    userId: 'guest-user-2',
    status: 'approved',
    documentType: 'emirates_id',
    documentNumber: 'EID123456789',
    fullName: 'Ahmed Al-Rashid',
    dateOfBirth: new Date('1985-12-20'),
    nationality: 'AE',
    submittedAt: new Date('2025-09-10T14:20:00.000Z'),
    reviewedAt: new Date('2025-09-11T08:15:00.000Z'),
    reviewedBy: 'admin-user-1',
    rejectionReason: null
  }
];

// Sample chats
const sampleChats = [
  {
    id: 'chat-1',
    listingId: 'luxury-villa-dubai',
    participantIds: ['guest-user-1', 'host-user-1'],
    lastMessage: 'Hi, is this still available?',
    lastMessageAt: new Date('2025-09-11T09:06:21.633Z'),
    unreadCount: { 'guest-user-1': 0, 'host-user-1': 1 },
    createdAt: new Date('2025-09-11T09:06:21.633Z')
  },
  {
    id: 'chat-2',
    listingId: 'modern-apartment-downtown',
    participantIds: ['guest-user-2', 'host-user-1'],
    lastMessage: 'Thank you for the quick response!',
    lastMessageAt: new Date('2025-09-10T16:45:00.000Z'),
    unreadCount: { 'guest-user-2': 0, 'host-user-1': 0 },
    createdAt: new Date('2025-09-10T15:20:00.000Z')
  }
];

// Sample chat messages
const sampleMessages = [
  {
    chatId: 'chat-1',
    messages: [
      {
        id: 'msg-1',
        senderId: 'guest-user-1',
        content: 'Hi, is this still available?',
        type: 'text',
        timestamp: new Date('2025-09-11T09:06:21.633Z'),
        readBy: ['guest-user-1']
      },
      {
        id: 'msg-2',
        senderId: 'host-user-1',
        content: 'Yes, it is! When are you looking to book?',
        type: 'text',
        timestamp: new Date('2025-09-11T09:15:30.000Z'),
        readBy: ['host-user-1']
      }
    ]
  },
  {
    chatId: 'chat-2',
    messages: [
      {
        id: 'msg-3',
        senderId: 'guest-user-2',
        content: 'Is the apartment pet-friendly?',
        type: 'text',
        timestamp: new Date('2025-09-10T15:20:00.000Z'),
        readBy: ['guest-user-2', 'host-user-1']
      },
      {
        id: 'msg-4',
        senderId: 'host-user-1',
        content: 'Unfortunately, pets are not allowed in this building.',
        type: 'text',
        timestamp: new Date('2025-09-10T16:30:00.000Z'),
        readBy: ['guest-user-2', 'host-user-1']
      },
      {
        id: 'msg-5',
        senderId: 'guest-user-2',
        content: 'Thank you for the quick response!',
        type: 'text',
        timestamp: new Date('2025-09-10T16:45:00.000Z'),
        readBy: ['guest-user-2', 'host-user-1']
      }
    ]
  }
];

// Sample calendar dates
const sampleCalendarDates = [
  {
    listingId: 'luxury-villa-dubai',
    dates: [
      {
        date: '2025-10-01',
        available: false,
        price: 5000,
        currency: 'AED',
        reservationId: 'reservation-1'
      },
      {
        date: '2025-10-02',
        available: false,
        price: 5000,
        currency: 'AED',
        reservationId: 'reservation-1'
      },
      {
        date: '2025-10-03',
        available: false,
        price: 5000,
        currency: 'AED',
        reservationId: 'reservation-1'
      },
      {
        date: '2025-10-04',
        available: false,
        price: 5000,
        currency: 'AED',
        reservationId: 'reservation-1'
      },
      {
        date: '2025-10-05',
        available: true,
        price: 5000,
        currency: 'AED'
      },
      {
        date: '2025-10-06',
        available: true,
        price: 5000,
        currency: 'AED'
      }
    ]
  },
  {
    listingId: 'modern-apartment-downtown',
    dates: [
      {
        date: '2025-11-15',
        available: false,
        price: 280,
        currency: 'AED',
        reservationId: 'reservation-2'
      },
      {
        date: '2025-11-16',
        available: false,
        price: 280,
        currency: 'AED',
        reservationId: 'reservation-2'
      },
      {
        date: '2025-11-17',
        available: false,
        price: 280,
        currency: 'AED',
        reservationId: 'reservation-2'
      },
      {
        date: '2025-11-18',
        available: false,
        price: 280,
        currency: 'AED',
        reservationId: 'reservation-2'
      },
      {
        date: '2025-11-19',
        available: false,
        price: 280,
        currency: 'AED',
        reservationId: 'reservation-2'
      },
      {
        date: '2025-11-20',
        available: true,
        price: 280,
        currency: 'AED'
      }
    ]
  }
];

// Sample media files
const sampleMedia = [
  {
    listingId: 'luxury-villa-dubai',
    media: [
      {
        id: 'media-1',
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
        type: 'image',
        caption: 'Villa exterior view',
        order: 1,
        uploadedAt: new Date('2025-09-11T09:06:21.633Z')
      },
      {
        id: 'media-2',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
        type: 'image',
        caption: 'Living room',
        order: 2,
        uploadedAt: new Date('2025-09-11T09:07:00.000Z')
      }
    ]
  },
  {
    listingId: 'modern-apartment-downtown',
    media: [
      {
        id: 'media-3',
        url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        type: 'image',
        caption: 'Apartment view',
        order: 1,
        uploadedAt: new Date('2025-09-10T14:30:00.000Z')
      }
    ]
  }
];

// Sample favorites
const sampleFavorites = [
  {
    userId: 'guest-user-1',
    favorites: [
      {
        listingId: 'luxury-villa-dubai',
        createdAt: new Date('2025-09-11T09:06:21.633Z')
      },
      {
        listingId: 'beachfront-penthouse',
        createdAt: new Date('2025-09-10T18:20:00.000Z')
      }
    ]
  },
  {
    userId: 'guest-user-2',
    favorites: [
      {
        listingId: 'modern-apartment-downtown',
        createdAt: new Date('2025-09-09T12:15:00.000Z')
      }
    ]
  }
];

// Test users data
const testUsers = [
  {
    email: 'admin@airbnb.com',
    password: 'Admin123!',
    profile: {
      firstName: 'Admin',
      lastName: 'User',
      phone: '+1234567890',
      role: 'admin',
      emailVerified: true,
      kycStatus: 'approved',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  },
  {
    email: 'owner@airbnb.com',
    password: 'Owner123!',
    profile: {
      firstName: 'Property',
      lastName: 'Owner',
      phone: '+1234567891',
      role: 'owner',
      emailVerified: true,
      kycStatus: 'approved',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  },
  {
    email: 'guest@airbnb.com',
    password: 'Guest123!',
    profile: {
      firstName: 'Guest',
      lastName: 'User',
      phone: '+1234567892',
      role: 'buyer',
      emailVerified: true,
      kycStatus: 'not_required',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  }
];

/**
 * Seed amenities collection
 */
const seedAmenities = async () => {
  try {
    console.log('Seeding amenities...');
    const batch = db.batch();
    
    defaultAmenities.forEach(amenity => {
      const amenityRef = db.collection('amenities').doc(amenity.id);
      batch.set(amenityRef, {
        ...amenity,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${defaultAmenities.length} amenities`);
  } catch (error) {
    console.error('❌ Error seeding amenities:', error);
    throw error;
  }
};

/**
 * Seed categories and subcategories
 */
const seedCategories = async () => {
  try {
    console.log('Seeding categories...');
    const batch = db.batch();
    
    defaultCategories.forEach(category => {
      const categoryRef = db.collection('categories').doc(category.id);
      batch.set(categoryRef, {
        id: category.id,
        name: category.name,
        description: category.description,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      // Seed subcategories
      category.subcategories.forEach(subcategory => {
        const subcategoryRef = db.collection('subcategories').doc(subcategory.id);
        batch.set(subcategoryRef, {
          ...subcategory,
          categoryId: category.id,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      });
    });
    
    await batch.commit();
    
    const totalSubcategories = defaultCategories.reduce((sum, cat) => sum + cat.subcategories.length, 0);
    console.log(`✅ Seeded ${defaultCategories.length} categories and ${totalSubcategories} subcategories`);
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
    throw error;
  }
};

/**
 * Seed property conditions
 */
const seedPropertyConditions = async () => {
  try {
    console.log('Seeding property conditions...');
    const batch = db.batch();
    
    propertyConditions.forEach(condition => {
      const conditionRef = db.collection('propertyConditions').doc(condition.id);
      batch.set(conditionRef, {
        ...condition,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${propertyConditions.length} property conditions`);
  } catch (error) {
    console.error('❌ Error seeding property conditions:', error);
    throw error;
  }
};

/**
 * Seed facing options
 */
const seedFacingOptions = async () => {
  try {
    console.log('Seeding facing options...');
    const batch = db.batch();
    
    facingOptions.forEach(facing => {
      const facingRef = db.collection('facingOptions').doc(facing.id);
      batch.set(facingRef, {
        ...facing,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${facingOptions.length} facing options`);
  } catch (error) {
    console.error('❌ Error seeding facing options:', error);
    throw error;
  }
};

/**
 * Seed locations collection
 */
const seedLocations = async () => {
  try {
    console.log('Seeding locations...');
    const batch = db.batch();
    
    locations.forEach(location => {
      const locationRef = db.collection('locations').doc(location.id);
      batch.set(locationRef, {
        ...location,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${locations.length} locations`);
  } catch (error) {
    console.error('❌ Error seeding locations:', error);
    throw error;
  }
};

/**
 * Seed currencies collection
 */
const seedCurrencies = async () => {
  try {
    console.log('Seeding currencies...');
    const batch = db.batch();
    
    currencies.forEach(currency => {
      const currencyRef = db.collection('currencies').doc(currency.id);
      batch.set(currencyRef, {
        ...currency,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${currencies.length} currencies`);
  } catch (error) {
    console.error('❌ Error seeding currencies:', error);
    throw error;
  }
};

/**
 * Seed sample listings
 */
const seedSampleListings = async () => {
  try {
    console.log('Seeding sample listings...');
    const batch = db.batch();
    
    // First, get the owner user ID
    const ownerSnapshot = await db.collection('profiles')
      .where('email', '==', 'owner@airbnb.com')
      .limit(1)
      .get();
    
    if (ownerSnapshot.empty) {
      console.log('⚠️ Owner user not found, skipping sample listings...');
      return;
    }
    
    const ownerId = ownerSnapshot.docs[0].id;
    
    sampleListings.forEach(listing => {
      const listingRef = db.collection('listings').doc(listing.id);
      batch.set(listingRef, {
        ...listing,
        ownerId: ownerId,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${sampleListings.length} sample listings`);
  } catch (error) {
    console.error('❌ Error seeding sample listings:', error);
    throw error;
  }
};

/**
 * Seed sample reviews
 */
const seedSampleReviews = async () => {
  try {
    console.log('Seeding sample reviews...');
    const batch = db.batch();
    
    // Get guest user ID
    const guestSnapshot = await db.collection('profiles')
      .where('email', '==', 'guest@airbnb.com')
      .limit(1)
      .get();
    
    if (guestSnapshot.empty) {
      console.log('⚠️ Guest user not found, skipping sample reviews...');
      return;
    }
    
    const guestId = guestSnapshot.docs[0].id;
    
    sampleReviews.forEach(review => {
      const reviewRef = db.collection('listings').doc(review.listingId)
        .collection('reviews').doc(review.id);
      batch.set(reviewRef, {
        ...review,
        userId: guestId,
        createdAt: review.createdAt,
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${sampleReviews.length} sample reviews`);
  } catch (error) {
    console.error('❌ Error seeding sample reviews:', error);
    throw error;
  }
};

/**
 * Seed sample reservations
 */
const seedSampleReservations = async () => {
  try {
    console.log('Seeding sample reservations...');
    const batch = db.batch();
    
    // Get user IDs
    const guestSnapshot = await db.collection('profiles')
      .where('email', '==', 'guest@airbnb.com')
      .limit(1)
      .get();
    
    const ownerSnapshot = await db.collection('profiles')
      .where('email', '==', 'owner@airbnb.com')
      .limit(1)
      .get();
    
    if (guestSnapshot.empty || ownerSnapshot.empty) {
      console.log('⚠️ Required users not found, skipping sample reservations...');
      return;
    }
    
    const guestId = guestSnapshot.docs[0].id;
    const ownerId = ownerSnapshot.docs[0].id;
    
    sampleReservations.forEach(reservation => {
      const reservationRef = db.collection('reservations').doc(reservation.id);
      batch.set(reservationRef, {
        ...reservation,
        guestId: guestId,
        hostId: ownerId,
        createdAt: reservation.createdAt,
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${sampleReservations.length} sample reservations`);
  } catch (error) {
    console.error('❌ Error seeding sample reservations:', error);
    throw error;
  }
};

/**
 * Seed sample KYC requests
 */
const seedSampleKycRequests = async () => {
  try {
    console.log('Seeding sample KYC requests...');
    const batch = db.batch();
    
    // Get user IDs
    const guestSnapshot = await db.collection('profiles')
      .where('email', '==', 'guest@airbnb.com')
      .limit(1)
      .get();
    
    const adminSnapshot = await db.collection('profiles')
      .where('email', '==', 'admin@airbnb.com')
      .limit(1)
      .get();
    
    if (guestSnapshot.empty) {
      console.log('⚠️ Guest user not found, skipping KYC requests...');
      return;
    }
    
    const guestId = guestSnapshot.docs[0].id;
    const adminId = adminSnapshot.empty ? null : adminSnapshot.docs[0].id;
    
    sampleKycRequests.forEach(kycRequest => {
      const kycRef = db.collection('kycRequests').doc(kycRequest.id);
      batch.set(kycRef, {
        ...kycRequest,
        userId: guestId,
        reviewedBy: kycRequest.reviewedBy ? adminId : null,
        createdAt: kycRequest.submittedAt,
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${sampleKycRequests.length} sample KYC requests`);
  } catch (error) {
    console.error('❌ Error seeding sample KYC requests:', error);
    throw error;
  }
};

/**
 * Seed sample chats and messages
 */
const seedSampleChats = async () => {
  try {
    console.log('Seeding sample chats and messages...');
    const batch = db.batch();
    
    // Get user IDs
    const guestSnapshot = await db.collection('profiles')
      .where('email', '==', 'guest@airbnb.com')
      .limit(1)
      .get();
    
    const ownerSnapshot = await db.collection('profiles')
      .where('email', '==', 'owner@airbnb.com')
      .limit(1)
      .get();
    
    if (guestSnapshot.empty || ownerSnapshot.empty) {
      console.log('⚠️ Required users not found, skipping chats...');
      return;
    }
    
    const guestId = guestSnapshot.docs[0].id;
    const ownerId = ownerSnapshot.docs[0].id;
    
    // Seed chats
    sampleChats.forEach(chat => {
      const chatRef = db.collection('chats').doc(chat.id);
      batch.set(chatRef, {
        ...chat,
        participantIds: [guestId, ownerId],
        unreadCount: { [guestId]: 0, [ownerId]: 1 },
        createdAt: chat.createdAt,
        updatedAt: new Date()
      });
    });
    
    // Seed messages
    sampleMessages.forEach(messageGroup => {
      messageGroup.messages.forEach(message => {
        const messageRef = db.collection('chats').doc(messageGroup.chatId)
          .collection('messages').doc(message.id);
        batch.set(messageRef, {
          ...message,
          senderId: message.senderId === 'guest-user-1' ? guestId : ownerId,
          readBy: message.readBy.map(userId => 
            userId === 'guest-user-1' ? guestId : ownerId
          ),
          createdAt: message.timestamp,
          updatedAt: new Date()
        });
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${sampleChats.length} chats with messages`);
  } catch (error) {
    console.error('❌ Error seeding chats:', error);
    throw error;
  }
};

/**
 * Seed calendar dates for listings
 */
const seedCalendarDates = async () => {
  try {
    console.log('Seeding calendar dates...');
    const batch = db.batch();
    
    sampleCalendarDates.forEach(calendarData => {
      calendarData.dates.forEach(dateInfo => {
        const calendarRef = db.collection('listings').doc(calendarData.listingId)
          .collection('calendar').doc(dateInfo.date);
        batch.set(calendarRef, {
          ...dateInfo,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded calendar dates for listings`);
  } catch (error) {
    console.error('❌ Error seeding calendar dates:', error);
    throw error;
  }
};

/**
 * Seed media files for listings
 */
const seedListingMedia = async () => {
  try {
    console.log('Seeding listing media...');
    const batch = db.batch();
    
    // Get owner ID
    const ownerSnapshot = await db.collection('profiles')
      .where('email', '==', 'owner@airbnb.com')
      .limit(1)
      .get();
    
    if (ownerSnapshot.empty) {
      console.log('⚠️ Owner user not found, skipping media...');
      return;
    }
    
    const ownerId = ownerSnapshot.docs[0].id;
    
    sampleMedia.forEach(mediaData => {
      mediaData.media.forEach(mediaItem => {
        const mediaRef = db.collection('listings').doc(mediaData.listingId)
          .collection('media').doc(mediaItem.id);
        batch.set(mediaRef, {
          ...mediaItem,
          sellerId: ownerId,
          listingStatus: 'active',
          createdAt: mediaItem.uploadedAt,
          updatedAt: new Date()
        });
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded media files for listings`);
  } catch (error) {
    console.error('❌ Error seeding listing media:', error);
    throw error;
  }
};

/**
 * Seed user favorites
 */
const seedUserFavorites = async () => {
  try {
    console.log('Seeding user favorites...');
    const batch = db.batch();
    
    // Get user ID
    const guestSnapshot = await db.collection('profiles')
      .where('email', '==', 'guest@airbnb.com')
      .limit(1)
      .get();
    
    if (guestSnapshot.empty) {
      console.log('⚠️ Guest user not found, skipping favorites...');
      return;
    }
    
    const guestId = guestSnapshot.docs[0].id;
    
    sampleFavorites.forEach(favoriteData => {
      const userId = favoriteData.userId === 'guest-user-1' ? guestId : favoriteData.userId;
      
      favoriteData.favorites.forEach(favorite => {
        const favoriteRef = db.collection('profiles').doc(userId)
          .collection('favorites').doc(favorite.listingId);
        batch.set(favoriteRef, {
          listingId: favorite.listingId,
          createdAt: favorite.createdAt,
          updatedAt: new Date()
        });
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded user favorites`);
  } catch (error) {
    console.error('❌ Error seeding user favorites:', error);
    throw error;
  }
};

/**
 * Seed sample bookings
 */
const seedSampleBookings = async () => {
  try {
    console.log('Seeding sample bookings...');
    const batch = db.batch();
    
    // Get user IDs
    const guestSnapshot = await db.collection('profiles')
      .where('email', '==', 'guest@airbnb.com')
      .limit(1)
      .get();
    
    const ownerSnapshot = await db.collection('profiles')
      .where('email', '==', 'owner@airbnb.com')
      .limit(1)
      .get();
    
    if (guestSnapshot.empty || ownerSnapshot.empty) {
      console.log('⚠️ Required users not found, skipping sample bookings...');
      return;
    }
    
    const guestId = guestSnapshot.docs[0].id;
    const ownerId = ownerSnapshot.docs[0].id;
    
    sampleBookings.forEach(booking => {
      const bookingRef = db.collection('bookings').doc(booking.id);
      batch.set(bookingRef, {
        ...booking,
        guestId: guestId,
        hostId: ownerId,
        createdAt: booking.createdAt,
        updatedAt: new Date()
      });
    });
    
    await batch.commit();
    console.log(`✅ Seeded ${sampleBookings.length} sample bookings`);
  } catch (error) {
    console.error('❌ Error seeding sample bookings:', error);
    throw error;
  }
};

/**
 * Create test users
 */
const seedTestUsers = async () => {
  try {
    console.log('Creating test users...');
    
    for (const userData of testUsers) {
      try {
        // Check if user already exists
        const existingUsers = await db.collection('profiles')
          .where('email', '==', userData.email)
          .get();
        
        if (!existingUsers.empty) {
          console.log(`⚠️ User ${userData.email} already exists, skipping...`);
          continue;
        }
        
        // Create user account
        const userRecord = await auth.createUser({
          email: userData.email,
          password: userData.password,
          emailVerified: userData.profile.emailVerified
        });
        
        // Create user profile
        await db.collection('profiles').doc(userRecord.uid).set({
          ...userData.profile,
          email: userData.email,
          uid: userRecord.uid
        });
        
        console.log(`✅ Created test user: ${userData.email} (${userData.profile.role})`);
      } catch (error) {
        if (error.code === 'auth/email-already-exists') {
          console.log(`⚠️ User ${userData.email} already exists, skipping...`);
        } else {
          console.error(`❌ Error creating user ${userData.email}:`, error);
        }
      }
    }
  } catch (error) {
    console.error('❌ Error seeding test users:', error);
    throw error;
  }
};

/**
 * Check if data already exists
 */
const checkExistingData = async (collectionName) => {
  try {
    const snapshot = await db.collection(collectionName).limit(1).get();
    return !snapshot.empty;
  } catch (error) {
    console.error(`Error checking ${collectionName}:`, error);
    return false;
  }
};

/**
 * Run all seeders
 */
const runAllSeeders = async (options = {}) => {
  const {
    skipExisting = true,
    includeTestUsers = true,
    verbose = true
  } = options;
  
  try {
    console.log('🌱 Starting database seeding...\n');
    
    // Seed amenities
    if (!skipExisting || !(await checkExistingData('amenities'))) {
      await seedAmenities();
    } else if (verbose) {
      console.log('⚠️ Amenities already exist, skipping...');
    }
    
    // Seed categories
    if (!skipExisting || !(await checkExistingData('categories'))) {
      await seedCategories();
    } else if (verbose) {
      console.log('⚠️ Categories already exist, skipping...');
    }
    
    // Seed property conditions
    if (!skipExisting || !(await checkExistingData('propertyConditions'))) {
      await seedPropertyConditions();
    } else if (verbose) {
      console.log('⚠️ Property conditions already exist, skipping...');
    }
    
    // Seed facing options
    if (!skipExisting || !(await checkExistingData('facingOptions'))) {
      await seedFacingOptions();
    } else if (verbose) {
      console.log('⚠️ Facing options already exist, skipping...');
    }
    
    // Seed locations
    if (!skipExisting || !(await checkExistingData('locations'))) {
      await seedLocations();
    } else if (verbose) {
      console.log('⚠️ Locations already exist, skipping...');
    }
    
    // Seed currencies
    if (!skipExisting || !(await checkExistingData('currencies'))) {
      await seedCurrencies();
    } else if (verbose) {
      console.log('⚠️ Currencies already exist, skipping...');
    }
    
    // Seed test users first (needed for listings/bookings/reviews)
    if (includeTestUsers) {
      await seedTestUsers();
    }
    
    // Seed sample listings (requires users to exist)
    if (!skipExisting || !(await checkExistingData('listings'))) {
      await seedSampleListings();
    } else if (verbose) {
      console.log('⚠️ Listings already exist, skipping...');
    }
    
    // Seed sample reviews (requires users and listings to exist)
    await seedSampleReviews();
    
    // Seed sample reservations (requires users and listings to exist)
    if (!skipExisting || !(await checkExistingData('reservations'))) {
      await seedSampleReservations();
    } else if (verbose) {
      console.log('⚠️ Reservations already exist, skipping...');
    }
    
    // Seed sample KYC requests (requires users to exist)
    if (!skipExisting || !(await checkExistingData('kycRequests'))) {
      await seedSampleKycRequests();
    } else if (verbose) {
      console.log('⚠️ KYC requests already exist, skipping...');
    }
    
    // Seed sample chats and messages (requires users and listings to exist)
    if (!skipExisting || !(await checkExistingData('chats'))) {
      await seedSampleChats();
    } else if (verbose) {
      console.log('⚠️ Chats already exist, skipping...');
    }
    
    // Seed calendar dates for listings
    await seedCalendarDates();
    
    // Seed listing media
    await seedListingMedia();
    
    // Seed user favorites
    await seedUserFavorites();
    
    // Seed sample bookings (requires users and listings to exist)
    if (!skipExisting || !(await checkExistingData('bookings'))) {
      await seedSampleBookings();
    } else if (verbose) {
      console.log('⚠️ Bookings already exist, skipping...');
    }
    
    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\nTest user credentials:');
    console.log('Admin: admin@airbnb.com / Admin123!');
    console.log('Owner: owner@airbnb.com / Owner123!');
    console.log('Guest: guest@airbnb.com / Guest123!');
    
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
};

/**
 * Clear all seeded data (use with caution)
 */
const clearSeededData = async () => {
  try {
    console.log('🗑️ Clearing seeded data...');
    
    const collections = ['amenities', 'categories', 'subcategories', 'propertyConditions', 'facingOptions', 'locations', 'currencies', 'listings', 'bookings', 'reservations', 'kycRequests', 'chats'];
    
    for (const collectionName of collections) {
      const snapshot = await db.collection(collectionName).get();
      const batch = db.batch();
      
      snapshot.docs.forEach(doc => {
        batch.delete(doc.ref);
      });
      
      if (!snapshot.empty) {
        await batch.commit();
        console.log(`✅ Cleared ${snapshot.size} documents from ${collectionName}`);
      }
    }
    
    console.log('🎉 Seeded data cleared successfully!');
  } catch (error) {
    console.error('❌ Error clearing seeded data:', error);
    throw error;
  }
};

// Main execution
(async () => {
  try {
    console.log("✅ Firestore initialized successfully. Running seeders...");
    await runAllSeeders();
    console.log("🎉 Seeding complete.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
})();

// Export functions for use in other scripts
module.exports = {
  seedAmenities,
  seedCategories,
  seedPropertyConditions,
  seedFacingOptions,
  seedLocations,
  seedCurrencies,
  seedSampleListings,
  seedSampleReviews,
  seedSampleReservations,
  seedSampleKycRequests,
  seedSampleChats,
  seedCalendarDates,
  seedListingMedia,
  seedUserFavorites,
  seedSampleBookings,
  seedTestUsers,
  runAllSeeders,
  clearSeededData,
  checkExistingData
};
