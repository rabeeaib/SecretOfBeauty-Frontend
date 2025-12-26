// Makeup Products (IDs 1-10)
import LipstickRed from './assets/images/products/Lipstick-Red.jpg';
import LiquidFoundation from './assets/images/products/Liquid-Foundation.jpg';
import Eyeshadow from './assets/images/products/Eyeshadow.jpg';
import Mascara from './assets/images/products/Mascara.jpg';
import BlushPowder from './assets/images/products/Blush-Powder.jpg';
import Eyeliner from './assets/images/products/Eyeliner.jpg';
import LipGloss from './assets/images/products/Lip-Gloss.jpg';
import SettingSpray from './assets/images/products/Setting-Spray.jpg';
import Concealer from './assets/images/products/Concealer.jpg';
import Bronzer from './assets/images/products/Bronzer.jpg';

// Skincare Products (IDs 11-20)
import FaceCream from './assets/images/products/Face-Cream.jpg';
import GentleCleanser from './assets/images/products/Gentle-Cleanser.jpg';
import VitaminCSerum from './assets/images/products/Vitamin-C-Serum.jpg';
import NightRepairCream from './assets/images/products/Night-Repair-Cream.jpg';
import EyeCream from './assets/images/products/Eye-Cream.jpg';
import FacialToner from './assets/images/products/Facial-Toner.jpg';
import ExfoliatingScrub from './assets/images/products/Exfoliating-Scrub.jpg';
import FaceMask from './assets/images/products/Face-Mask.jpg';
import SunscreenSPF50 from './assets/images/products/Sunscreen-SPF-50.jpg';
import MicellarWater from './assets/images/products/Micellar-Water.jpg';

// Bodycare Products (IDs 21-30)
import BodyLotion from './assets/images/products/Body-Lotion.jpg';
import ShowerGel from './assets/images/products/Shower-Gel.jpg';
import BodyScrub from './assets/images/products/Body-Scrub.jpg';
import HandCream from './assets/images/products/Hand-Cream.jpg';
import BodyOil from './assets/images/products/Body-Oil.jpg';
import BathSalts from './assets/images/products/Bath-Salts.jpg';
import Deodorant from './assets/images/products/Deodorant.jpg';
import BodyButter from './assets/images/products/Body-Butter.jpg';
import FootCream from './assets/images/products/Foot-Cream.jpg';
import BodyWash from './assets/images/products/Body-Wash.jpg';

export const products = [
  // Makeup Products
  {
    id: 1,
    name: 'Matte Lipstick - Red Velvet',
    category: 'makeup',
    price: 24.99,
    image: LipstickRed,
    stock: 15
  },
  {
    id: 2,
    name: 'Liquid Foundation - Natural Beige',
    category: 'makeup',
    price: 35.99,
    image: LiquidFoundation,
    stock: 20
  },
  {
    id: 3,
    name: 'Eyeshadow Palette - Nude Shades',
    category: 'makeup',
    price: 45,
    image: Eyeshadow,
    stock: 12
  },
  {
    id: 4,
    name: 'Mascara - Volume & Length',
    category: 'makeup',
    price: 18.5,
    image: Mascara,
    stock: 30
  },
  {
    id: 5,
    name: 'Blush Powder - Pink Glow',
    category: 'makeup',
    price: 22,
    image: BlushPowder,
    stock: 25
  },
  {
    id: 6,
    name: 'Eyeliner Pencil - Black',
    category: 'makeup',
    price: 12.99,
    image: Eyeliner,
    stock: 40
  },
  {
    id: 7,
    name: 'Lip Gloss - Shimmer Pink',
    category: 'makeup',
    price: 15.99,
    image: LipGloss,
    stock: 18
  },
  {
    id: 8,
    name: 'Setting Spray - Long Lasting',
    category: 'makeup',
    price: 28,
    image: SettingSpray,
    stock: 22
  },
  {
    id: 9,
    name: 'Concealer - Light Coverage',
    category: 'makeup',
    price: 19.99,
    image: Concealer,
    stock: 28
  },
  {
    id: 10,
    name: 'Bronzer - Sun Kissed',
    category: 'makeup',
    price: 26.5,
    image: Bronzer,
    stock: 16
  },
  // Skincare Products
  {
    id: 11,
    name: 'Hydrating Face Cream',
    category: 'skincare',
    price: 28.5,
    image: FaceCream,
    stock: 24
  },
  {
    id: 12,
    name: 'Gentle Cleanser',
    category: 'skincare',
    price: 19.99,
    image: GentleCleanser,
    stock: 30
  },
  {
    id: 13,
    name: 'Vitamin C Serum',
    category: 'skincare',
    price: 42,
    image: VitaminCSerum,
    stock: 18
  },
  {
    id: 14,
    name: 'Night Repair Cream',
    category: 'skincare',
    price: 38.99,
    image: NightRepairCream,
    stock: 20
  },
  {
    id: 15,
    name: 'Eye Cream - Anti-Aging',
    category: 'skincare',
    price: 32.5,
    image: EyeCream,
    stock: 22
  },
  {
    id: 16,
    name: 'Facial Toner',
    category: 'skincare',
    price: 16.99,
    image: FacialToner,
    stock: 35
  },
  {
    id: 17,
    name: 'Exfoliating Scrub',
    category: 'skincare',
    price: 21.99,
    image: ExfoliatingScrub,
    stock: 28
  },
  {
    id: 18,
    name: 'Face Mask - Clay',
    category: 'skincare',
    price: 14.5,
    image: FaceMask,
    stock: 40
  },
  {
    id: 19,
    name: 'Sunscreen SPF 50',
    category: 'skincare',
    price: 24.99,
    image: SunscreenSPF50,
    stock: 32
  },
  {
    id: 20,
    name: 'Micellar Water',
    category: 'skincare',
    price: 13.99,
    image: MicellarWater,
    stock: 45
  },
  // Bodycare Products
  {
    id: 21,
    name: 'Body Lotion - Shea Butter',
    category: 'bodycare',
    price: 18.99,
    image: BodyLotion,
    stock: 30
  },
  {
    id: 22,
    name: 'Shower Gel - Vanilla',
    category: 'bodycare',
    price: 16.5,
    image: ShowerGel,
    stock: 25
  },
  {
    id: 23,
    name: 'Body Scrub - Coffee',
    category: 'bodycare',
    price: 24,
    image: BodyScrub,
    stock: 20
  },
  {
    id: 24,
    name: 'Hand Cream - Rose',
    category: 'bodycare',
    price: 12.99,
    image: HandCream,
    stock: 40
  },
  {
    id: 25,
    name: 'Body Oil - Coconut',
    category: 'bodycare',
    price: 22.5,
    image: BodyOil,
    stock: 18
  },
  {
    id: 26,
    name: 'Bath Salts - Lavender',
    category: 'bodycare',
    price: 15.99,
    image: BathSalts,
    stock: 35
  },
  {
    id: 27,
    name: 'Deodorant - Natural',
    category: 'bodycare',
    price: 9.99,
    image: Deodorant,
    stock: 50
  },
  {
    id: 28,
    name: 'Body Butter - Mango',
    category: 'bodycare',
    price: 20.99,
    image: BodyButter,
    stock: 22
  },
  {
    id: 29,
    name: 'Foot Cream - Mint',
    category: 'bodycare',
    price: 14.99,
    image: FootCream,
    stock: 28
  },
  {
    id: 30,
    name: 'Body Wash - Citrus',
    category: 'bodycare',
    price: 17.5,
    image: BodyWash,
    stock: 32
  }
];