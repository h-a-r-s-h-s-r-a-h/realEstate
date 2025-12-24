/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * MongoDB Connection Test Script
 * Run with: node server/test-mongodb.js
 */

const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });

const MONGO_URI = process.env.MONGO_URI;

console.log('🔄 Testing MongoDB Connection...\n');

if (!MONGO_URI) {
    console.error('❌ Error: MONGO_URI is not defined in config.env');
    process.exit(1);
}

// Mask the password in the connection string for logging
const maskedUri = MONGO_URI.replace(/:([^:@]+)@/, ':****@');
console.log(`📡 Connecting to: ${maskedUri}\n`);

async function testConnection() {
    try {
        const startTime = Date.now();
        
        await mongoose.connect(MONGO_URI);
        
        const connectionTime = Date.now() - startTime;
        
        console.log('✅ MongoDB Connection Successful!\n');
        console.log('📊 Connection Details:');
        console.log(`   - Host: ${mongoose.connection.host}`);
        console.log(`   - Database: ${mongoose.connection.name}`);
        console.log(`   - Port: ${mongoose.connection.port}`);
        console.log(`   - Connection Time: ${connectionTime}ms`);
        console.log(`   - Ready State: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Not Connected'}`);
        
        // List collections if any
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log(`\n📁 Collections in database (${collections.length}):`);
        if (collections.length > 0) {
            collections.forEach((col, index) => {
                console.log(`   ${index + 1}. ${col.name}`);
            });
        } else {
            console.log('   (No collections yet)');
        }
        
        console.log('\n🎉 Test completed successfully!');
        
        // Close connection
        await mongoose.connection.close();
        console.log('🔌 Connection closed gracefully.\n');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ MongoDB Connection Failed!\n');
        console.error(`   Error: ${error.message}`);
        
        if (error.message.includes('ENOTFOUND')) {
            console.error('   Hint: Check your internet connection or MongoDB Atlas cluster status.');
        } else if (error.message.includes('authentication')) {
            console.error('   Hint: Check your username and password in the connection string.');
        } else if (error.message.includes('network')) {
            console.error('   Hint: Ensure your IP address is whitelisted in MongoDB Atlas.');
        }
        
        process.exit(1);
    }
}

testConnection();
