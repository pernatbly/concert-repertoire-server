import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({
  origin: [
    'https://pernatbly.github.io',
    'http://localhost:5173', // если запускаете клиент локально
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
// Начальные данные (можно заменить на ваши)
let groupInfo = {
  logo: '',
  description:
    'Рок-клуб «Крутая Афиша» — легендарная концертная площадка города. Здесь выступают лучшие группы, проходят квартирники, фестивали и акустические вечера.',
  links: [
    { label: 'VK', url: '#' },
    { label: 'Telegram', url: '#' },
    { label: 'YouTube', url: '#' },
    { label: 'Spotify', url: '#' },
  ],
};

let afisha = [
  {
    id: '2026-12-17',
    date: 'чт, 17 декабря',
    iso: '2026-12-17',
    time: '18:00',
    ageLimit: '6+',
    tracks: ['Ночной город', 'Северный ветер', 'Тишина', 'Огонь и лёд', 'Эхо'],
    bandName: 'Группа 1',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
  {
    id: '2026-12-18',
    date: 'пт, 18 декабря',
    iso: '2026-12-18',
    time: '19:00',
    ageLimit: '12+',
    tracks: ['Северный ветер', 'Небо в алмазах', 'Тишина', 'Ночной город', 'Последний поезд'],
    bandName: 'Группа 2',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
  {
    id: '2026-12-19',
    date: 'сб, 19 декабря',
    iso: '2026-12-19',
    time: '19:30',
    ageLimit: '16+',
    tracks: ['Тишина', 'Эхо', 'Ночной город'],
    bandName: 'Группа 3',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
  {
    id: '2026-12-20',
    date: 'вс, 20 декабря',
    iso: '2026-12-20',
    time: '20:00',
    ageLimit: '18+',
    tracks: ['Огонь и лёд', 'Последний поезд'],
    bandName: 'Группа 4',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
  {
    id: '2026-12-21',
    date: 'пн, 21 декабря',
    iso: '2026-12-21',
    time: '18:00',
    ageLimit: '6+',
    tracks: ['Небо в алмазах', 'Эхо'],
    bandName: 'Группа 5',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
  {
    id: '2026-12-22',
    date: 'вт, 22 декабря',
    iso: '2026-12-22',
    time: '19:00',
    ageLimit: '12+',
    tracks: ['Ночной город', 'Тишина'],
    bandName: 'Группа 6',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
  {
    id: '2026-12-23',
    date: 'ср, 23 декабря',
    iso: '2026-12-23',
    time: '20:00',
    ageLimit: '16+',
    tracks: ['Северный ветер', 'Огонь и лёд'],
    bandName: 'Группа 7',
    photoLeft: '',
    photoRight: '',
    gallery: ['', '', ''],
  },
];

app.get('/api/afisha', (req, res) => {
  res.json(afisha);
});

app.post('/api/afisha', (req, res) => {
  if (!Array.isArray(req.body)) {
    return res.status(400).json({ error: 'afisha must be an array' });
  }
  afisha = req.body;
  res.status(201).json({ ok: true });
});

app.get('/api/group-info', (req, res) => {
  res.json(groupInfo);
});

app.post('/api/group-info', (req, res) => {
  if (typeof req.body !== 'object' || req.body === null) {
    return res.status(400).json({ error: 'groupInfo must be an object' });
  }
  groupInfo = req.body;
  res.status(200).json({ ok: true });
});

app.post('/api/auth/login', (req, res) => {
  const { role } = req.body || {};
  if (role === 'admin' || role === 'client') {
    return res.json({ role, token: 'demo-token' });
  }
  res.status(400).json({ error: 'invalid role' });
});

export default app;
