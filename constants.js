
import { GameCategory } from './types';

export const GAMES = [
  {
    id: '2048',
    title: '2048',
    thumbnail: 'https://picsum.photos/seed/2048/400/250',
    description: 'Join the numbers and get to the 2048 tile!',
    category: GameCategory.PUZZLE,
    iframeUrl: 'https://play2048.co/'
  },
  {
    id: 'hextris',
    title: 'Hextris',
    thumbnail: 'https://picsum.photos/seed/hextris/400/250',
    description: 'Fast-paced puzzle game inspired by Tetris.',
    category: GameCategory.ARCADE,
    iframeUrl: 'https://hextris.io/'
  },
  {
    id: 'pacman',
    title: 'Pacman',
    thumbnail: 'https://picsum.photos/seed/pacman/400/250',
    description: 'The classic arcade game of munching dots.',
    category: GameCategory.ARCADE,
    iframeUrl: 'https://macek.github.io/google_pacman/'
  },
  {
    id: 'tower-game',
    title: 'Tower Game',
    thumbnail: 'https://picsum.photos/seed/tower/400/250',
    description: 'Build the tallest tower by stacking blocks.',
    category: GameCategory.ACTION,
    iframeUrl: 'https://www.towergame.app/'
  },
  {
    id: 'tetris',
    title: 'Tetris Classic',
    thumbnail: 'https://picsum.photos/seed/tetris/400/250',
    description: 'The world-famous block-stacking puzzle game.',
    category: GameCategory.PUZZLE,
    iframeUrl: 'https://chvin.github.io/react-tetris/'
  },
  {
    id: 'dino-run',
    title: 'Chrome Dino',
    thumbnail: 'https://picsum.photos/seed/dino/400/250',
    description: 'The famous offline dinosaur runner game.',
    category: GameCategory.ARCADE,
    iframeUrl: 'https://chromedino.com/'
  },
  {
    id: 'flappy-bird',
    title: 'Flappy Bird',
    thumbnail: 'https://picsum.photos/seed/flappy/400/250',
    description: 'Navigate the bird through the pipes.',
    category: GameCategory.ARCADE,
    iframeUrl: 'https://flappybird.io/'
  },
  {
    id: 'chess',
    title: 'Chess',
    thumbnail: 'https://picsum.photos/seed/chess/400/250',
    description: 'Master the board in this classic strategy game.',
    category: GameCategory.STRATEGY,
    iframeUrl: 'https://lichess.org/export/embed/6T2M3C1q?theme=auto&bg=auto'
  },
  {
    id: 'snake',
    title: 'Retro Snake',
    thumbnail: 'https://picsum.photos/seed/snake/400/250',
    description: 'Grow your snake as long as possible.',
    category: GameCategory.ARCADE,
    iframeUrl: 'https://patorjk.com/games/snake/'
  }
];
