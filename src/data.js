export const WA_NUMBER = ''; // e.g. '91XXXXXXXXXX'
const USE_DRAFT = false; // true shows the draft names/details below. Verify them first.

const DRAFT = [
  ['Raw Sprouted Plant Protein', '500g · 16 servings', 'Sprouted Golden Pea Isolate, Organic Brown Rice Protein, Moringa Leaf Powder, Raw Cacao, Green Cardamom, Papain & Bromelain.'],
  ['KSM-66 Ashwagandha & Brahmi', '120g · 40 servings', 'KSM-66 Ashwagandha Root Extract (5% Withanolides), Organic Brahmi Leaf, Roasted Cinnamon Bark, Black Pepper Extract.'],
  ['Morning Alkalizing Greens', '250g · 30 servings', 'Organic Wheatgrass, Spirulina, Wild Amla Berry, Pudina Mint Leaf, Ginger Root, Lemon Peel.'],
  ['Botanical Collagen Builder', '300g · 25 servings', 'L-Glycine, L-Proline, Bamboo Shoot Silica, Himalayan Sea Buckthorn, Hibiscus Petal, Tremella Mushroom.'],
];

export const BOTTLE = 'assets/rv-nutrifoods-bottle-cutout.webp';
export const LOGO = 'assets/rv-nutrifoods-logo-transparent.png';

export const PRODUCTS = [['Protein', 2450], ['Adaptogens', 1290], ['Daily Greens', 1680], ['Skin & Gut', 1890]].map(
  ([category, price], id) => ({
    id, category, price,
    images: [BOTTLE],
    name: USE_DRAFT ? DRAFT[id][0] : 'Product ' + (id + 1),
    size: USE_DRAFT ? DRAFT[id][1] : 'Size to be added',
    ingredients: USE_DRAFT ? DRAFT[id][2] : 'To be added.',
    desc: 'Description to be added.',
    nutrition: 'To be added.',
    serving: 'To be added.',
    directions: 'Follow the directions on the product label.',
  })
);

export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');
