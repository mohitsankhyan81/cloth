import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  X,
  Check,
  Sparkles,
  Rotate3d,
  ArrowUpRight,
  SlidersHorizontal,
  ShieldCheck
} from 'lucide-react';

// ============================================================================
// 1. STUDIO DYE PALETTE (Noir, Crimson, White & Mineral Atelier Pigments)
// ============================================================================
const STUDIO_DYE_SWATCHES = [
  {
    id: 'natural-editorial',
    name: 'Original Studio Tone',
    code: 'RAW-00',
    swatchHex: '#FFFFFF',
    tintHex: 'transparent',
    hueRotate: 0,
    saturate: 1,
    brightness: 1,
    opacity: 0
  },
  {
    id: 'crimson-noir',
    name: 'Atelier Crimson',
    code: 'DYE-01',
    swatchHex: '#DC2626',
    tintHex: '#DC2626',
    hueRotate: -12,
    saturate: 1.28,
    brightness: 0.96,
    opacity: 0.68
  },
  {
    id: 'obsidian-noir',
    name: 'Obsidian Noir',
    code: 'DYE-02',
    swatchHex: '#18181B',
    tintHex: '#18181B',
    hueRotate: 0,
    saturate: 0.22,
    brightness: 0.72,
    opacity: 0.78
  },
  {
    id: 'alabaster-chalk',
    name: 'Alabaster White',
    code: 'DYE-03',
    swatchHex: '#F4F4F5',
    tintHex: '#F4F4F5',
    hueRotate: 0,
    saturate: 0.35,
    brightness: 1.12,
    opacity: 0.62
  },
  {
    id: 'sage-moss',
    name: 'Sage Moss',
    code: 'DYE-04',
    swatchHex: '#6F826A',
    tintHex: '#687D63',
    hueRotate: 65,
    saturate: 1.05,
    brightness: 0.96,
    opacity: 0.65
  },
  {
    id: 'slate-petrol',
    name: 'Slate Petrol',
    code: 'DYE-05',
    swatchHex: '#3B5962',
    tintHex: '#3B5962',
    hueRotate: 165,
    saturate: 1.08,
    brightness: 0.94,
    opacity: 0.68
  },
  {
    id: 'ochre-sand',
    name: 'Ochre Sand',
    code: 'DYE-06',
    swatchHex: '#B98B4E',
    tintHex: '#B98B4E',
    hueRotate: 28,
    saturate: 1.12,
    brightness: 1.0,
    opacity: 0.62
  }
];

// ============================================================================
// 2. CURATED CAST & REALISTIC STUDIO FASHION LOOKS
// ============================================================================
const CAST_LOOKS = [
  {
    id: 'kaki',
    code: '01 / 05',
    name: 'KAKI',
    capsule: 'PIT LANE CAPSULE',
    episode: 'EP. 01 — URBAN UTILITY',
    tagline: 'Structured outerwear, heavy cotton twill, effortless drape.',
    moodTags: ['Structured', 'Heavyweight', 'Architectural'],
    specs: {
      fabric: '100% Brushed Japanese Cotton Twill',
      modelHeight: '1.84 m • Wearing Size L'
    },
    heroImage:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=90',
    avatarImage:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=240&q=90',
    pieces: [
      {
        id: 'kaki-jacket',
        category: 'OUTERWEAR',
        name: 'Pit-Lane Structured Bomber',
        material: '460 GSM Cotton Canvas',
        price: 12499,
        image:
          'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'kaki-knit',
        category: 'LAYERING',
        name: 'Ribbed Merino Crewneck',
        material: 'Fine Australian Merino',
        price: 6899,
        image:
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'kaki-trouser',
        category: 'TROUSERS',
        name: 'Pleated Utility Cargo Pant',
        material: 'Enzyme-Washed Twill',
        price: 8499,
        image:
          'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=700&q=90'
      }
    ]
  },
  {
    id: 'fuji',
    code: '02 / 05',
    name: 'FUJI',
    capsule: 'QUIET HOURS CAPSULE',
    episode: 'EP. 02 — SOFT TAILORING',
    tagline: 'Soft spoken. Never unheard. Tactile knitwear & fluid pleats.',
    moodTags: ['Soft Knit', 'Fluid', 'Serene'],
    specs: {
      fabric: '70% Virgin Wool, 30% Mulberry Silk',
      modelHeight: '1.72 m • Wearing Size M'
    },
    heroImage:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=90',
    avatarImage:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=240&q=90',
    pieces: [
      {
        id: 'fuji-coat',
        category: 'OUTERWEAR',
        name: 'Alabaster Draped Trench Coat',
        material: 'Double-Faced Wool Blend',
        price: 16999,
        image:
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'fuji-blouse',
        category: 'SHIRTING',
        name: 'Raw Silk Relaxed Tunic',
        material: '19-Momme Mulberry Silk',
        price: 7499,
        image:
          'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'fuji-skirt',
        category: 'BOTTOMS',
        name: 'Knife-Pleat Atelier Trousers',
        material: 'Italian Wool Crepe',
        price: 9299,
        image:
          'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=90'
      }
    ]
  },
  {
    id: 'asagi',
    code: '03 / 05',
    name: 'ASAGI',
    capsule: 'LOW TIDE CAPSULE',
    episode: 'EP. 03 — COASTAL MONOLITH',
    tagline: 'Weather-resistant poplin and relaxed architectural volume.',
    moodTags: ['Weatherproof', 'Relaxed', 'Organic'],
    specs: {
      fabric: 'Organic Waxed Cotton & Linen Weave',
      modelHeight: '1.81 m • Wearing Size L'
    },
    heroImage:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=90',
    avatarImage:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=240&q=90',
    pieces: [
      {
        id: 'asagi-parka',
        category: 'OUTERWEAR',
        name: 'Low-Tide Oversized Field Jacket',
        material: 'Water-Repellent Cotton Poplin',
        price: 13899,
        image:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'asagi-tee',
        category: 'ESSENTIALS',
        name: 'Heavyweight Boxy Jersey Tee',
        material: '300 GSM Combed Cotton',
        price: 4299,
        image:
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'asagi-pant',
        category: 'TROUSERS',
        name: 'Drawstring Parachute Trouser',
        material: 'Crisp Cotton-Nylon Blend',
        price: 8999,
        image:
          'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=600&q=90'
      }
    ]
  },
  {
    id: 'akane',
    code: '04 / 05',
    name: 'AKANE',
    capsule: 'ENCORE CAPSULE',
    episode: 'EP. 04 — CRIMSON TAILORING',
    tagline: 'Sharp lapels, sculpted waistlines, quiet evening authority.',
    moodTags: ['Tailored', 'Sculpted', 'Refined'],
    specs: {
      fabric: 'Virgin Worsted Wool & Cupro Lining',
      modelHeight: '1.76 m • Wearing Size S'
    },
    heroImage:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=90',
    avatarImage:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=240&q=90',
    pieces: [
      {
        id: 'akane-blazer',
        category: 'SUITING',
        name: 'Encore Double-Breasted Blazer',
        material: 'Italian Worsted Wool',
        price: 15499,
        image:
          'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'akane-trouser',
        category: 'TROUSERS',
        name: 'Wide-Leg Tailored Suit Trouser',
        material: 'Fluid Wool Gabardine',
        price: 9499,
        image:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'akane-bag',
        category: 'LEATHER GOODS',
        name: 'Structured Saddle Crossbody',
        material: 'Full-Grain Vegetable Leather',
        price: 11299,
        image:
          'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=90'
      }
    ]
  },
  {
    id: 'ren',
    code: '05 / 05',
    name: 'REN',
    capsule: 'MONOLITH CAPSULE',
    episode: 'EP. 05 — STUDIO MINIMAL',
    tagline: 'Monochromatic layers built for permanence across seasons.',
    moodTags: ['Minimal', 'Timeless', 'Layered'],
    specs: {
      fabric: 'Cashmere-Blend Fleece & Raw Denim',
      modelHeight: '1.79 m • Wearing Size M'
    },
    heroImage:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=90',
    avatarImage:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=240&q=90',
    pieces: [
      {
        id: 'ren-coat',
        category: 'OUTERWEAR',
        name: 'Atelier Oversized Wool Overcoat',
        material: '580 GSM Melton Wool',
        price: 18499,
        image:
          'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'ren-hoodie',
        category: 'KNITWEAR',
        name: 'Loopback Studio Pullover',
        material: '480 GSM Organic French Terry',
        price: 7899,
        image:
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=90'
      },
      {
        id: 'ren-denim',
        category: 'DENIM',
        name: 'Selvedge Straight Studio Jean',
        material: '14oz Japanese Raw Denim',
        price: 9799,
        image:
          'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=600&q=90'
      }
    ]
  }
];

