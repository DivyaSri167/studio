import { PlaceHolderImages } from './placeholder-images';

// Types
export interface Occasion {
  id: string;
  name: string;
  imageId: string;
  priority_rank: number;
}

export interface Outfit {
  id: string;
  name: string;
  type: string;
  occasion_ids: string[];
  base_rating: number;
  imageId: string;
}

export interface ColorShade {
  id: string;
  name: string;
  hex: string;
}

export interface Combo {
  id: string;
  outfit_id: string;
  primary_color_id: string;
  secondary_color_id: string;
  combination_rating: number;
}

export interface Accessory {
  id: string;
  name: string;
  category: string;
  imageId: string;
}

export interface ComboAccessoryLink {
  combo_id: string;
  accessory_id: string;
  suitability_rating: number;
}

export interface NailPolish {
  id: string;
  combo_id: string;
  name: string;
  hex: string;
  imageId: string;
}

// Mock Data
const occasions: Occasion[] = [
  { id: 'occ1', name: 'Wedding - Sangeet', imageId: 'occ-1', priority_rank: 1 },
  { id: 'occ2', name: 'Office - Casual Friday', imageId: 'occ-2', priority_rank: 5 },
  { id: 'occ3', name: 'Diwali Celebration', imageId: 'occ-3', priority_rank: 2 },
  { id: 'occ4', name: 'Cocktail Party', imageId: 'occ-4', priority_rank: 3 },
  { id: 'occ5', name: 'Beach Vacation', imageId: 'occ-5', priority_rank: 7 },
  { id: 'occ6', name: 'Brunch Date', imageId: 'occ-6', priority_rank: 6 },
  { id: 'occ7', name: 'Formal Gala', imageId: 'occ-7', priority_rank: 4 },
  { id: 'occ8', name: 'Night Out Clubbing', imageId: 'occ-8', priority_rank: 9 },
  { id: 'occ9', name: 'Casual Road Trip', imageId: 'occ-9', priority_rank: 12 },
  { id: 'occ10', name: 'Garden Party', imageId: 'occ-10', priority_rank: 8 },
  { id: 'occ11', name: 'Art Gallery Opening', imageId: 'occ-11', priority_rank: 10 },
  { id: 'occ12', name: 'Music Festival', imageId: 'occ-12', priority_rank: 11 },
  { id: 'occ13', name: 'Religious Ceremony', imageId: 'occ-13', priority_rank: 13 },
  { id: 'occ14', name: 'Business Conference', imageId: 'occ-14', priority_rank: 14 },
  { id: 'occ15', name: 'Family Reunion', imageId: 'occ-15', priority_rank: 15 },
];

const outfits: Outfit[] = [
  { id: 'outfit1', name: 'Embroidered Lehenga Choli', type: 'Ethnic Set', occasion_ids: ['occ1', 'occ3', 'occ13'], base_rating: 4.8, imageId: 'outfit-1' },
  { id: 'outfit2', name: 'Smart Linen Blazer', type: 'Jacket', occasion_ids: ['occ2', 'occ6', 'occ11', 'occ14'], base_rating: 4.5, imageId: 'outfit-2' },
  { id: 'outfit3', name: 'Floor-length Anarkali', type: 'Ethnic Gown', occasion_ids: ['occ1', 'occ3', 'occ7'], base_rating: 4.9, imageId: 'outfit-3' },
  { id: 'outfit4', name: 'Sequined Bodycon Dress', type: 'Dress', occasion_ids: ['occ4', 'occ8'], base_rating: 4.6, imageId: 'outfit-4' },
  { id: 'outfit5', name: 'Flowy Maxi Dress', type: 'Dress', occasion_ids: ['occ5', 'occ10', 'occ15'], base_rating: 4.7, imageId: 'outfit-5' },
  { id: 'outfit6', name: 'A-Line Sundress', type: 'Dress', occasion_ids: ['occ6', 'occ10'], base_rating: 4.4, imageId: 'outfit-6' },
  { id: 'outfit7', name: 'Classic Evening Gown', type: 'Gown', occasion_ids: ['occ7'], base_rating: 5.0, imageId: 'outfit-7' },
  { id: 'outfit8', name: 'Metallic Camisole Top', type: 'Top', occasion_ids: ['occ4', 'occ8'], base_rating: 4.2, imageId: 'outfit-8' },
  { id: 'outfit9', name: 'Distressed Denim Jacket', type: 'Jacket', occasion_ids: ['occ9', 'occ12'], base_rating: 4.3, imageId: 'outfit-9' },
  { id: 'outfit10', name: 'Ruffled Floral Dress', type: 'Dress', occasion_ids: ['occ6', 'occ10', 'occ15'], base_rating: 4.6, imageId: 'outfit-10' },
];

