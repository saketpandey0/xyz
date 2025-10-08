#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 ThriftX Marketplace Setup');
console.log('=============================\n');

async function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function setupFirebaseConfig() {
  console.log('📱 Firebase Configuration Setup\n');
  
  const apiKey = await askQuestion('Enter your Firebase API Key: ');
  const authDomain = await askQuestion('Enter your Firebase Auth Domain: ');
  const projectId = await askQuestion('Enter your Firebase Project ID: ');
  const storageBucket = await askQuestion('Enter your Firebase Storage Bucket: ');
  const messagingSenderId = await askQuestion('Enter your Firebase Messaging Sender ID: ');
  const appId = await askQuestion('Enter your Firebase App ID: ');

  const firebaseConfig = `import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "${apiKey}",
  authDomain: "${authDomain}",
  projectId: "${projectId}",
  storageBucket: "${storageBucket}",
  messagingSenderId: "${messagingSenderId}",
  appId: "${appId}"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;`;

  const configPath = path.join(__dirname, '../src/firebase/config.js');
  fs.writeFileSync(configPath, firebaseConfig);

  const firebaserc = `{
  "projects": {
    "default": "${projectId}"
  }
}`;

  const firebasercPath = path.join(__dirname, '../.firebaserc');
  fs.writeFileSync(firebasercPath, firebaserc);

  console.log('\n✅ Firebase configuration updated!');
  console.log('📄 Updated files:');
  console.log('   - src/firebase/config.js');
  console.log('   - .firebaserc\n');
}

async function createEnvFile() {
  const createEnv = await askQuestion('Would you like to create a .env file? (y/n): ');
  
  if (createEnv.toLowerCase() === 'y' || createEnv.toLowerCase() === 'yes') {
    const apiKey = await askQuestion('Enter your Firebase API Key: ');
    const authDomain = await askQuestion('Enter your Firebase Auth Domain: ');
    const projectId = await askQuestion('Enter your Firebase Project ID: ');
    const storageBucket = await askQuestion('Enter your Firebase Storage Bucket: ');
    const messagingSenderId = await askQuestion('Enter your Firebase Messaging Sender ID: ');
    const appId = await askQuestion('Enter your Firebase App ID: ');

    const envContent = `# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=${apiKey}
REACT_APP_FIREBASE_AUTH_DOMAIN=${authDomain}
REACT_APP_FIREBASE_PROJECT_ID=${projectId}
REACT_APP_FIREBASE_STORAGE_BUCKET=${storageBucket}
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}
REACT_APP_FIREBASE_APP_ID=${appId}

# Other Configuration
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_key_here
REACT_APP_APP_NAME=ThriftX Marketplace
REACT_APP_SUPPORT_EMAIL=support@thriftx.com`;

    const envPath = path.join(__dirname, '../.env');
    fs.writeFileSync(envPath, envContent);
    
    console.log('\n✅ .env file created!');
    console.log('📝 Remember to update your Firebase config to use environment variables.\n');
  }
}

async function showNextSteps() {
  console.log('🎉 Setup Complete!');
  console.log('==================\n');
  
  console.log('Next steps:');
  console.log('1. 📦 Install dependencies: npm install');
  console.log('2. 🔥 Install Firebase CLI: npm install -g firebase-tools');
  console.log('3. 🔐 Login to Firebase: firebase login');
  console.log('4. 📋 Deploy Firestore rules: firebase deploy --only firestore');
  console.log('5. 📦 Deploy Storage rules: firebase deploy --only storage');
  console.log('6. 🚀 Start development server: npm start');
  console.log('\n📖 For detailed instructions, see setup.md\n');
  
  console.log('🌐 Your marketplace will be available at: http://localhost:3000');
  console.log('🚀 To deploy: npm run build && firebase deploy\n');
}

async function main() {
  try {
    await setupFirebaseConfig();
    await createEnvFile();
    await showNextSteps();
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    rl.close();
  }
}

// Check if we're being run directly
if (require.main === module) {
  main();
}

module.exports = { setupFirebaseConfig, createEnvFile };
