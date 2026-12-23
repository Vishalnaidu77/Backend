import { connect, disconnect, clearCollections } from '../src/config/db.js';
import { User } from '../src/models/user.model.js';

beforeAll(async () => await connect());
afterAll(async  () => await disconnect());
afterEach(async () => await clearCollections()); // clean slate per test

describe('User model', () => {

  test('creates and saves a user successfully', async () => {
    const user = new User({
      user:  'Harshit',
      email: 'harshit@sheryians.com',
      password: 'hashed_password_123',
    });

    const saved = await user.save();
    expect(saved._id).toBeDefined();
    expect(saved.email).toBe('harshit@sheryians.com');
  });

  test('fails validation without required email field', async () => {
    const user = new User({ user: 'NoEmail' });
    await expect(user.save()).rejects.toThrow();
  });

  test('finds user by email', async () => {
    await User.create({ user: 'Test', email: 'find@test.com', password: 'pass' });

    const found = await User.findOne({ email: 'find@test.com' });
    expect(found).toBeTruthy();
    expect(found.user).toBe('Test');
  });

});
