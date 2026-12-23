import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

redis.once('ready', () => {
	console.log('Redis ready to start');
});

export default redis;
