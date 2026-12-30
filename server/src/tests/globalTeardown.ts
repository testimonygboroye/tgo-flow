import path from 'path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { assertSafeTestDatabaseTarget } from './testDatabaseSafety';

async function clearAllCollections() {
  const collections = await mongoose.connection.db?.listCollections().toArray();
  if (!collections) return;
  for (const { name } of collections) {
    await mongoose.connection.db?.collection(name).deleteMany({});
  }
}

export default async function globalTeardown() {
  dotenv.config({ path: path.resolve(__dirname, '../../.env.test') });
  const uri = process.env.MONGODB_URI;
  assertSafeTestDatabaseTarget(uri);

  await mongoose.connect(uri as string);
  try {
    await clearAllCollections();
  } finally {
    await mongoose.disconnect();
  }
}
