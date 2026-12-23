import type { EventConfig } from '../../types/event';

export const noelEvent: EventConfig = {
  id: 'noel',
  title: 'Giáng Sinh An Lành',
  poster: 'events/noel/image/noel_1.png',
  posterFallback: 'events/noel/image/noel_1.png',
  favicon: 'events/noel/favicon/noel.png',
  theme: {
    primaryColor: '#ef4444',
    accentColor: '#fbbf24',
    bgGradient: 'radial-gradient(ellipse at 50% 50%, #2a0a10 0%, #0d1b14 60%, #050807 100%)',
    glowColor: 'rgba(239, 68, 68, 0.45)',
  },
  effect: 'snow',
  songs: [
    {
      id: 'noel-1',
      title: 'Jingle Bells',
      artist: 'Christmas Classics',
      src: 'events/noel/mp3/jingle_bells.mp3',
    },
    {
      id: 'noel-2',
      title: 'We Wish You a Merry Christmas',
      artist: 'Christmas Classics',
      src: 'events/noel/mp3/we_wish_you_a_merry_christmas.mp3',
    },
    {
      id: 'noel-3',
      title: 'Ông Già Noel',
      artist: 'Nhạc Thiếu Nhi',
      src: 'events/noel/mp3/ong_gia_noel.mp3',
    },
    {
      id: 'noel-4',
      title: 'Tiếng Chuông Ngân',
      artist: 'Nhạc Thiếu Nhi',
      src: 'events/noel/mp3/tieng_chuong_ngan.mp3',
    },
  ],
};
