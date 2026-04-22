require('dotenv').config()
const { MongoClient } = require('mongodb');

const url = process.env.DATABASE_URI;
const client = new MongoClient(url);

// Database Name
const dbName = 'animeku';

async function database() {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  return db
}

module.exports = database