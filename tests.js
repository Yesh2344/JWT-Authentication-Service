# Minor edit
const request = require('supertest');
const app = require('./main');

describe('Authentication API', () => {
  it('should login a user and return a JWT token', async () => {
    const response = await request(app).post('/auth/login').send({
      username: 'testuser',
      password: 'testpassword',
    });
    expect(response.status).toBe(200);
    expect(response.body.token).not.toBeNull();
  });

  it('should register a new user', async () => {
    const response = await request(app).post('/auth/register').send({
      username: 'newuser',
      password: 'newpassword',
    });
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('User created successfully');
  });
});