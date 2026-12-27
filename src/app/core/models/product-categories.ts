export interface ProductCategory {
  name: string;
  displayName: string;
  icon: string;
  description: string;
  subCategories: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    name: 'RO Plant',
    displayName: 'RO Plan',
    icon: 'fas fa-filter',
    description: 'Commercial and industrial reverse-osmosis water treatment plants.',
    subCategories: ['Commercial', 'Industries']
  },
  {
    name: 'Atta Chakki',
    displayName: 'Aata Chaki',
    icon: 'fas fa-cogs',
    description: 'Commercial and industrial flour-milling equipment.',
    subCategories: ['Commercial', 'Industries']
  },
  {
    name: 'Geyser',
    displayName: 'Gyaser',
    icon: 'fas fa-fire',
    description: 'Electric and gas water-heating products.',
    subCategories: ['Electric', 'Gas']
  }
];