const colorShades: ColorShade[] = [
  { id: 'c1', name: 'Mustard Yellow', hex: '#FFDB58' },
  { id: 'c2', name: 'Cerulean Blue', hex: '#2A52BE' },
  { id: 'c3', name: 'Blush Pink', hex: '#F1ABB9' },
  { id: 'c4', name: 'Emerald Green', hex: '#50C878' },
  { id: 'c5', name: 'Ruby Red', hex: '#E0115F' },
  { id: 'c6', name: 'Royal Purple', hex: '#7851A9' },
  { id: 'c7', name: 'Classic Ivory', hex: '#FFFFF0' },
  { id: 'c8', name: 'Charcoal Grey', hex: '#36454F' },
  { id: 'c9', name: 'Navy Blue', hex: '#000080' },
  { id: 'c10', name: 'Maroon', hex: '#800000' },
  { id: 'c11', name: 'Teal', hex: '#008080' },
  { id: 'c12', name: 'Lavender', hex: '#E6E6FA' },
  { id: 'c13', name: 'Coral', hex: '#FF7F50' },
  { id: 'c14', name: 'Mint Green', hex: '#98FF98' },
  { id: 'c15', name: 'Beige', hex: '#F5F5DC' },
  { id: 'c16', name: 'Gold', hex: '#FFD700' },
  { id: 'c17', name: 'Silver', hex: '#C0C0C0' },
  { id: 'c18', name: 'Rose Gold', hex: '#B76E79' },
  { id: 'c19', name: 'Peach', hex: '#FFE5B4' },
  { id: 'c20', name: 'Sky Blue', hex: '#87CEEB' },
  { id: 'c21', name: 'Olive Green', hex: '#808000' },
  { id: 'c22', name: 'Fuchsia', hex: '#FF00FF' },
  { id: 'c23', name: 'Turquoise', hex: '#40E0D0' },
  { id: 'c24', name: 'Black', hex: '#000000' },
  { id: 'c25', name: 'White', hex: '#FFFFFF' },
  { id: 'c26', name: 'Crimson', hex: '#DC143C' },
];

const combos: Combo[] = [
  { id: 'combo1', outfit_id: 'outfit1', primary_color_id: 'c5', secondary_color_id: 'c16', combination_rating: 4.9 },
  { id: 'combo2', outfit_id: 'outfit1', primary_color_id: 'c4', secondary_color_id: 'c18', combination_rating: 4.7 },
  { id: 'combo3', outfit_id: 'outfit2', primary_color_id: 'c15', secondary_color_id: 'c9', combination_rating: 4.8 },
  { id: 'combo4', outfit_id: 'outfit3', primary_color_id: 'c1', secondary_color_id: 'c10', combination_rating: 4.9 },
  { id: 'combo5', outfit_id: 'outfit4', primary_color_id: 'c24', secondary_color_id: 'c17', combination_rating: 4.8 },
];

