import { Hono } from 'hono';
import { serve } from '@hono/node-server';

const app = new Hono();

app.get('/', (c) => {
  return c.json({ message: 'Hello from Hono!' });
});

app.get('/api/hello', (c) => {
  return c.json({ message: 'Welcome to your Hono API' });
});

const PORT = process.env.PORT || 3000;

serve({
  fetch: app.fetch,
  port: PORT,
}, (info) => {
  console.log(`Server running on http://localhost:${info.port}`);
});
