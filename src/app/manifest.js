export default function manifest() {
  return {
    name: 'Vijay Yadav | Software Engineer',
    short_name: 'Rustom',
    description:
      'Portfolio of Vijay Yadav, also known as Rustom — Full Stack Software Engineer building scalable web apps, backend servers, and AI systems.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a12',
    theme_color: '#6366f1',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
