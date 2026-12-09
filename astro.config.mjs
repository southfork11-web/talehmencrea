// @ts-check
import { defineConfig } from 'astro/config';

// Adresse officielle du site (sert aux liens canoniques, au plan du site et aux partages)
export default defineConfig({
  site: 'https://www.talehmencrea.com',
  build: { format: 'directory' },
});
