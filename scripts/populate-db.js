// Script to populate Firestore database with sample data
// Run this after setting up Firebase and before testing the super admin dashboard

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, setDoc, doc } from 'firebase/firestore';
import { sampleProducts, sampleUsers, sampleCategories } from './sample-data.js';

const firebaseConfig = {
  apiKey: "AIzaSyDbSGycMOgALQp5UyqpV9apYzKlfvEBouw",
  authDomain: "thriftx-1.firebaseapp.com",
  projectId: "thriftx-1",
  storageBucket: "thriftx-1.firebasestorage.app",
  messagingSenderId: "613915889467",
  appId: "1:613915889467:web:b97c3253bc5e1d6a37711e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const populateDatabase = async () => {
  try {
    console.log('🚀 Starting database population...');

    // Add sample users
    console.log('👥 Adding sample users...');
    for (const user of sampleUsers) {
      const userRef = doc(db, 'users', user.email.replace('@', '_at_'));
      await setDoc(userRef, {
        ...user,
        createdAt: new Date(),
        isActive: true,
        updatedAt: new Date()
      });
      console.log(`✅ Added user: ${user.name}`);
    }

    // Add sample categories
    console.log('🏷️ Adding sample categories...');
    for (const category of sampleCategories) {
      await addDoc(collection(db, 'categories'), {
        ...category,
        createdAt: new Date(),
        isActive: true
      });
      console.log(`✅ Added category: ${category.name}`);
    }

    // Add sample products
    console.log('📦 Adding sample products...');
    for (const product of sampleProducts) {
      const productData = {
        ...product,
        sellerId: 'seller@thriftx.com',
        sellerName: 'Emma Fashion',
        isApproved: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        views: Math.floor(Math.random() * 100),
        likes: Math.floor(Math.random() * 20)
      };
      
      await addDoc(collection(db, 'products'), productData);
      console.log(`✅ Added product: ${product.name}`);
    }

    // Add some sample orders
    console.log('🛒 Adding sample orders...');
    const sampleOrders = [
      {
        buyerId: 'buyer@thriftx.com',
        buyerName: 'Alex Style',
        sellerId: 'seller@thriftx.com',
        sellerName: 'Emma Fashion',
        productId: 'sample-product-1',
        productName: 'Vintage Levi\'s 501 Jeans',
        quantity: 1,
        total: 7499.00,
        status: 'delivered',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        buyerId: 'buyer@thriftx.com',
        buyerName: 'Alex Style',
        sellerId: 'seller@thriftx.com',
        sellerName: 'Emma Fashion',
        productId: 'sample-product-2',
        productName: 'Designer Silk Blouse',
        quantity: 1,
        total: 13499.00,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    for (const order of sampleOrders) {
      await addDoc(collection(db, 'orders'), order);
      console.log(`✅ Added order: ${order.productName}`);
    }

    console.log('🎉 Database population completed successfully!');
    console.log('📊 You can now test the super admin dashboard with real data.');
    
  } catch (error) {
    console.error('❌ Error populating database:', error);
  }
};

// Run the population script
populateDatabase();
