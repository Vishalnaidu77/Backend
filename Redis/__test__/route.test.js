import request from 'supertest'
import app from '../src/app.js'

describe('GET /', () => {
    test('should return 200 OK', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
    });
})