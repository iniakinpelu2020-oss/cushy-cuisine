export type Category = 'Mains' | 'Sides' | 'Combos' | 'Friday Pre-Order'

export type Availability = 'Available Today' | 'Order for Friday'

export interface Dish {
  id: string
  name: string
  description: string
  price: number
  category: Category
  availability: Availability
  image: string
  tag?: string
}

export const WHATSAPP_NUMBER = '2349154106858'
export const DISPLAY_PHONE = '+234 915 410 6858'

/** Pexels CDN photos — free to use, no attribution required. */
const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`

export const whatsappLink = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const naira = (value: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(value)

export const CATEGORIES: Category[] = ['Mains', 'Sides', 'Combos', 'Friday Pre-Order']

export const DISHES: Dish[] = [
  {
    id: 'party-jollof',
    name: 'Smoky Party Jollof',
    description: 'Long-grain rice cooked down in pepper base, served with charred chicken and sautéed peppers.',
    price: 3500,
    category: 'Mains',
    availability: 'Available Today',
    image: photo(40262791),
    tag: 'Guest favourite',
  },
  {
    id: 'native-fried-rice',
    name: 'Native Fried Rice',
    description: 'Ife-style fried rice with liver, sweetcorn, carrots and a side of coleslaw.',
    price: 3800,
    category: 'Mains',
    availability: 'Available Today',
    image: photo(40262783),
  },
  {
    id: 'jollof-fish-skewers',
    name: 'Jollof, Fish & Suya Skewers',
    description: 'Jollof rice with grilled fish, suya skewers and onion rings — the full Ife plate.',
    price: 5200,
    category: 'Mains',
    availability: 'Available Today',
    image: photo(13915043),
    tag: 'Local classic',
  },
  {
    id: 'dodo',
    name: 'Sweet Fried Dodo',
    description: 'Ripe plantain fried to order until the edges caramelise, finished with a warm pepper glaze.',
    price: 2500,
    category: 'Sides',
    availability: 'Available Today',
    image: photo(35136066),
  },
  {
    id: 'puff-puff',
    name: 'Puff Puff (6 pieces)',
    description: 'Soft, golden puff puff fried fresh — the perfect side for the Friday box.',
    price: 1000,
    category: 'Sides',
    availability: 'Available Today',
    image: photo(13915068),
  },
  {
    id: 'ife-lunch-combo',
    name: 'Ife Lunch Combo',
    description: 'Jollof, dodo and a chilled drink, packed for the campus or office lunch run.',
    price: 6500,
    category: 'Combos',
    availability: 'Available Today',
    image: photo(17952748),
    tag: 'Best value',
  },
  {
    id: 'family-bowl',
    name: 'Family Bowl (feeds 4)',
    description: 'A generous mound of jollof with dodo and stew — enough for the whole table.',
    price: 18000,
    category: 'Combos',
    availability: 'Order for Friday',
    image: photo(17952745),
  },
  {
    id: 'small-chops-box',
    name: 'Friday Small Chops Box',
    description: 'Puff puff, samosa, spring rolls and peppered gizzard packed into one party box.',
    price: 7500,
    category: 'Friday Pre-Order',
    availability: 'Order for Friday',
    image: photo(13915068),
    tag: 'Friday drop',
  },
  {
    id: 'friday-jollof-batch',
    name: 'Friday Jollof Batch (5 plates)',
    description: 'Five packed plates of party jollof with chicken — perfect for the office or a small owambe.',
    price: 16000,
    category: 'Friday Pre-Order',
    availability: 'Order for Friday',
    image: photo(40262791),
  },
  {
    id: 'friday-grill-platter',
    name: 'Friday Grill Platter',
    description: 'Charred chicken quarters, grilled fish and dodo, plated for sharing.',
    price: 12000,
    category: 'Friday Pre-Order',
    availability: 'Order for Friday',
    image: photo(13915043),
  },
]
