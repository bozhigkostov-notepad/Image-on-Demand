import { MarketingMedium } from './types';

export const MARKETING_MEDIUMS: MarketingMedium[] = [
  {
    id: 'mug',
    name: 'Coffee Mug',
    description: 'A premium ceramic mug in a cozy cafe setting.',
    prompt: 'Place this exact product design naturally as a high-resolution printed logo on a clean white ceramic coffee mug. The mug is sitting on a polished oak table in a high-end, sunlit boutique cafe. Use professional commercial macro photography with soft bokeh.',
    icon: '☕'
  },
  {
    id: 'tshirt',
    name: 'T-Shirt',
    description: 'A high-quality cotton t-shirt worn by a model.',
    prompt: 'Print this product design perfectly onto the chest area of a high-quality, heavyweight cotton t-shirt. The t-shirt is being worn by a stylish urban model standing against a minimalist concrete architectural background. Studio lighting, high-fashion lookbook aesthetic.',
    icon: '👕'
  },
  {
    id: 'billboard',
    name: 'Billboard',
    description: 'A massive digital billboard in Times Square.',
    prompt: 'Feature this product prominently on a giant high-definition digital billboard in the heart of Times Square at twilight. The branding should be vibrant and sharp. Cinematic wide-angle photography capturing the city energy.',
    icon: '🏙️'
  },
  {
    id: 'poster',
    name: 'Bus Stop Poster',
    description: 'A vertical poster at a modern bus shelter.',
    prompt: 'Display this product as a high-end luxury advertisement poster inside a sleek, modern glass bus shelter at night. The poster is backlit, making the product colors pop against the urban street lights. Professional outdoor advertising shot.',
    icon: '🖼️'
  },
  {
    id: 'social',
    name: 'Instagram Story',
    description: 'A vertical aesthetic social media layout.',
    prompt: 'Create an aesthetic vertical Instagram story post featuring this product. The product is placed in a minimalist still-life arrangement with soft natural shadows, organic textures like linen, and elegant typography spacing. Influencer lifestyle aesthetic.',
    icon: '📱'
  },
  {
    id: 'packaging',
    name: 'Retail Box',
    description: 'Luxury retail packaging on a store shelf.',
    prompt: 'Visualize this product branding onto a premium matte-finish retail box. The box is displayed on a clean white shelf in a high-end modern minimalist retail store. Professional product packaging photography.',
    icon: '📦'
  },
  {
    id: 'laptop',
    name: 'Laptop Skin',
    description: 'A branded skin on a premium laptop.',
    prompt: 'Apply this product design as a sleek vinyl skin on the back cover of a modern silver laptop. The laptop is open on a clean desk in a minimalist workspace. Sharp details, professional tech photography.',
    icon: '💻'
  }
];

export const APP_TITLE = "MarketMorph AI";
export const MODEL_NAME = 'gemini-2.5-flash-image';