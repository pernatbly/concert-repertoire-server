import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('API', () => {
  it('GET /api/afisha возвращает массив из 7 дней', async () => {
    const res = await request(app).get('/api/afisha');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(7);
  });

  it('POST /api/afisha обновляет расписание', async () => {
    const newAfisha = [
      {
        id: '2026-12-17',
        date: 'чт, 17 декабря',
        time: '18:00',
        ageLimit: '6+',
        tracks: ['Test'],
        bandName: 'Test band',
        photoLeft: '',
        photoRight: '',
        gallery: ['', '', ''],
      },
    ];
    const res = await request(app).post('/api/afisha').send(newAfisha);
    expect(res.status).toBe(201);

    const getRes = await request(app).get('/api/afisha');
    expect(getRes.body.length).toBe(1);
    expect(getRes.body[0].tracks[0]).toBe('Test');
  });

  it('GET /api/group-info возвращает объект', async () => {
    const res = await request(app).get('/api/group-info');
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
    expect(res.body).toHaveProperty('description');
  });

  it('POST /api/auth/login принимает admin и client', async () => {
    const admin = await request(app).post('/api/auth/login').send({ role: 'admin' });
    expect(admin.status).toBe(200);
    expect(admin.body.role).toBe('admin');

    const client = await request(app).post('/api/auth/login').send({ role: 'client' });
    expect(client.status).toBe(200);
    expect(client.body.role).toBe('client');

    const bad = await request(app).post('/api/auth/login').send({ role: 'guest' });
    expect(bad.status).toBe(400);
  });
});
