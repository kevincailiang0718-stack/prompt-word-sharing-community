import { Post, User } from './types';

export const CURRENT_USER: User = {
  id: 'a1',
  name: '创意无限',
  avatar: 'https://picsum.photos/seed/user1/100/100',
  location: 'Shanghai, China',
  bio: 'AI 艺术创作者 | 专注于 Midjourney & Stable Diffusion | 探索赛博朋克与国风的融合。\n热爱分享提示词，希望能给你的创作带来灵感 ✨'
};

export const ACCESS_CODE = '8888';

export const PRESET_TAGS = [
  'Cyberpunk', 'Anime', 'Realistic', 'Portrait', 'Landscape',
  'Sci-Fi', '3D Render', 'Watercolor', 'Oil Painting',
  'Architecture', 'Character Design', 'Fantasy', 
  'Surrealism', 'Minimalist', '8k', 'Masterpiece',
  'Dark', 'Vibrant', 'Retro', 'Concept Art',
  'Studio Ghibli', 'Pixel Art', 'Impressionism'
];

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: '霓虹赛博猫',
    imageUrl: 'https://picsum.photos/seed/neoncat/600/800',
    gallery: [
      'https://picsum.photos/seed/neoncat/600/800',
      'https://picsum.photos/seed/neoncat2/600/600',
      'https://picsum.photos/seed/neoncat3/800/600'
    ],
    prompt: 'A futuristic cat with neon glowing armor, cyberpunk city background, raining, highly detailed, 8k resolution, cinematic lighting --ar 3:4',
    tool: 'Midjourney',
    model: 'v6.0',
    tags: ['Cyberpunk', 'Cat', 'Sci-Fi', 'Neon'],
    author: { id: 'a1', name: '创意无限', avatar: 'https://picsum.photos/seed/user1/100/100' }, // Updated to match CURRENT_USER
    likes: 1240,
    views: 5300,
    createdAt: '2023-10-24',
    comments: [
      {
        id: 'c1',
        user: { id: 'u2', name: 'DesignMaster', avatar: 'https://picsum.photos/seed/u2/100/100' },
        content: '这个光影效果太棒了！请问用了什么具体的 prompt 词来控制反射？',
        createdAt: '2小时前'
      },
      {
        id: 'c2',
        user: { id: 'u3', name: 'AI小白', avatar: 'https://picsum.photos/seed/u3/100/100' },
        content: '猫咪的眼神好犀利，收藏了！',
        createdAt: '5小时前'
      }
    ]
  },
  {
    id: '2',
    title: '宁静的森林小屋',
    imageUrl: 'https://picsum.photos/seed/forest/800/600',
    gallery: [
        'https://picsum.photos/seed/forest/800/600',
        'https://picsum.photos/seed/forest_detail/600/600'
    ],
    prompt: 'A cozy wooden cabin in a dense misty forest, sunlight filtering through trees, studio ghibli style, peaceful atmosphere',
    tool: 'Stable Diffusion',
    model: 'XL 1.0',
    tags: ['Landscape', 'Nature', 'Cozy', 'Anime Style'],
    author: { id: 'a2', name: '森之灵', avatar: 'https://picsum.photos/seed/a2/100/100' },
    likes: 856,
    views: 2100,
    createdAt: '2023-10-23',
    comments: [
       {
        id: 'c3',
        user: { id: 'u4', name: 'GhibliFan', avatar: 'https://picsum.photos/seed/u4/100/100' },
        content: '宫崎骏风格拿捏得很到位啊，很有意境。',
        createdAt: '1天前'
      }
    ]
  },
  {
    id: '3',
    title: '机械少女肖像',
    imageUrl: 'https://picsum.photos/seed/robotgirl/600/600',
    prompt: 'Portrait of a female android, porcelain skin with exposed mechanical parts, intricate gears, soft studio lighting, pastel colors',
    tool: 'Flux',
    tags: ['Portrait', 'Sci-Fi', 'Robot', 'Pastel'],
    author: { id: 'a3', name: 'TechDreamer', avatar: 'https://picsum.photos/seed/a3/100/100' },
    likes: 2300,
    views: 10500,
    createdAt: '2023-10-22',
    comments: []
  },
  {
    id: '4',
    title: '太空宇航员',
    imageUrl: 'https://picsum.photos/seed/space/700/1000',
    prompt: 'Astronaut floating in deep space, colorful nebula background, reflection in helmet visor, photorealistic, wide angle',
    tool: 'DALL-E 3',
    tags: ['Space', 'Astronaut', 'Realistic'],
    author: { id: 'a1', name: '创意无限', avatar: 'https://picsum.photos/seed/user1/100/100' }, // Updated to match CURRENT_USER
    likes: 543,
    views: 1200,
    createdAt: '2023-10-21',
    comments: []
  },
  {
    id: '5',
    title: '水彩古镇',
    imageUrl: 'https://picsum.photos/seed/town/800/500',
    prompt: 'Ancient chinese water town, watercolor style, wet on wet technique, traditional architecture, boats on river, misty morning',
    tool: 'NijiJourney',
    tags: ['Watercolor', 'Architecture', 'Traditional', 'China'],
    author: { id: 'a4', name: '墨客', avatar: 'https://picsum.photos/seed/a4/100/100' },
    likes: 1500,
    views: 4000,
    createdAt: '2023-10-20',
    comments: []
  },
  {
    id: '6',
    title: '极简几何建筑',
    imageUrl: 'https://picsum.photos/seed/arch/600/900',
    prompt: 'Minimalist architecture photography, concrete walls, dramatic shadows, blue sky, geometric shapes, high contrast',
    tool: 'Midjourney',
    model: 'v5.2',
    tags: ['Architecture', 'Minimalist', 'Abstract'],
    author: { id: 'a5', name: 'LessIsMore', avatar: 'https://picsum.photos/seed/a5/100/100' },
    likes: 890,
    views: 3200,
    createdAt: '2023-10-19',
    comments: []
  },
  {
    id: '7',
    title: '复古蒸汽波',
    imageUrl: 'https://picsum.photos/seed/vapor/800/800',
    prompt: 'Vaporwave style, 80s retro aesthetics, statue of david, palm trees, glitch effect, pink and purple gradient, vhs style',
    tool: 'Stable Diffusion',
    tags: ['Retro', 'Surrealism', 'Vibrant'],
    author: { id: 'a1', name: '创意无限', avatar: 'https://picsum.photos/seed/user1/100/100' },
    likes: 210,
    views: 800,
    createdAt: '2023-10-18',
    comments: []
  },
  {
    id: '8',
    title: '深海巨兽',
    imageUrl: 'https://picsum.photos/seed/monster/900/600',
    prompt: 'Gigantic sea monster rising from the ocean, dark stormy night, tiny ship in foreground, epic scale, thalassophobia, cinematic composition',
    tool: 'Midjourney',
    tags: ['Fantasy', 'Dark', 'Concept Art'],
    author: { id: 'a6', name: 'DeepBlue', avatar: 'https://picsum.photos/seed/a6/100/100' },
    likes: 3400,
    views: 15000,
    createdAt: '2023-10-17',
    comments: []
  },
  {
    id: '9',
    title: '等距视角房间',
    imageUrl: 'https://picsum.photos/seed/iso/600/600',
    prompt: 'Isometric view of a gamer room, neon lights, pc setup, posters, cozy atmosphere, 3d render, blender style, cute',
    tool: 'DALL-E 3',
    tags: ['3D Render', 'Cozy', 'Interior'],
    author: { id: 'a2', name: '森之灵', avatar: 'https://picsum.photos/seed/a2/100/100' },
    likes: 1100,
    views: 4500,
    createdAt: '2023-10-16',
    comments: []
  },
  {
    id: '10',
    title: '印象派花田',
    imageUrl: 'https://picsum.photos/seed/flower/700/500',
    prompt: 'Field of sunflowers, oil painting, impressionism, Monet style, thick brushstrokes, vibrant yellow and blue sky',
    tool: 'Midjourney',
    tags: ['Oil Painting', 'Impressionism', 'Nature'],
    author: { id: 'a4', name: '墨客', avatar: 'https://picsum.photos/seed/a4/100/100' },
    likes: 670,
    views: 1800,
    createdAt: '2023-10-15',
    comments: []
  },
  {
    id: '11',
    title: '未来战士',
    imageUrl: 'https://picsum.photos/seed/soldier/600/850',
    prompt: 'Futuristic soldier, heavy exoskeleton armor, battle worn, desert storm background, dust and particles, realistic texture, 8k',
    tool: 'Stable Diffusion',
    tags: ['Sci-Fi', 'Character Design', 'Realistic'],
    author: { id: 'a3', name: 'TechDreamer', avatar: 'https://picsum.photos/seed/a3/100/100' },
    likes: 920,
    views: 3000,
    createdAt: '2023-10-14',
    comments: []
  },
  {
    id: '12',
    title: '像素风城市',
    imageUrl: 'https://picsum.photos/seed/pixel/800/400',
    prompt: 'Cyberpunk city street at night, pixel art style, 16-bit, neon signs, rain reflections, animated movie vibe',
    tool: 'Midjourney',
    tags: ['Pixel Art', 'Cyberpunk', 'City'],
    author: { id: 'a7', name: 'PixelMaster', avatar: 'https://picsum.photos/seed/a7/100/100' },
    likes: 1500,
    views: 6000,
    createdAt: '2023-10-13',
    comments: []
  },
  {
    id: '13',
    title: '极光下的雪山',
    imageUrl: 'https://picsum.photos/seed/snow/700/700',
    prompt: 'Snowy mountains under northern lights, starry night sky, reflection in frozen lake, long exposure photography, majestic',
    tool: 'Flux',
    tags: ['Landscape', 'Nature', 'Photography'],
    author: { id: 'a5', name: 'LessIsMore', avatar: 'https://picsum.photos/seed/a5/100/100' },
    likes: 2100,
    views: 8900,
    createdAt: '2023-10-12',
    comments: []
  },
  {
    id: '14',
    title: '糖果色人像',
    imageUrl: 'https://picsum.photos/seed/candy/600/750',
    prompt: 'Fashion portrait, pop art style, candy colors, pink and teal, studio lighting, high fashion makeup, bubblegum',
    tool: 'Midjourney',
    tags: ['Portrait', 'Fashion', 'Vibrant'],
    author: { id: 'a1', name: '创意无限', avatar: 'https://picsum.photos/seed/user1/100/100' },
    likes: 450,
    views: 1200,
    createdAt: '2023-10-11',
    comments: []
  },
  {
    id: '15',
    title: '暗黑幻想骑士',
    imageUrl: 'https://picsum.photos/seed/knight/650/900',
    prompt: 'Dark fantasy knight, souls-like atmosphere, foggy swamp, rusted armor, glowing red eyes, ominous, detailed texture',
    tool: 'Stable Diffusion',
    tags: ['Dark', 'Fantasy', 'Character Design'],
    author: { id: 'a6', name: 'DeepBlue', avatar: 'https://picsum.photos/seed/a6/100/100' },
    likes: 1800,
    views: 5600,
    createdAt: '2023-10-10',
    comments: []
  },
  {
    id: '16',
    title: '治愈系插画',
    imageUrl: 'https://picsum.photos/seed/cute/600/600',
    prompt: 'Cute fluffy animal having tea party, pastel colors, children book illustration style, soft edges, whimsical',
    tool: 'NijiJourney',
    tags: ['Anime', 'Cute', 'Illustration'],
    author: { id: 'a2', name: '森之灵', avatar: 'https://picsum.photos/seed/a2/100/100' },
    likes: 3000,
    views: 11000,
    createdAt: '2023-10-09',
    comments: []
  },
  {
    id: '17',
    title: '超现实主义梦境',
    imageUrl: 'https://picsum.photos/seed/dream/800/550',
    prompt: 'Surreal landscape, clocks melting, floating islands, clouds made of cotton candy, dali style, weird and wonderful',
    tool: 'DALL-E 3',
    tags: ['Surrealism', 'Abstract', 'Fantasy'],
    author: { id: 'a8', name: 'DreamWeaver', avatar: 'https://picsum.photos/seed/a8/100/100' },
    likes: 980,
    views: 4100,
    createdAt: '2023-10-08',
    comments: []
  },
  {
    id: '18',
    title: '微距昆虫摄影',
    imageUrl: 'https://picsum.photos/seed/insect/600/600',
    prompt: 'Macro photography of a mechanical bee, intricate gears and circuits, depth of field, realistic, golden sunlight',
    tool: 'Midjourney',
    tags: ['Sci-Fi', 'Macro', 'Realistic'],
    author: { id: 'a3', name: 'TechDreamer', avatar: 'https://picsum.photos/seed/a3/100/100' },
    likes: 1300,
    views: 5200,
    createdAt: '2023-10-07',
    comments: []
  },
  {
    id: '19',
    title: '古典中式园林',
    imageUrl: 'https://picsum.photos/seed/garden/900/500',
    prompt: 'Traditional Chinese garden, pavilion, pond with koi fish, willow trees, ink wash painting style, elegant, serene',
    tool: 'Midjourney',
    tags: ['Architecture', 'Traditional', 'China'],
    author: { id: 'a4', name: '墨客', avatar: 'https://picsum.photos/seed/a4/100/100' },
    likes: 2500,
    views: 9000,
    createdAt: '2023-10-06',
    comments: []
  },
  {
    id: '20',
    title: '赛博朋克摩托',
    imageUrl: 'https://picsum.photos/seed/bike/700/500',
    prompt: 'Futuristic motorcycle, akira style, red and black, motion blur, city lights in background, anime aesthetic',
    tool: 'NijiJourney',
    tags: ['Cyberpunk', 'Anime', 'Vehicle'],
    author: { id: 'a1', name: '创意无限', avatar: 'https://picsum.photos/seed/user1/100/100' },
    likes: 1600,
    views: 7200,
    createdAt: '2023-10-05',
    comments: []
  }
];