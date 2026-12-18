import express from 'express';
import cors from 'cors';

const app = express();

// Разрешаем запросы с GitHub Pages и локального запуска клиента
app.use(cors({
  origin: [
    'https://pernatbly.github.io',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

let groupInfo = {
  logo: 'https://m.media-amazon.com/images/I/61qDS17qb9L._AC_UF894,1000_QL80_.jpg',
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
    ageLimit: '18+',
    bandName: 'Slaughter to Prevail',
    logo: 'https://m.media-amazon.com/images/I/61qDS17qb9L._AC_UF894,1000_QL80_.jpg',
    photoLeft:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbi06ZuB6DNJFFkk6rPN2gBYR6U5GFLvDcaDpy_3nXxIQTkIDcispCpW5J&s=10',
    photoRight: '',
    tracks: [
      'Slaughter to Prevail - Demolisher',
      'Slaughter to Prevail - Baba Yaga',
      'Slaughter to Prevail - Koschei',
      'Slaughter to Prevail - Ouroboros',
      'Slaughter to Prevail - Viking',
      'Slaughter to Prevail - Russian Grizzly In America',
    ],
  },
  {
    id: '2026-12-18',
    date: 'пт, 18 декабря',
    iso: '2026-12-18',
    time: '—',
    ageLimit: '—',
    bandName: 'Группа 2',
    logo: '',
    photoLeft: '',
    photoRight: '',
    tracks: [
      'Исполнитель 1 - Песня 1',
      'Исполнитель 2 - Песня 2',
      'Исполнитель 3 - Песня 3',
      'Исполнитель 4 - Песня 4',
      'Исполнитель 5 - Песня 5',
      'Исполнитель 6 - Песня 6',
    ],
  },
  {
    id: '2026-12-19',
    date: 'сб, 19 декабря',
    iso: '2026-12-19',
    time: '—',
    ageLimit: '—',
    bandName: 'Группа 3',
    logo: '',
    photoLeft: '',
    photoRight: '',
    tracks: [
      'Исполнитель 1 - Песня 1',
      'Исполнитель 2 - Песня 2',
      'Исполнитель 3 - Песня 3',
      'Исполнитель 4 - Песня 4',
      'Исполнитель 5 - Песня 5',
      'Исполнитель 6 - Песня 6',
    ],
  },
  {
    id: '2026-12-20',
    date: 'вс, 20 декабря',
    iso: '2026-12-20',
    time: '—',
    ageLimit: '—',
    bandName: 'Группа 4',
    logo: '',
    photoLeft: '',
    photoRight: '',
    tracks: [
      'Исполнитель 1 - Песня 1',
      'Исполнитель 2 - Песня 2',
      'Исполнитель 3 - Песня 3',
      'Исполнитель 4 - Песня 4',
      'Исполнитель 5 - Песня 5',
      'Исполнитель 6 - Песня 6',
    ],
  },
  {
    id: '2026-12-21',
    date: 'пн, 21 декабря',
    iso: '2026-12-21',
    time: '—',
    ageLimit: '—',
    bandName: 'Группа 5',
    logo: '',
    photoLeft: '',
    photoRight: '',
    tracks: [
      'Исполнитель 1 - Песня 1',
      'Исполнитель 2 - Песня 2',
      'Исполнитель 3 - Песня 3',
      'Исполнитель 4 - Песня 4',
      'Исполнитель 5 - Песня 5',
      'Исполнитель 6 - Песня 6',
    ],
  },
  {
    id: '2026-12-22',
    date: 'вт, 22 декабря',
    iso: '2026-12-22',
    time: '—',
    ageLimit: '—',
    bandName: 'Группа 6',
    logo: '',
    photoLeft: '',
    photoRight: '',
    tracks: [
      'Исполнитель 1 - Песня 1',
      'Исполнитель 2 - Песня 2',
      'Исполнитель 3 - Песня 3',
      'Исполнитель 4 - Песня 4',
      'Исполнитель 5 - Песня 5',
      'Исполнитель 6 - Песня 6',
    ],
  },
  {
    id: '2026-12-23',
    date: 'ср, 23 декабря',
    iso: '2026-12-23',
    time: '—',
    ageLimit: '—',
    bandName: 'Группа 7',
    logo: '',
    photoLeft: '',
    photoRight: '',
    tracks: [
      'Исполнитель 1 - Песня 1',
      'Исполнитель 2 - Песня 2',
      'Исполнитель 3 - Песня 3',
      'Исполнитель 4 - Песня 4',
      'Исполнитель 5 - Песня 5',
      'Исполнитель 6 - Песня 6',
    ],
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
