const request = require('supertest');
const app = require('../app');

describe('DevOps First CI/CD API Tests', () => {

    test('GET / should return application information', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('running');
    });

    test('GET /health should return healthy status', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('healthy');
    });

    test('GET /api/users should return three users', async () => {
        const response = await request(app).get('/api/users');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(3);
    });

});