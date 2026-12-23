import 'dotenv/config';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

export const connectToDb = async () => {
	const mongoUri = process.env.MONGO_URI;

	if (!mongoUri) {
		throw new Error('MONGO_URI is not set');
	}

	await mongoose.connect(mongoUri);
	console.log('Connected to MongoDB');
};

let mongoServer;

export const connect = async () => {
	mongoServer = await MongoMemoryServer.create();
	const uri = mongoServer.getUri();
	await mongoose.connect(uri);
}

export const disconnect = async () => {
	await mongoose.connection.dropDatabase();
	await mongoose.disconnect();
	await mongoServer.stop();
}

export const clearCollections = async () => {
	const collections = mongoose.connection.collections;
	for(const key in collections){
		await collections[key].deleteMany({});
	}
}

export default connectToDb;
