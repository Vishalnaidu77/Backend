import express from 'express';
import morgan from 'morgan';
import { rateLimit } from 'express-rate-limit';
import connectToDb from './config/db.js';
import redis from './config/redis.js';
import { User } from './models/user.model.js';

await connectToDb();

const app = express();

app.use(express.json());
app.use(morgan('dev'));

const globalLimiter = rateLimit({
	windowMs: 1 * 60 * 1000,
	max: 100,
	message: {
		error: 'Too many requests. Please try again later.',
	},
	statusCode: 429,
	standardHeaders: true,
	legacyHeaders: false,
});

app.use(globalLimiter);

app.get('/', (_req, res) => {
	res.status(200).json({ message: 'Welcome to the Express server' });
});

app.post('/user', async (req, res) => {
	try {
		const { user, email } = req.body;

		if (!user || !email) {
			return res.status(400).json({ error: 'user and email are required' });
		}

		const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
		if (existingUser) {
			return res.status(409).json({ error: 'User already exists' });
		}

		const newUser = await User.create({ user: user.trim(), email });

		return res.status(201).json(newUser);
	} catch (error) {
		if (error.code === 11000) {
			return res.status(409).json({ error: 'User already exists' });
		}

		console.error('Failed to create user:', error);
		return res.status(500).json({ error: error.message || 'Failed to create user' });
	}
});

app.get('/users', async (_req, res) => {
	try {
		const cachedUsers = await redis.get('users');

		if (cachedUsers) {
			return res.status(200).json({
				message: 'Users fetched from cache',
				cacheUsers: JSON.parse(cachedUsers),
			});
		}

		const users = await User.find();

		await redis.set('users', JSON.stringify(users), 'EX', 60 * 60);
		return res.status(200).json({
			message: 'Users fetched from database',
			users,
		});
	} catch (error) {
		console.error('Failed to fetch users:', error);
		return res.status(500).json({ error: 'Failed to fetch users' });
	}
});

export default app;