const accessories: Accessory[] = [
  { id: 'acc1', name: 'Gold Jhumkas', category: 'Jewelry - Gold', imageId: 'acc-1' },
  { id: 'acc2', name: 'Tan Leather Tote', category: 'Bag', imageId: 'acc-2' },
  { id: 'acc3', name: 'Embellished Mojaris', category: 'Footwear - Flats', imageId: 'acc-3' },
  { id: 'acc4', name: 'Diamond Tennis Necklace', category: 'Jewelry - Diamond', imageId: 'acc-4' },
  { id: 'acc5', name: 'Black Stiletto Heels', category: 'Footwear - Heels', imageId: 'acc-5' },
  { id: 'acc6', name: 'Silver Box Clutch', category: 'Bag', imageId: 'acc-6' },
  { id: 'acc7', name: 'Cat-eye Sunglasses', category: 'Eyewear', imageId: 'acc-7' },
  { id: 'acc8', name: 'Espadrille Wedges', category: 'Footwear - Heels', imageId: 'acc-8' },
  { id: 'acc9', name: 'Layered Boho Bracelets', category: 'Jewelry - Fashion', imageId: 'acc-9' },
  { id: 'acc10', name: 'Classic Pearl Studs', category: 'Jewelry - Pearl', imageId: 'acc-10' },
  { id: 'acc11', name: 'Statement Silver Ring', category: 'Jewelry - Silver', imageId: 'acc-11' },
  { id: 'acc12', name: 'Nude Block Heels', category: 'Footwear - Heels', imageId: 'acc-12' },
  { id: 'acc13', name: 'Delicate Gold Pendant', category: 'Jewelry - Gold', imageId: 'acc-13' },
  { id: 'acc14', name: 'Sling Crossbody Bag', category: 'Bag', imageId: 'acc-14' },
  { id: 'acc15', name: 'Large Hoop Earrings', category: 'Jewelry - Fashion', imageId: 'acc-15' },
];

const comboAccessoryLinks: ComboAccessoryLink[] = [
  { combo_id: 'combo1', accessory_id: 'acc1', suitability_rating: 5.0 },
  { combo_id: 'combo1', accessory_id: 'acc3', suitability_rating: 4.8 },
  { combo_id: 'combo1', accessory_id: 'acc13', suitability_rating: 4.5 },
  { combo_id: 'combo1', accessory_id: 'acc6', suitability_rating: 4.2 },
  { combo_id: 'combo1', accessory_id: 'acc5', suitability_rating: 4.0 },
  { combo_id: 'combo1', accessory_id: 'acc10', suitability_rating: 3.8 },
  { combo_id: 'combo3', accessory_id: 'acc2', suitability_rating: 4.9 },
  { combo_id: 'combo3', accessory_id: 'acc12', suitability_rating: 4.7 },
  { combo_id: 'combo3', accessory_id: 'acc7', suitability_rating: 4.6 },
  { combo_id: 'combo3', accessory_id: 'acc10', suitability_rating: 4.5 },
  { combo_id: 'combo3', accessory_id: 'acc14', suitability_rating: 4.4 },
  { combo_id: 'combo3', accessory_id: 'acc15', suitability_rating: 4.0 },
  { combo_id: 'combo5', accessory_id: 'acc4', suitability_rating: 4.9 },
  { combo_id: 'combo5', accessory_id: 'acc5', suitability_rating: 4.8 },
  { combo_id: 'combo5', accessory_id: 'acc6', suitability_rating: 4.7 },
  { combo_id: 'combo5', accessory_id: 'acc11', suitability_rating: 4.5 },
  { combo_id: 'combo5', accessory_id: 'acc15', suitability_rating: 4.2 },
];

const nailPolishes: NailPolish[] = [
  { id: 'np1', combo_id: 'combo1', name: 'Classic Red', hex: '#FF0000', imageId: 'np-1' },
  { id: 'np2', combo_id: 'combo2', name: 'Shimmery Gold', hex: '#CFB53B', imageId: 'np-3' },
  { id: 'np3', combo_id: 'combo3', name: 'French Nude', hex: '#EEDC تقریباً', imageId: 'np-2' },
  { id: 'np4', combo_id: 'combo4', name: 'Deep Maroon', hex: '#800000', imageId: 'np-1' },
  { id: 'np5', combo_id: 'combo5', name: 'Glossy Black', hex: '#000000', imageId: 'np-2' },
];