const EDITORIAL_SHOWCASE_ITEMS = [
  {
    title: 'The Soft Tailoring Edit',
    badge: 'NEW SEASON',
    lookIndex: 1,
    pieceId: 'fuji-coat',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=90'
  },
  {
    title: 'Quiet Noir Luxury',
    badge: 'ATELIER',
    lookIndex: 3,
    pieceId: 'akane-blazer',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=90'
  },
  {
    title: 'The Crimson & Leather Edit',
    badge: 'LIMITED',
    lookIndex: 3,
    pieceId: 'akane-bag',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=90'
  }
];

const NEW_ARRIVAL_ITEMS = [
  {
    title: 'The Everyday Layer',
    subtitle: 'Merino Studio Knit',
    price: 6899,
    lookIndex: 0,
    pieceId: 'kaki-knit',
    image:
      'https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=1000&q=90'
  },
  {
    title: 'The Modern Classic',
    subtitle: 'Pleated Utility Trouser',
    price: 8499,
    lookIndex: 0,
    pieceId: 'kaki-trouser',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=90'
  },
  {
    title: 'The Weekend Coat',
    subtitle: 'Alabaster Draped Trench',
    price: 12499,
    lookIndex: 1,
    pieceId: 'fuji-coat',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=90'
  }
];

// ============================================================================
// 3. CUSTOM CSS KEYFRAMES & RESPONSIVE MEDIA QUERIES (Noir, Crimson & White)
// ============================================================================
const EditorialStudioStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

    :root {
      --koma-noir: #0F0F10;
      --koma-crimson: #DC2626;
      --koma-white: #FFFFFF;
      --koma-ivory: #F8F7F4;
      --stage-perspective: 1450px;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--koma-ivory);
      color: var(--koma-noir);
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    .font-serif-editorial {
      font-family: 'Cormorant Garamond', Georgia, serif;
    }

    .studio-grain {
      background-image: radial-gradient(rgba(15, 15, 16, 0.04) 1px, transparent 0);
      background-size: 24px 24px;
    }

    .perspective-stage {
      perspective: var(--stage-perspective);
      transform-style: preserve-3d;
    }

    .preserve-3d {
      transform-style: preserve-3d;
    }

    /* Garment-Focused Liquid-Dye Radial Ripple */
    @keyframes liquidDyeWash {
      0% {
        clip-path: circle(0% at var(--dye-x, 50%) var(--dye-y, 58%));
      }
      100% {
        clip-path: circle(140% at var(--dye-x, 50%) var(--dye-y, 58%));
      }
    }

    .animate-liquid-dye-wash {
      animation: liquidDyeWash 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    /* Gentle Studio Cloth Breathing Motion */
    @keyframes gentleBreathe {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
    }

    .animate-gentle-breathe {
      animation: gentleBreathe 5.5s ease-in-out infinite;
    }

    /* 3D Garment Inspection Chamber Unfold */
    @keyframes chamberUnfold3D {
      0% {
        opacity: 0;
        transform: perspective(1500px) scale(0.76) rotateX(22deg) rotateY(-24deg) translateY(36px);
      }
      60% {
        opacity: 1;
        transform: perspective(1500px) scale(1.02) rotateX(-2deg) rotateY(4deg) translateY(-4px);
      }
      100% {
        opacity: 1;
        transform: perspective(1500px) scale(1) rotateX(0deg) rotateY(0deg) translateY(0px);
      }
    }

    .animate-chamber-unfold {
      animation: chamberUnfold3D 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    /* Continuous 360 Studio Turntable for Cloth Inspection Modal */
    @keyframes clothTurntableSpin {
      0% { transform: rotateY(-18deg) rotateX(2deg); }
      50% { transform: rotateY(18deg) rotateX(-2deg); }
      100% { transform: rotateY(-18deg) rotateX(2deg); }
    }

    .animate-cloth-turntable {
      animation: clothTurntableSpin 7s ease-in-out infinite;
    }

    /* Interactive 3D Cloth Card Hover */
    .koma-3d-cloth-card {
      transform-style: preserve-3d;
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.55s ease;
    }

    .koma-3d-cloth-card:hover {
      transform: perspective(1100px) rotateX(4deg) rotateY(-4deg) translateY(-8px) scale(1.015);
      box-shadow: 0 26px 50px rgba(15, 15, 16, 0.16);
    }

    /* Scroll Reveal Motion */
    [data-reveal] {
      opacity: 0;
      transform: translate3d(0, 26px, 0) scale(0.985);
      transition:
        opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms),
        transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms);
    }

    [data-reveal].is-revealed {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }

    /* Signature 3D Luxury Tote Bag ("THELA") Rise & Weight Spring */
    @keyframes thelaRiseAndCatch {
      0% {
        transform: translateY(150px) scale(0.76) rotateX(24deg);
        opacity: 0;
      }
      22% {
        transform: translateY(0px) scale(1.03) rotateX(0deg);
        opacity: 1;
      }
      72% {
        transform: translateY(0px) scale(1) rotateX(0deg);
        opacity: 1;
      }
      81% {
        transform: translateY(10px) scale(1.08, 0.92) rotateZ(-2.5deg);
        opacity: 1;
      }
      90% {
        transform: translateY(-4px) scale(0.97, 1.03) rotateZ(1.5deg);
        opacity: 1;
      }
      100% {
        transform: translateY(0px) scale(1) rotateZ(0deg);
        opacity: 1;
      }
    }

    .animate-thela-stage {
      animation: thelaRiseAndCatch 1.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    @keyframes thelaFlapHinge {
      0%, 14% { transform: rotateX(0deg); }
      28%, 74% { transform: rotateX(-52deg); }
      86%, 100% { transform: rotateX(0deg); }
    }

    .animate-thela-flap {
      transform-origin: bottom center;
      animation: thelaFlapHinge 1.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    @keyframes garmentArcFlight {
      0% {
        left: var(--start-x);
        top: var(--start-y);
        transform: translate(-50%, -50%) scale(0.95) rotateY(0deg) rotateZ(0deg);
        opacity: 1;
      }
      38% {
        left: calc((var(--start-x) + var(--end-x)) * 0.48);
        top: calc(min(var(--start-y), var(--end-y)) - 135px);
        transform: translate(-50%, -50%) scale(0.68) rotateY(180deg) rotateZ(-14deg);
        opacity: 1;
      }
      74% {
        left: var(--end-x);
        top: calc(var(--end-y) - 24px);
        transform: translate(-50%, -50%) scale(0.36) rotateY(360deg) rotateZ(8deg);
        opacity: 1;
      }
      86% {
        left: var(--end-x);
        top: calc(var(--end-y) + 20px);
        transform: translate(-50%, -50%) scale(0.14) rotateY(400deg) rotateZ(0deg);
        opacity: 0;
      }
      100% {
        left: var(--end-x);
        top: calc(var(--end-y) + 20px);
        transform: translate(-50%, -50%) scale(0) rotateY(400deg);
        opacity: 0;
      }
    }

    .animate-garment-flight {
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      animation: garmentArcFlight 1.2s cubic-bezier(0.32, 1.25, 0.64, 1) forwards;
    }

    @keyframes editorialRise {
      from { opacity: 0; transform: translate3d(0, 22px, 0); }
      to { opacity: 1; transform: translate3d(0, 0, 0); }
    }

    .page-enter {
      animation: editorialRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .atelier-link {
      position: relative;
    }
    .atelier-link::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -4px;
      width: 100%;
      height: 1.5px;
      background: #DC2626;
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.35s ease;
    }
    .atelier-link:hover::after {
      transform: scaleX(1);
      transform-origin: left;
    }

    /* Responsive Breakpoint Media Queries */
    @media (max-width: 639px) {
      :root { --stage-perspective: 950px; }
    }
    @media (min-width: 640px) and (max-width: 1023px) {
      :root { --stage-perspective: 1250px; }
    }
    @media (min-width: 1024px) {
      :root { --stage-perspective: 1550px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `}</style>
);

// ============================================================================
// 4. SCROLL REVEAL HOOK
// ============================================================================
const useScrollReveal = (dependencyKey) => {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [dependencyKey]);
};

// ============================================================================
// 5. GARMENT-ISOLATED LIQUID-DYE COMPOSITOR (Never tints photo frames/walls)
// ============================================================================
const RealisticDyeLookCanvas = ({
  imageUrl,
  altText,
  activeDye,
  className = ''
}) => {
  const [prevDye, setPrevDye] = useState(activeDye);
  const [rippleKey, setRippleKey] = useState(0);
  const [origin, setOrigin] = useState({ x: '50%', y: '58%' });

  useEffect(() => {
    if (activeDye.id !== prevDye.id) {
      setOrigin({
        x: `${40 + Math.random() * 20}%`,
        y: `${48 + Math.random() * 20}%`
      });
      setRippleKey((k) => k + 1);
      const timer = setTimeout(() => {
        setPrevDye(activeDye);
      }, 820);
      return () => clearTimeout(timer);
    }
  }, [activeDye, prevDye]);

  // Torso & Garment Silhouette Mask so background studio walls & face stay natural
  const garmentIsolationMask =
    'radial-gradient(ellipse 46% 52% at 50% 62%, #000 44%, rgba(0,0,0,0.42) 68%, transparent 88%)';

  const getGarmentFilter = (dye) => {
    if (!dye || dye.id === 'natural-editorial') return 'none';
    return `hue-rotate(${dye.hueRotate || 0}deg) saturate(${dye.saturate || 1}) brightness(${dye.brightness || 1})`;
  };

  return (
    <div className={`relative overflow-hidden select-none bg-[#18181B] ${className}`}>
      {/* Base Studio Editorial Photograph (Clean, untinted frame & studio wall) */}
      <img
        src={imageUrl}
        alt={altText}
        draggable={false}
        className="w-full h-full object-cover object-top transition-transform duration-700"
      />

      {/* Previous Isolated Garment Dye Layer */}
      {prevDye.id !== 'natural-editorial' && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            WebkitMaskImage: garmentIsolationMask,
            maskImage: garmentIsolationMask
          }}
        >
          <img
            src={imageUrl}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
            style={{ filter: getGarmentFilter(prevDye) }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: prevDye.tintHex,
              mixBlendMode: 'color',
              opacity: prevDye.opacity
            }}
          />
        </div>
      )}

      {/* Expanding Radial Liquid-Dye Wave Isolated to the Garment */}
      {activeDye.id !== 'natural-editorial' && (
        <div
          key={`dye-wave-${rippleKey}`}
          className={`absolute inset-0 pointer-events-none ${
            rippleKey > 0 ? 'animate-liquid-dye-wash' : ''
          }`}
          style={{
            WebkitMaskImage: garmentIsolationMask,
            maskImage: garmentIsolationMask,
            '--dye-x': origin.x,
            '--dye-y': origin.y
          }}
        >
          <img
            src={imageUrl}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
            style={{ filter: getGarmentFilter(activeDye) }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: activeDye.tintHex,
              mixBlendMode: 'color',
              opacity: activeDye.opacity
            }}
          />
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 6. 3D GARMENT INSPECTION CHAMBER MODAL (Opens on Any Cloth Click!)
// ============================================================================
const Garment3DInspectionModal = ({
  inspectionData,
  activeDye,
  onSelectDye,
  onClose,
  onAddToThela,
  formatINR
}) => {
  const [rot, setRot] = useState({ x: 3, y: -12 });
  const [isDragging, setIsDragging] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [flippedBack, setFlippedBack] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');
  const dragStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!inspectionData) return;
    setRot({ x: 3, y: -10 });
    setAutoOrbit(true);
    setFlippedBack(false);
    setSelectedSize('M');

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [inspectionData, onClose]);

  if (!inspectionData) return null;

  const { piece, look, displayImage } = inspectionData;
  const activePhoto = displayImage || piece.image;

  const handlePointerDown = (e) => {
    setIsDragging(true);
    setAutoOrbit(false);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setRot((prev) => ({
      x: Math.max(-24, Math.min(24, prev.x - dy * 0.3)),
      y: Math.max(-42, Math.min(42, prev.y + dx * 0.45))
    }));
  };

  const handlePointerUp = () => setIsDragging(false);

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`3D Garment View: ${piece.name}`}
      className="fixed inset-0 z-50 bg-[#0F0F10]/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-chamber-unfold relative w-full max-w-5xl rounded-3xl bg-white border border-white/20 shadow-[0_40px_110px_rgba(0,0,0,0.65)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close 3D Chamber"
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#0F0F10] hover:bg-[#DC2626] text-white flex items-center justify-center transition-colors shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT 7 COLUMNS: Interactive 3D Cloth Turntable Chamber */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="lg:col-span-7 relative min-h-[390px] sm:min-h-[520px] bg-gradient-to-b from-[#141416] via-[#1C1C1F] to-[#0F0F10] flex flex-col items-center justify-center p-6 sm:p-10 cursor-grab active:cursor-grabbing select-none overflow-hidden perspective-stage"
        >
          {/* Ambient Crimson & White Rim Glow */}
          <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-[#DC2626]/20 blur-3xl" />

          {/* Top Status Pill */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-ping" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              3D Studio • Drag to Tilt
            </span>
          </div>

          {/* 3D Rotating Garment Card */}
          <div
            className={`relative w-60 sm:w-72 aspect-[3/4] preserve-3d transition-transform duration-500 ${
              autoOrbit && !isDragging ? 'animate-cloth-turntable' : ''
            }`}
            style={{
              transform:
                !autoOrbit || isDragging
                  ? `rotateX(${rot.x}deg) rotateY(${flippedBack ? 180 : rot.y}deg)`
                  : undefined
            }}
          >
            {/* Front Face: Realistic Garment + Liquid Dye */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_32px_70px_rgba(0,0,0,0.75)] ring-1 ring-white/25 bg-[#18181B]"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <RealisticDyeLookCanvas
                imageUrl={activePhoto}
                altText={piece.name}
                activeDye={activeDye}
                className="w-full h-full"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#0F0F10]/85 backdrop-blur-md border border-white/15">
                <span className="text-[9px] uppercase tracking-[0.18em] text-white font-semibold">
                  {piece.category}
                </span>
                <span className="text-[10px] font-bold text-[#DC2626]">
                  {activeDye.name}
                </span>
              </div>
            </div>

            {/* Back Face: Atelier Woven Specification Label */}
            <div
              className="absolute inset-0 rounded-2xl bg-[#0F0F10] text-white p-6 flex flex-col justify-between border border-[#DC2626]/50 shadow-2xl"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-serif-editorial text-2xl tracking-[0.2em]">
                  KOMA
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#DC2626]">
                  ATELIER TAG
                </span>
              </div>

              <div className="space-y-3 text-left">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 block">
                    GARMENT
                  </span>
                  <p className="font-serif-editorial text-2xl mt-0.5">{piece.name}</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 block">
                    TEXTILE
                  </span>
                  <p className="text-xs text-white/85 mt-0.5">{piece.material}</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 block">
                    DYE PIGMENT
                  </span>
                  <p className="text-xs text-[#DC2626] font-semibold mt-0.5">
                    {activeDye.name} ({activeDye.code})
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-white/50">
                <span>SEASON 01</span>
                <span>AUTH-KM01</span>
              </div>
            </div>
          </div>

          {/* 3D Orbit Floor Ring */}
          <div
            aria-hidden="true"
            className="w-60 h-10 rounded-[100%] border border-[#DC2626]/40 mt-6 flex items-center justify-center"
            style={{ transform: 'rotateX(72deg)' }}
          >
            <div className="w-40 h-6 rounded-[100%] bg-[#DC2626]/20 blur-md" />
          </div>

          {/* Bottom 3D Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 z-20">
            <button
              type="button"
              onClick={() => {
                setFlippedBack(false);
                setAutoOrbit((prev) => !prev);
              }}
              className={`px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] border transition-all ${
                autoOrbit
                  ? 'bg-[#DC2626] text-white border-[#DC2626]'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
              }`}
            >
              {autoOrbit ? 'Auto-Orbit On' : 'Auto-Orbit Off'}
            </button>

            <button
              type="button"
              onClick={() => {
                setAutoOrbit(false);
                setFlippedBack((prev) => !prev);
              }}
              className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all"
            >
              {flippedBack ? 'Show Front' : 'Flip Label'}
            </button>
          </div>
        </div>

        {/* RIGHT 5 COLUMNS: Clean Noir, Crimson & White Customizer */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white text-[#0F0F10] space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#DC2626]">
              <span>{look.name}</span>
              <span>•</span>
              <span>{piece.category}</span>
            </div>

            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#0F0F10] leading-tight">
              {piece.name}
            </h2>

            <p className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#0F0F10]">
              {formatINR(piece.price)}
            </p>

            <p className="text-xs text-[#52525B] leading-relaxed">
              {piece.material} — Tailored with architectural drape and pigment-reactive fibers.
            </p>

            {/* Garment-Isolated Dye Selector */}
            <div className="pt-4 border-t border-[#E4E4E7] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F0F10]">
                  Fabric Pigment
                </span>
                <span className="text-xs font-semibold text-[#DC2626]">
                  {activeDye.name}
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                {STUDIO_DYE_SWATCHES.map((swatch) => {
                  const selected = activeDye.id === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectDye(swatch)}
                      title={swatch.name}
                      className={`w-8 h-8 rounded-full border transition-all flex items-center justify-center ${
                        selected
                          ? 'ring-2 ring-offset-2 ring-[#DC2626] scale-110 border-[#0F0F10]'
                          : 'border-[#0F0F10]/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.swatchHex }}
                    >
                      {selected && (
                        <Check
                          className={`w-3.5 h-3.5 ${
                            swatch.id === 'natural-editorial' ||
                            swatch.id === 'alabaster-chalk'
                              ? 'text-[#0F0F10]'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="pt-4 border-t border-[#E4E4E7] space-y-2.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F0F10] block">
                Select Size
              </span>
              <div className="grid grid-cols-4 gap-2">
                {['S', 'M', 'L', 'XL'].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all border ${
                      selectedSize === sz
                        ? 'bg-[#0F0F10] text-white border-[#0F0F10]'
                        : 'bg-[#F4F4F5] text-[#0F0F10] border-transparent hover:border-[#0F0F10]/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Add to 3D Thela CTA */}
          <div className="pt-4 border-t border-[#E4E4E7] space-y-2.5">
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onAddToThela(
                  piece,
                  look,
                  {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2
                  },
                  selectedSize
                );
                onClose();
              }}
              className="w-full py-4 rounded-full bg-[#DC2626] hover:bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 shadow-lg flex items-center justify-center gap-2.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Thela • {selectedSize}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 7. SIGNATURE 3D OPENING LUXURY TOTE BAG ("THELA") OVERLAY
// ============================================================================
const LuxuryThela3DOverlay = ({ flightPayload, onComplete }) => {
  useEffect(() => {
    if (!flightPayload) return;
    const timer = setTimeout(() => {
      onComplete();
    }, 1680);
    return () => clearTimeout(timer);
  }, [flightPayload, onComplete]);

  if (!flightPayload) return null;

  const targetX = typeof window !== 'undefined' ? window.innerWidth - 115 : 1040;
  const targetY = typeof window !== 'undefined' ? window.innerHeight - 135 : 660;

  return (
    <>
      <div
        key={flightPayload.id}
        className="animate-garment-flight"
        style={{
          '--start-x': `${flightPayload.origin.x}px`,
          '--start-y': `${flightPayload.origin.y}px`,
          '--end-x': `${targetX}px`,
          '--end-y': `${targetY}px`
        }}
      >
        <div className="w-24 h-28 rounded-xl bg-white p-1.5 shadow-2xl border border-[#DC2626]/50 flex flex-col">
          <div className="relative flex-1 rounded-lg overflow-hidden">
            <img
              src={flightPayload.image}
              alt={flightPayload.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <span className="text-[9px] font-semibold text-[#0F0F10] truncate pt-1 px-0.5 text-center">
            {flightPayload.title}
          </span>
        </div>
      </div>

      <div
        key={`thela-unit-${flightPayload.id}`}
        className="fixed bottom-6 right-6 z-[9998] pointer-events-none perspective-stage"
      >
        <div className="animate-thela-stage preserve-3d relative w-44 h-52 flex flex-col items-center justify-end">
          <div className="absolute top-14 w-32 h-14 rounded-full bg-[#DC2626]/30 blur-xl" />

          <div className="mb-2.5 bg-[#0F0F10] text-white text-[10px] tracking-[0.18em] uppercase px-3.5 py-1 rounded-full shadow-md flex items-center gap-1.5 border border-white/15">
            <Sparkles className="w-3 h-3 text-[#DC2626]" />
            <span>Packing Thela</span>
          </div>

          <div className="relative w-36 h-38 preserve-3d">
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-16 h-10 border-[3px] border-[#0F0F10] rounded-t-full opacity-75" />

            <div className="w-full h-36 bg-gradient-to-b from-[#18181B] to-[#09090B] rounded-b-xl border border-white/20 shadow-2xl overflow-hidden">
              <div className="w-full h-10 bg-gradient-to-b from-[#DC2626]/30 to-transparent" />
            </div>

            <div
              className="absolute top-1 -left-2 w-2.5 h-34 bg-[#E4E4E7] border-l border-[#0F0F10]/20 rounded-bl"
              style={{ transform: 'skewY(18deg)' }}
            />
            <div
              className="absolute top-1 -right-2 w-2.5 h-34 bg-[#D4D4D8] border-r border-[#0F0F10]/20 rounded-br"
              style={{ transform: 'skewY(-18deg)' }}
            />

            <div className="animate-thela-flap absolute inset-0 h-36 bg-gradient-to-br from-white via-[#F4F4F5] to-[#E4E4E7] rounded-b-xl border border-[#0F0F10]/20 shadow-[0_18px_36px_rgba(0,0,0,0.32)] flex flex-col items-center justify-center p-3">
              <div className="absolute top-0 inset-x-0 h-3 bg-[#E4E4E7] border-b border-[#0F0F10]/10" />

              <span className="font-serif-editorial text-lg font-semibold tracking-[0.22em] text-[#0F0F10]">
                KOMA
              </span>
              <span className="text-[8px] uppercase tracking-[0.22em] text-[#DC2626] font-bold mt-1">
                ATELIER // THELA
              </span>

              <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-16 h-10 border-[3px] border-[#DC2626] rounded-t-full" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// 8. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Active Top-Level View ('home' | 'cast' | 'studio' | 'archive')
  const [activeView, setActiveView] = useState('home');

  // 3D Circular Turntable Hero State
  const [activeIndex, setActiveIndex] = useState(1);
  const [stageYaw, setStageYaw] = useState(-72);
  const [isDraggingStage, setIsDraggingStage] = useState(false);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const dragOriginX = useRef(0);
  const dragMovedRef = useRef(false);

  // Lookbook Studio & 3D Garment Inspection Chamber State
  const [activeDye, setActiveDye] = useState(STUDIO_DYE_SWATCHES[0]);
  const [selectedPieceId, setSelectedPieceId] = useState(null);
  const [pieceSizes, setPieceSizes] = useState({});
  const [lookTilt, setLookTilt] = useState({ x: 0, y: 0 });
  const [inspectedCloth, setInspectedCloth] = useState(null);
  const studioPhotoRef = useRef(null);

  // Bag / Reservation ("THELA") State
  const [bagItems, setBagItems] = useState([
    {
      key: 'fuji-coat-natural-editorial-M',
      title: 'Alabaster Draped Trench Coat',
      lookName: 'FUJI',
      category: 'OUTERWEAR',
      price: 16999,
      size: 'M',
      dye: STUDIO_DYE_SWATCHES[0],
      image:
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=90',
      qty: 1
    }
  ]);
  const [bagOpen, setBagOpen] = useState(false);
  const [flightPayload, setFlightPayload] = useState(null);
  const [bagPulse, setBagPulse] = useState(false);
  const [reservationCode, setReservationCode] = useState(null);

  useScrollReveal(activeView);

  const activeLook = CAST_LOOKS[activeIndex] || CAST_LOOKS[0];
  const stepAngle = 360 / CAST_LOOKS.length;

  // Rotate 360° Turntable to specific index via shortest angular path
  const goToModelIndex = useCallback(
    (targetIdx) => {
      const normalizedTarget =
        ((targetIdx % CAST_LOOKS.length) + CAST_LOOKS.length) % CAST_LOOKS.length;
      setActiveIndex(normalizedTarget);

      const desiredAngle = -normalizedTarget * stepAngle;
      setStageYaw((prev) => {
        const currentMod = ((prev % 360) + 360) % 360;
        const desiredMod = ((desiredAngle % 360) + 360) % 360;
        let delta = desiredMod - currentMod;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        return prev + delta;
      });
    },
    [stepAngle]
  );

  // Automatic 3D Hero Stage Rotation (Fast orbit; pauses immediately on hover/drag)
  useEffect(() => {
    if (activeView !== 'home' || isHeroHovered || isDraggingStage) return;

    const autoRotateTimer = setInterval(() => {
      goToModelIndex(activeIndex + 1);
    }, 1750);

    return () => clearInterval(autoRotateTimer);
  }, [activeView, isHeroHovered, isDraggingStage, activeIndex, goToModelIndex]);

  // Drag-to-Turn Handlers on 3D Circular Stage
  const handleStagePointerDown = (e) => {
    setIsDraggingStage(true);
    dragOriginX.current = e.clientX;
    dragMovedRef.current = false;
  };

  const handleStagePointerMove = (e) => {
    if (!isDraggingStage) return;
    const dx = e.clientX - dragOriginX.current;
    if (Math.abs(dx) > 4) dragMovedRef.current = true;
    dragOriginX.current = e.clientX;

    setStageYaw((prev) => {
      const next = prev + dx * 0.42;
      const rawIdx = Math.round(-next / stepAngle);
      const wrapped =
        ((rawIdx % CAST_LOOKS.length) + CAST_LOOKS.length) % CAST_LOOKS.length;
      setActiveIndex(wrapped);
      return next;
    });
  };

  const handleStagePointerUp = () => {
    if (!isDraggingStage) return;
    setIsDraggingStage(false);
    goToModelIndex(activeIndex);
  };

  // Step Into Selected Model's Lookbook Studio
  const handleStepIntoLook = (idx = activeIndex) => {
    goToModelIndex(idx);
    setSelectedPieceId(null);
    setLookTilt({ x: 0, y: 0 });
    setActiveView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Any Garment Inside the 3D Inspection Chamber Modal
  const openClothIn3D = (piece, look = activeLook, overrideImage = null) => {
    setInspectedCloth({
      piece,
      look,
      displayImage: overrideImage || piece.image
    });
  };

  // Subtle 3D Parallax Tilt on Lookbook Studio Canvas
  const handleStudioMouseMove = (e) => {
    if (!studioPhotoRef.current) return;
    const rect = studioPhotoRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setLookTilt({ x: -ny * 7, y: nx * 9 });
  };

  // Add Individual Garment to 3D Thela
  const addGarmentToThela = (piece, look, originCoords, explicitSize = null) => {
    const size = explicitSize || pieceSizes[piece.id] || 'M';
    const key = `${piece.id}-${activeDye.id}-${size}`;

    setFlightPayload({
      id: Date.now(),
      title: piece.name,
      image: piece.image,
      dye: activeDye,
      origin: originCoords || {
        x: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 520,
        y: typeof window !== 'undefined' ? window.innerHeight * 0.45 : 340
      }
    });

    setBagItems((prev) => {
      const exists = prev.find((i) => i.key === key);
      if (exists) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          title: piece.name,
          lookName: look.name,
          category: piece.category,
          price: piece.price,
          size,
          dye: activeDye,
          image: piece.image,
          qty: 1
        }
      ];
    });

    setTimeout(() => {
      setBagPulse(true);
      setTimeout(() => setBagPulse(false), 550);
    }, 1200);
  };

  const addCompleteLookToThela = (look, originCoords) => {
    setFlightPayload({
      id: Date.now(),
      title: `${look.name} Ensemble`,
      image: look.heroImage,
      dye: activeDye,
      origin: originCoords
    });

    setBagItems((prev) => {
      let updated = [...prev];
      look.pieces.forEach((piece) => {
        const size = pieceSizes[piece.id] || 'M';
        const key = `${piece.id}-${activeDye.id}-${size}`;
        const idx = updated.findIndex((i) => i.key === key);
        if (idx >= 0) {
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
        } else {
          updated.push({
            key,
            title: piece.name,
            lookName: look.name,
            category: piece.category,
            price: piece.price,
            size,
            dye: activeDye,
            image: piece.image,
            qty: 1
          });
        }
      });
      return updated;
    });

    setTimeout(() => {
      setBagPulse(true);
      setTimeout(() => setBagPulse(false), 550);
    }, 1200);
  };

  const updateBagQty = (key, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalBagItems = bagItems.reduce((sum, i) => sum + i.qty, 0);
  const totalBagAmount = bagItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);

  const focusedPiece = activeLook.pieces.find((p) => p.id === selectedPieceId);
  const studioMainImage = focusedPiece ? focusedPiece.image : activeLook.heroImage;

  return (
    <div className="min-h-screen flex flex-col justify-between studio-grain bg-[#F8F7F4] text-[#0F0F10] selection:bg-[#DC2626] selection:text-white">
      <EditorialStudioStyles />

      {/* ====================================================================
          1. FLOATING EDITORIAL NAVBAR (Noir Black, Crimson Red & Crisp White)
         ==================================================================== */}
      <header className="sticky top-0 z-40">
        <div className="w-full h-14 sm:h-16 px-4 sm:px-10 bg-[#0F0F10]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.22)] flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif-editorial text-xl sm:text-2xl font-semibold tracking-[0.22em] text-white hover:text-[#DC2626] transition-colors flex items-center gap-1.5"
            >
              <span>KOMA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            </button>
          </div>

          <nav
            aria-label="Studio Navigation"
            className="flex items-center bg-white/10 p-1 rounded-full border border-white/10"
          >
            {[
              { id: 'home', label: 'Stage' },
              { id: 'cast', label: 'Lookbook' },
              { id: 'studio', label: 'Studio' },
              { id: 'archive', label: 'Archive' }
            ].map((tab) => {
              const isActive = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveView(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3.5 sm:px-5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? 'bg-[#DC2626] text-white shadow-xs'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className={`group flex items-center gap-2.5 pl-3.5 pr-2 py-1.5 rounded-full bg-white hover:bg-[#DC2626] text-[#0F0F10] hover:text-white transition-all duration-300 ${
              bagPulse ? 'scale-105 ring-4 ring-[#DC2626]/40' : ''
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#DC2626] group-hover:text-white transition-colors" />
            <span className="text-xs font-bold tracking-wider uppercase hidden sm:inline">
              Thela
            </span>
            <span className="w-5 h-5 rounded-full bg-[#0F0F10] text-white text-[11px] font-bold flex items-center justify-center">
              {totalBagItems}
            </span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          2. VIEW 1: HERO 3D CIRCULAR STAGE + BOUTIQUE SHOWCASE
         ==================================================================== */}
      {activeView === 'home' && (
        <main className="page-enter flex-1 relative z-10">
          {/* HERO SECTION: 3D CIRCULAR TURNTABLE STAGE (Auto-moves, pauses on hover) */}
          <section
            onMouseEnter={() => setIsHeroHovered(true)}
            onMouseLeave={() => setIsHeroHovered(false)}
            className="relative overflow-hidden border-b border-[#E4E4E7] bg-gradient-to-b from-[#FFFFFF] via-[#F7F6F3] to-[#EFECE6]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-5 pb-8 sm:py-8 flex flex-col justify-between">
              {/* Minimalist Top Status Bar */}
              <div className="flex items-center justify-between gap-4 z-20">
                <span className="px-3 py-1 rounded-full bg-[#0F0F10] text-white text-[10px] font-semibold uppercase tracking-[0.22em] inline-flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isHeroHovered ? 'bg-white' : 'bg-[#DC2626] animate-ping'
                    }`}
                  />
                  <span>
                    {activeLook.code} • {activeLook.capsule}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => openClothIn3D(activeLook.pieces[0], activeLook)}
                  className="px-4 py-1.5 rounded-full bg-white hover:bg-[#0F0F10] text-[#0F0F10] hover:text-white border border-[#E4E4E7] text-[10px] font-bold uppercase tracking-[0.18em] transition-all inline-flex items-center gap-1.5 shadow-2xs"
                >
                  <Rotate3d className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>3D Inspect</span>
                </button>
              </div>

              {/* CENTER 3D CIRCULAR ORBITAL STAGE */}
              <div
                onPointerDown={handleStagePointerDown}
                onPointerMove={handleStagePointerMove}
                onPointerUp={handleStagePointerUp}
                onPointerLeave={handleStagePointerUp}
                className="relative w-full min-h-[430px] sm:min-h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none my-1 perspective-stage"
              >
                {/* Giant Editorial Watermark Typography Behind Active Model */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
                >
                  <span className="font-serif-editorial text-[25vw] sm:text-[19vw] font-semibold tracking-[0.12em] text-[#0F0F10]/[0.055] leading-none transition-all duration-500">
                    {activeLook.name}
                  </span>
                </div>

                {/* Translucent Elliptical 3D Glass Ring Passing Across Mid-Stage */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[320px] sm:w-[680px] h-[95px] sm:h-[145px] rounded-[100%] border border-white/85 z-20"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.06) 65%, rgba(220,38,38,0.06) 100%)',
                    boxShadow: 'inset 0 1px 12px rgba(255,255,255,0.55)'
                  }}
                />

                {/* 3D Perspective Floor Disc */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 sm:bottom-7 w-[340px] sm:w-[640px] h-[340px] sm:h-[640px] rounded-full border border-[#0F0F10]/10 flex items-center justify-center"
                  style={{
                    transform: `perspective(1100px) rotateX(76deg) rotateZ(${stageYaw}deg)`,
                    transition: isDraggingStage
                      ? 'none'
                      : 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                >
                  <div className="w-[74%] h-[74%] rounded-full border border-dashed border-[#DC2626]/25" />
                </div>

                {/* Left Circular White Arrow Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToModelIndex(activeIndex - 1);
                  }}
                  aria-label="Previous Model"
                  className="absolute left-1 sm:left-4 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#0F0F10] text-[#0F0F10] hover:text-white border border-[#E4E4E7] shadow-md flex items-center justify-center transition-all"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Right Circular White Arrow Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToModelIndex(activeIndex + 1);
                  }}
                  aria-label="Next Model"
                  className="absolute right-14 sm:right-20 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#0F0F10] text-[#0F0F10] hover:text-white border border-[#E4E4E7] shadow-md flex items-center justify-center transition-all"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Right-Side Vertical Pill Avatar Selector Rail */}
                <div className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5 bg-white/95 backdrop-blur-md p-1.5 rounded-full border border-[#E4E4E7] shadow-lg">
                  {CAST_LOOKS.map((char, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={char.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          goToModelIndex(idx);
                        }}
                        title={char.name}
                        className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden transition-all duration-300 ${
                          selected
                            ? 'ring-2 ring-[#DC2626] scale-110 shadow-md'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={char.avatarImage}
                          alt={char.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* 3D Orbital Cards Stage */}
                <div className="relative w-full h-[420px] sm:h-[470px] flex items-center justify-center">
                  {CAST_LOOKS.map((look, idx) => {
                    const angleDeg = idx * stepAngle + stageYaw;
                    const angleRad = (angleDeg * Math.PI) / 180;

                    const radiusX =
                      typeof window !== 'undefined' && window.innerWidth < 640 ? 132 : 265;
                    const translateX = Math.sin(angleRad) * radiusX;
                    const depthCos = Math.cos(angleRad);
                    const translateY = (1 - depthCos) * -18;
                    const scale = 0.62 + ((depthCos + 1) / 2) * 0.38;
                    const isFront = depthCos > 0.82;
                    const blurPx = isFront ? 0 : Math.max(0, (1 - depthCos) * 2.1);
                    const opacity = 0.55 + ((depthCos + 1) / 2) * 0.45;
                    const zIndex = Math.round((depthCos + 1) * 15);

                    return (
                      <div
                        key={look.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (dragMovedRef.current) return;
                          if (isFront) {
                            handleStepIntoLook(idx);
                          } else {
                            goToModelIndex(idx);
                          }
                        }}
                        style={{
                          transform: `translate3d(${translateX}px, ${translateY}px, 0px) scale(${scale})`,
                          opacity,
                          filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                          zIndex,
                          transition: isDraggingStage
                            ? 'none'
                            : 'all 0.52s cubic-bezier(0.22, 1, 0.36, 1)'
                        }}
                        className="absolute flex flex-col items-center cursor-pointer group"
                      >
                        <div
                          className={`relative w-56 h-80 sm:w-68 sm:h-[24.5rem] rounded-2xl overflow-hidden transition-all duration-500 bg-[#0F0F10] ${
                            isFront
                              ? 'shadow-[0_30px_60px_rgba(15,15,16,0.34)] ring-2 ring-[#0F0F10]'
                              : 'shadow-xl'
                          }`}
                        >
                          <img
                            src={look.heroImage}
                            alt={look.name}
                            draggable={false}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                          />

                          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F0F10]/75 via-[#0F0F10]/20 to-transparent" />

                          {/* Crisp White Pill "STEP IN ↗" on Center Front Card */}
                          {isFront && (
                            <div className="absolute bottom-5 inset-x-0 flex justify-center z-30">
                              <span className="px-5 py-2 rounded-full bg-white text-[#0F0F10] text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg flex items-center gap-1.5 group-hover:bg-[#DC2626] group-hover:text-white transition-colors">
                                <span>STEP IN</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="w-40 h-3.5 rounded-[100%] bg-[#0F0F10]/25 blur-md mt-3" />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Noir, Crimson & White Editorial Control Strip */}
              <div className="pt-4 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-20">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#DC2626]">
                    {activeLook.episode}
                  </span>
                  <h1 className="font-serif-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[#0F0F10] leading-none mt-1">
                    {activeLook.name}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Clickable Piece Chips (Opens 3D Chamber!) */}
                  <div className="hidden lg:flex items-center gap-2.5">
                    {activeLook.pieces.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => openClothIn3D(p, activeLook)}
                        className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#0F0F10] text-[#0F0F10] hover:text-white border border-[#E4E4E7] transition-all"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-8 h-9 rounded-md object-cover object-top"
                        />
                        <div className="text-left">
                          <p className="text-[11px] font-semibold leading-tight">
                            {p.name}
                          </p>
                          <p className="text-[10px] text-[#DC2626] font-semibold">
                            {formatINR(p.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStepIntoLook(activeIndex)}
                    className="px-6 py-3.5 rounded-full bg-[#0F0F10] hover:bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 shadow-md inline-flex items-center gap-2"
                  >
                    <span>Step In</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Collections (Click Opens 3D!) */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div data-reveal className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[10px] font-bold tracking-[.28em] uppercase text-[#DC2626] mb-1.5">
                  Season 01
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#0F0F10]">
                  Featured Collections
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('archive')}
                className="text-[10px] font-bold tracking-[.2em] uppercase text-[#0F0F10] border-b border-[#DC2626] pb-1 hover:text-[#DC2626] transition-colors"
              >
                View All ↗
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-5 sm:gap-7">
              {EDITORIAL_SHOWCASE_ITEMS.map((item, idx) => {
                const targetLook = CAST_LOOKS[item.lookIndex];
                const targetPiece =
                  targetLook.pieces.find((p) => p.id === item.pieceId) ||
                  targetLook.pieces[0];

                return (
                  <button
                    key={item.title}
                    type="button"
                    data-reveal
                    style={{ '--reveal-delay': `${idx * 90}ms` }}
                    onClick={() => openClothIn3D(targetPiece, targetLook, item.image)}
                    className="koma-3d-cloth-card relative rounded-2xl bg-white p-3 border border-[#E4E4E7] text-left group cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-[#18181B] aspect-[4/5]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F0F10]/90 text-white text-[8px] font-bold tracking-[0.2em] uppercase">
                        {item.badge}
                      </span>
                      <span className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#DC2626] text-white text-[9px] font-bold uppercase tracking-[0.16em] flex items-center gap-1.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                        <Rotate3d className="w-3 h-3" />
                        <span>3D</span>
                      </span>
                    </div>
                    <div className="pt-4 px-1 pb-1 flex items-end justify-between gap-2">
                      <h3 className="font-serif-editorial text-xl sm:text-2xl text-[#0F0F10]">
                        {item.title}
                      </h3>
                      <span className="text-xs font-bold text-[#0F0F10]">
                        {formatINR(targetPiece.price)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Trending Pieces (Noir & Crimson — Click Opens 3D!) */}
          <section className="bg-[#0F0F10] text-white py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div data-reveal className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-[10px] font-bold tracking-[.3em] uppercase text-[#DC2626] mb-1.5">
                    3D Wardrobe
                  </p>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl text-white">
                    Trending Pieces
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView('archive')}
                  className="text-[10px] font-bold tracking-[.2em] uppercase text-white border-b border-[#DC2626] pb-1 hover:text-[#DC2626] transition-colors"
                >
                  Shop All ↗
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {CAST_LOOKS.slice(0, 4).map((look, idx) => {
                  const piece = look.pieces[0];
                  return (
                    <button
                      key={look.id}
                      type="button"
                      data-reveal
                      style={{ '--reveal-delay': `${idx * 80}ms` }}
                      onClick={() => openClothIn3D(piece, look, look.heroImage)}
                      className="koma-3d-cloth-card relative rounded-2xl bg-[#18181B] p-2.5 sm:p-3 border border-white/10 text-left group cursor-pointer"
                    >
                      <div className="relative overflow-hidden rounded-xl bg-[#27272A] aspect-[3/4]">
                        <img
                          src={look.heroImage}
                          alt={piece.name}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-white text-[#0F0F10] px-2.5 py-0.5 rounded-full text-[8px] font-bold tracking-widest uppercase">
                          {look.name}
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 bg-[#DC2626] text-white w-9 h-9 rounded-full flex items-center justify-center shadow-md">
                          <Rotate3d className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="pt-3 px-1">
                        <h3 className="font-serif-editorial text-lg sm:text-xl text-white leading-snug">
                          {piece.name}
                        </h3>
                        <p className="text-[11px] font-semibold text-white/75 mt-1">
                          {formatINR(piece.price)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Atelier Philosophy Split */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-[1.15fr_.85fr] gap-8 lg:gap-14 items-center">
            <div
              data-reveal
              className="relative rounded-2xl overflow-hidden aspect-[1.35] shadow-[0_25px_55px_rgba(15,15,16,.2)]"
            >
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90"
                alt="KOMA Atelier boutique interior"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 border border-white/25 rounded-xl m-3 pointer-events-none" />
            </div>

            <div data-reveal style={{ '--reveal-delay': '120ms' }} className="lg:pl-3">
              <p className="text-[10px] font-bold tracking-[.3em] uppercase text-[#DC2626] mb-3">
                KOMA Atelier
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#0F0F10] leading-[1.02]">
                Tailored for permanence.
                <br />
                <i className="text-[#DC2626]">Not seasons.</i>
              </h2>
              <p className="text-xs sm:text-sm leading-7 text-[#52525B] mt-5 max-w-md">
                Considered fabrics, architectural silhouettes, and custom dye pigments
                crafted for everyday permanence.
              </p>
              <button
                type="button"
                onClick={() => setActiveView('cast')}
                className="mt-7 bg-[#0F0F10] text-white px-6 py-3.5 rounded-full text-[10px] font-bold tracking-[.22em] uppercase hover:bg-[#DC2626] transition-all"
              >
                Explore Lookbook ↗
              </button>
            </div>
          </section>

          {/* New Arrivals (Crisp White & Noir Cards — Click Opens 3D!) */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
            <div data-reveal className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[10px] font-bold tracking-[.3em] uppercase text-[#DC2626] mb-1.5">
                  Just Landed
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#0F0F10]">
                  New Arrivals
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('archive')}
                className="text-[10px] font-bold tracking-[.2em] uppercase text-[#0F0F10] border-b border-[#DC2626] pb-1"
              >
                Discover More ↗
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-5 sm:gap-7">
              {NEW_ARRIVAL_ITEMS.map((item, idx) => {
                const targetLook = CAST_LOOKS[item.lookIndex];
                const targetPiece =
                  targetLook.pieces.find((p) => p.id === item.pieceId) ||
                  targetLook.pieces[0];

                return (
                  <button
                    key={item.title}
                    type="button"
                    data-reveal
                    style={{ '--reveal-delay': `${idx * 90}ms` }}
                    onClick={() => openClothIn3D(targetPiece, targetLook, item.image)}
                    className="koma-3d-cloth-card relative rounded-2xl bg-white p-3 border border-[#E4E4E7] text-left group cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-[#18181B]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#0F0F10]/90 text-white text-[9px] font-bold uppercase tracking-[0.16em] flex items-center gap-1.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                        <Rotate3d className="w-3 h-3 text-[#DC2626]" />
                        <span>3D</span>
                      </span>
                    </div>
                    <div className="pt-4 px-1 pb-1 flex items-end justify-between">
                      <h3 className="font-serif-editorial text-xl text-[#0F0F10]">
                        {item.subtitle}
                      </h3>
                      <span className="text-xs font-bold text-[#0F0F10]">
                        {formatINR(item.price)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {/* ====================================================================
          3. VIEW 2: LOOKBOOK EDITORIAL SHOWCASE
         ==================================================================== */}
      {activeView === 'cast' && (
        <main className="page-enter flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#DC2626]">
                Season 01 • Lookbook
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#0F0F10] mt-1">
                Editorial Characters
              </h1>
            </div>
            <button
              type="button"
              onClick={() => handleStepIntoLook(activeIndex)}
              className="px-6 py-3.5 rounded-full bg-[#0F0F10] hover:bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2"
            >
              <span>Open Dye Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CAST_LOOKS.map((look, idx) => (
              <article
                key={look.id}
                data-reveal
                style={{ '--reveal-delay': `${idx * 80}ms` }}
                className="koma-3d-cloth-card rounded-3xl bg-white border border-[#E4E4E7] p-4 flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() => openClothIn3D(look.pieces[0], look, look.heroImage)}
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#18181B] cursor-pointer group"
                  >
                    <img
                      src={look.heroImage}
                      alt={look.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F0F10]/90 text-white text-[9px] font-bold tracking-[0.2em] uppercase">
                      {look.code}
                    </span>
                    <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#DC2626] text-white text-[9px] font-bold uppercase tracking-[0.16em] flex items-center gap-1.5 shadow-lg">
                      <Rotate3d className="w-3.5 h-3.5" />
                      <span>3D View</span>
                    </span>
                  </div>

                  <div className="pt-4 px-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#DC2626]">
                      {look.capsule}
                    </p>
                    <h2 className="font-serif-editorial text-3xl font-semibold text-[#0F0F10] mt-0.5">
                      {look.name}
                    </h2>
                    <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                      {look.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openClothIn3D(look.pieces[0], look, look.heroImage)}
                    className="px-4 py-2.5 rounded-full bg-[#F4F4F5] hover:bg-[#0F0F10] text-[#0F0F10] hover:text-white text-[10px] font-bold uppercase tracking-[0.16em] transition-colors"
                  >
                    Inspect Cloth
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStepIntoLook(idx)}
                    className="px-4 py-2.5 rounded-full bg-[#0F0F10] hover:bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-[0.16em] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Customize</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {/* ====================================================================
          4. VIEW 3: LOOKBOOK STUDIO — GARMENT-ISOLATED LIQUID-DYE & 3D VIEW
         ==================================================================== */}
      {activeView === 'studio' && (
        <main className="page-enter flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              type="button"
              onClick={() => setActiveView('home')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#52525B] hover:text-[#0F0F10] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Stage</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {CAST_LOOKS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStepIntoLook(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all ${
                    idx === activeIndex
                      ? 'bg-[#0F0F10] text-white'
                      : 'bg-white text-[#52525B] hover:text-[#0F0F10] border border-[#E4E4E7]'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT 3 COLUMNS: Story, Specs & Garment-Isolated Liquid-Dye */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#DC2626] font-bold">
                  {activeLook.episode}
                </p>
                <h1 className="font-serif-editorial text-5xl font-semibold text-[#0F0F10] mt-1">
                  {activeLook.name}
                </h1>
                <p className="text-sm text-[#52525B] mt-3 leading-relaxed">
                  {activeLook.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeLook.moodTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white border border-[#E4E4E7] text-xs font-medium text-[#0F0F10]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Liquid-Dye Garment Color Customizer */}
              <div className="p-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#0F0F10] flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>Garment Dye</span>
                  </span>
                  <span className="text-[11px] text-[#71717A]">{activeDye.code}</span>
                </div>

                <p className="text-xs font-bold text-[#DC2626]">{activeDye.name}</p>

                <div className="grid grid-cols-7 gap-1.5 pt-1">
                  {STUDIO_DYE_SWATCHES.map((swatch) => {
                    const isSelected = activeDye.id === swatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setActiveDye(swatch)}
                        title={swatch.name}
                        className={`aspect-square rounded-full border transition-all duration-300 flex items-center justify-center ${
                          isSelected
                            ? 'ring-2 ring-offset-2 ring-[#DC2626] scale-110 border-[#0F0F10]'
                            : 'border-[#0F0F10]/25 hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.swatchHex }}
                      >
                        {isSelected && (
                          <Check
                            className={`w-3 h-3 ${
                              swatch.id === 'natural-editorial' ||
                              swatch.id === 'alabaster-chalk'
                                ? 'text-[#0F0F10]'
                                : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[#E4E4E7] space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#71717A] uppercase tracking-wider">TEXTILE</span>
                  <span className="text-right font-semibold text-[#0F0F10]">
                    {activeLook.specs.fabric}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#71717A] uppercase tracking-wider">FIT</span>
                  <span className="text-right font-semibold text-[#0F0F10]">
                    {activeLook.specs.modelHeight}
                  </span>
                </div>
              </div>
            </div>

            {/* CENTER 5 COLUMNS: 3D Parallax & Garment-Isolated Dye Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                ref={studioPhotoRef}
                onMouseMove={handleStudioMouseMove}
                onMouseLeave={() => setLookTilt({ x: 0, y: 0 })}
                onClick={() =>
                  openClothIn3D(
                    focusedPiece || activeLook.pieces[0],
                    activeLook,
                    studioMainImage
                  )
                }
                className="perspective-stage w-full max-w-md cursor-pointer group"
              >
                <div
                  style={{
                    transform: `rotateX(${lookTilt.x}deg) rotateY(${lookTilt.y}deg)`,
                    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="animate-gentle-breathe relative aspect-[3/4] w-full rounded-[1.8rem] overflow-hidden bg-[#18181B] border border-[#0F0F10]/15 shadow-[0_36px_80px_rgba(15,15,16,0.24)]"
                >
                  <RealisticDyeLookCanvas
                    imageUrl={studioMainImage}
                    altText={activeLook.name}
                    activeDye={activeDye}
                    className="w-full h-full"
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-[#0F0F10]/85 backdrop-blur-md text-[10px] uppercase tracking-[0.16em] font-semibold text-white">
                      {focusedPiece ? focusedPiece.category : 'Complete Ensemble'}
                    </span>

                    <span className="px-3 py-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                      <Rotate3d className="w-3 h-3" />
                      <span>3D View</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLUMNS: "SHOP THE LOOK" Breakdown Panel */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-[#E4E4E7] p-5 sm:p-6 shadow-[0_18px_40px_rgba(15,15,16,0.06)] space-y-5">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3.5">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10]">
                  Shop The Look
                </h2>
                <span className="text-xs font-medium text-[#71717A]">
                  {activeLook.pieces.length} Pieces
                </span>
              </div>

              <div className="space-y-3.5">
                {activeLook.pieces.map((piece, index) => {
                  const isFocused = selectedPieceId === piece.id;
                  const currentSize = pieceSizes[piece.id] || 'M';

                  return (
                    <div
                      key={piece.id}
                      onClick={() => openClothIn3D(piece, activeLook)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                        isFocused
                          ? 'bg-[#F4F4F5] border-[#0F0F10]'
                          : 'bg-white border-[#E4E4E7] hover:border-[#DC2626]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0 bg-[#18181B]">
                          <img
                            src={piece.image}
                            alt={piece.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                            0{index + 1} • {piece.category}
                          </span>
                          <h3 className="text-sm font-bold text-[#0F0F10] truncate mt-0.5">
                            {piece.name}
                          </h3>
                          <p className="text-[11px] text-[#71717A] truncate">
                            {piece.material}
                          </p>
                          <p className="text-xs font-bold text-[#0F0F10] mt-1">
                            {formatINR(piece.price)}
                          </p>
                        </div>

                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex flex-col items-end gap-2"
                        >
                          <select
                            aria-label={`Select size for ${piece.name}`}
                            value={currentSize}
                            onChange={(e) =>
                              setPieceSizes((prev) => ({
                                ...prev,
                                [piece.id]: e.target.value
                              }))
                            }
                            className="px-2 py-1 rounded-lg bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-bold text-[#0F0F10] focus:outline-none"
                          >
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="L">L</option>
                          </select>

                          <button
                            type="button"
                            onClick={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              addGarmentToThela(piece, activeLook, {
                                x: rect.left,
                                y: rect.top
                              });
                            }}
                            title="Add piece to 3D Thela"
                            className="w-8 h-8 rounded-full bg-[#0F0F10] hover:bg-[#DC2626] text-white flex items-center justify-center transition-colors shadow-xs"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#E4E4E7] flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#71717A] block">
                    Complete Look
                  </span>
                  <span className="font-serif-editorial text-2xl font-semibold text-[#0F0F10]">
                    {formatINR(
                      activeLook.pieces.reduce((sum, p) => sum + p.price, 0)
                    )}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    addCompleteLookToThela(activeLook, {
                      x: rect.left + rect.width / 2,
                      y: rect.top
                    });
                  }}
                  className="px-5 py-3 rounded-full bg-[#DC2626] hover:bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors shadow-sm flex items-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add All</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          5. VIEW 4: ARCHIVE — ALL SEASON 01 LOOKS (Click Opens 3D!)
         ==================================================================== */}
      {activeView === 'archive' && (
        <main className="page-enter flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#DC2626] font-bold">
                Season 01 — Archive
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#0F0F10] mt-1">
                Wardrobe Archive
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CAST_LOOKS.map((look, idx) => (
              <div
                key={look.id}
                data-reveal
                style={{ '--reveal-delay': `${idx * 70}ms` }}
                onClick={() => openClothIn3D(look.pieces[0], look, look.heroImage)}
                className="koma-3d-cloth-card group cursor-pointer rounded-2xl bg-white border border-[#E4E4E7] p-3 flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#18181B]">
                  <img
                    src={look.heroImage}
                    alt={look.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0F0F10]/90 text-white text-[9px] font-bold tracking-widest uppercase">
                    {look.code}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#DC2626] text-white text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Rotate3d className="w-3 h-3" />
                    <span>3D</span>
                  </span>
                </div>

                <div className="pt-3.5 px-1 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                      {look.capsule}
                    </p>
                    <h2 className="font-serif-editorial text-2xl font-semibold text-[#0F0F10]">
                      {look.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStepIntoLook(idx);
                    }}
                    title="Open in Dye Studio"
                    className="w-8 h-8 rounded-full bg-[#F4F4F5] group-hover:bg-[#0F0F10] text-[#0F0F10] group-hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ====================================================================
          6. EDITORIAL FOOTER (Noir Black, Crimson Red & Crisp White)
         ==================================================================== */}
      <footer className="relative z-10 mt-0 border-t border-white/10 bg-[#0F0F10] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif-editorial text-3xl tracking-[.2em] text-white inline-flex items-center gap-2"
            >
              <span>KOMA</span>
              <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            </button>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-[10px] font-semibold uppercase tracking-[.2em] text-white/75">
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="atelier-link hover:text-white"
              >
                Stage
              </button>
              <button
                type="button"
                onClick={() => setActiveView('cast')}
                className="atelier-link hover:text-white"
              >
                Lookbook
              </button>
              <button
                type="button"
                onClick={() => setActiveView('studio')}
                className="atelier-link hover:text-white"
              >
                Studio
              </button>
              <button
                type="button"
                onClick={() => setActiveView('archive')}
                className="atelier-link hover:text-white"
              >
                Archive
              </button>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-[10px] tracking-[.16em] text-white/50">
            <span>© {new Date().getFullYear()} KOMA ATELIER.</span>
            <span>NOIR • CRIMSON • WHITE</span>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          7. 3D GARMENT INSPECTION CHAMBER MODAL (Opens on Any Cloth Click!)
         ==================================================================== */}
      <Garment3DInspectionModal
        inspectionData={inspectedCloth}
        activeDye={activeDye}
        onSelectDye={setActiveDye}
        onClose={() => setInspectedCloth(null)}
        onAddToThela={addGarmentToThela}
        formatINR={formatINR}
      />

      {/* ====================================================================
          8. SIGNATURE 3D LUXURY TOTE BAG ("THELA") PARABOLIC FLIGHT STAGE
         ==================================================================== */}
      <LuxuryThela3DOverlay
        flightPayload={flightPayload}
        onComplete={() => setFlightPayload(null)}
      />

      {/* ====================================================================
          9. SLIDE-OVER BAG / RESERVATION DRAWER
         ==================================================================== */}
      {bagOpen && (
        <div
          onClick={() => setBagOpen(false)}
          className="fixed inset-0 z-50 bg-[#0F0F10]/65 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-white border-l border-[#E4E4E7] shadow-2xl flex flex-col justify-between"
          >
            <div className="px-6 py-5 border-b border-[#E4E4E7] bg-[#0F0F10] text-white flex items-center justify-between">
              <div>
                <h2 className="font-serif-editorial text-3xl font-semibold tracking-wide">
                  BAG
                </h2>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#DC2626] font-bold">
                  {totalBagItems} {totalBagItems === 1 ? 'Piece' : 'Pieces'} in Thela
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="p-2 rounded-full hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {reservationCode ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#DC2626] text-white flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif-editorial text-4xl font-semibold text-[#0F0F10]">
                    RESERVED.
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#71717A]">
                    ORDER {reservationCode} • KOMA ATELIER STUDIO
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReservationCode(null);
                      setBagOpen(false);
                    }}
                    className="mt-2 px-6 py-3 rounded-full bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : bagItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <ShoppingBag className="w-10 h-10 text-[#0F0F10]/25" />
                  <p className="font-serif-editorial text-2xl text-[#0F0F10]">
                    Your Thela is empty
                  </p>
                </div>
              ) : (
                bagItems.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 p-3.5 rounded-2xl bg-[#F8F7F4] border border-[#E4E4E7]"
                  >
                    <div className="relative w-18 h-24 rounded-xl overflow-hidden shrink-0 bg-[#18181B]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                              {item.lookName} • SIZE {item.size}
                            </span>
                            <h4 className="text-sm font-bold text-[#0F0F10] leading-snug">
                              {item.title}
                            </h4>
                          </div>
                          <span className="text-sm font-bold text-[#0F0F10]">
                            {formatINR(item.price * item.qty)}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 mt-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#0F0F10]/25"
                            style={{ backgroundColor: item.dye.swatchHex }}
                          />
                          <span className="text-[11px] text-[#71717A]">
                            {item.dye.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-full bg-white border border-[#E4E4E7]">
                          <button
                            type="button"
                            onClick={() => updateBagQty(item.key, -1)}
                            className="p-1.5 hover:text-[#DC2626]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateBagQty(item.key, 1)}
                            className="p-1.5 hover:text-[#DC2626]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => updateBagQty(item.key, -item.qty)}
                          className="text-[11px] font-medium text-[#71717A] hover:text-[#DC2626]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bagItems.length > 0 && !reservationCode && (
              <div className="p-6 border-t border-[#E4E4E7] bg-[#F8F7F4] space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#71717A]">
                    Subtotal
                  </span>
                  <span className="font-serif-editorial text-3xl font-semibold text-[#0F0F10]">
                    {formatINR(totalBagAmount)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const code = `KM-${Math.floor(1000 + Math.random() * 9000)}`;
                    setReservationCode(code);
                    setBagItems([]);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#DC2626] hover:bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.2em] transition-colors shadow-md"
                >
                  Reserve The Look
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}