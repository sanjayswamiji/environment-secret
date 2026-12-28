import { MongoClient } from 'mongodb';

const clusterAddress = process.env.MONGODB_CLUSTER_ADDRESS;
const dbUser = process.env.MONGODB_USERNAME;
const dbPassword = process.env.MONGODB_PASSWORD;
const dbName = process.env.MONGODB_DB_NAME;

if (!clusterAddress || !dbUser || !dbPassword || !dbName) {
  console.error('Missing required MongoDB environment variables.');
  process.exit(1);
}

const encodedPassword = encodeURIComponent(dbPassword);
const uri = `mongodb+srv://${dbUser}:${encodedPassword}@${clusterAddress}/?retryWrites=true&w=majority`;
const client = new MongoClient(uri);

console.log('Trying to connect to db');

try {
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  console.log('Connected successfully to server');
} catch (error) {
  console.error('Connection failed:', error?.name, error?.code, error?.message);
  await client.close().catch(() => {});
  console.log('Connection closed.');
  process.exit(1);
}

const database = client.db(dbName);

export default database;