// Data-fetching Functions
export function getOccasions(): Occasion[] {
  return occasions.sort((a, b) => a.priority_rank - b.priority_rank);
}

export function getTopRatedOutfitForOccasion(occasionId: string): Outfit | null {
  const occasionOutfits = outfits.filter(o => o.occasion_ids.includes(occasionId));
  if (occasionOutfits.length === 0) return null;
  return occasionOutfits.reduce((top, current) => current.base_rating > top.base_rating ? current : top);
}

export function getColorCombosForOutfit(outfitId: string) {
  const outfitCombos = combos.filter(c => c.outfit_id === outfitId);
  
  // Create more combos dynamically for demonstration to reach 25+
  const baseCombos = outfitCombos.length > 0 ? outfitCombos : [
      { id: 'combo-dyn-1', outfit_id: outfitId, primary_color_id: 'c24', secondary_color_id: 'c25', combination_rating: 4.5 }
  ];

  let dynamicCombos = [...baseCombos];
  
  // Fill with random combinations if we don't have enough
  while(dynamicCombos.length < 26) {
    const randomColor1 = colorShades[Math.floor(Math.random() * colorShades.length)];
    const randomColor2 = colorShades[Math.floor(Math.random() * colorShades.length)];
    if(randomColor1.id !== randomColor2.id && !dynamicCombos.some(c => c.primary_color_id === randomColor1.id && c.secondary_color_id === randomColor2.id)) {
      dynamicCombos.push({
        id: `combo-dyn-${dynamicCombos.length + 1}`,
        outfit_id: outfitId,
        primary_color_id: randomColor1.id,
        secondary_color_id: randomColor2.id,
        combination_rating: Math.round((Math.random() * 2 + 3) * 10) / 10 // rating between 3.0 and 5.0
      });
    }
  }

  return dynamicCombos.map(combo => {
    const primaryColor = colorShades.find(cs => cs.id === combo.primary_color_id);
    const secondaryColor = colorShades.find(cs => cs.id === combo.secondary_color_id);
    return {
      ...combo,
      primaryColor: primaryColor || { id: 'c0', name: 'Unknown', hex: '#808080' },
      secondaryColor: secondaryColor || { id: 'c0', name: 'Unknown', hex: '#808080' },
    };
  }).sort((a, b) => b.combination_rating - a.combination_rating);
}

export function getAccessoriesForCombo(comboId: string) {
  const links = comboAccessoryLinks.filter(l => l.combo_id === comboId);
  
  // If no specific links, provide some defaults
  if (links.length < 5) {
      const defaultAccessories = ['acc10', 'acc12', 'acc13', 'acc14', 'acc15'];
      for(let i=0; i < 5; i++) {
          if(!links.some(l => l.accessory_id === defaultAccessories[i])) {
              links.push({ combo_id: comboId, accessory_id: defaultAccessories[i], suitability_rating: 4.0 - i * 0.1 });
          }
      }
  }

  return links
    .sort((a, b) => b.suitability_rating - a.suitability_rating)
    .slice(0, 5)
    .map(link => {
      const accessory = accessories.find(a => a.id === link.accessory_id);
      return {
        ...accessory,
        suitability_rating: link.suitability_rating
      };
    });
}

export function getNailPolishForCombo(comboId: string): NailPolish | null {
  return nailPolishes.find(np => np.combo_id === comboId) || { id: 'np-default', combo_id: comboId, name: 'Sheer Nude', hex: '#F1DED3', imageId: 'np-2' };
}

export const findImage = (imageId: string) => {
    return PlaceHolderImages.find(img => img.id === imageId);
};
