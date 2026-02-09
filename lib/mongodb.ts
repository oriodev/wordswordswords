import mongoose from 'mongoose';

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define MONGODB_URI in .env.local'
  )
}

const cached: MongooseCache = global.mongoose || { connection: null, promise: null};

if (!global.mongoose) {
  global.mongoose = cached;
}

async function connectDB(): Promise<typeof mongoose> {
  if (cached.connection) {
    return cached.connection
  };

  if (!cached.promise) {
    const options = {
      bufferCommands: false,
    }

    cached.promise = mongoose.connect(MONGODB_URI!, options)
      .then((mongoose) => {
        return mongoose;
      })
  }

  try {
    cached.connection = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.connection;

}

export default connectDB;