import type { ProductAnalysis } from '../types';
import { analyzeIngredientsData } from '../services/ingredientAnalyzer';

export const SAMPLE_PRODUCTS: ProductAnalysis[] = [
  analyzeIngredientsData(
    'Artisan Berry & Almond Crunchy Granola',
    'Whole grain rolled oats (55%), raw honey, toasted almonds (8%), cold-pressed sunflower oil, dried cranberries (cranberries, cane sugar, sunflower oil), pumpkin seeds, chia seeds, ground cinnamon, natural sea salt, tocopherols (Vitamin E for freshness).',
    {
      calories: 420,
      fat: 14.2,
      saturatedFat: 1.8,
      carbohydrates: 58.5,
      sugars: 11.2,
      fiber: 7.8,
      protein: 10.4,
      salt: 0.22,
      sodium: 88,
      servingSize: '45g',
    },
    'Pure Harvest Botanicals',
    '8901234567890',
    'sample'
  ),
  analyzeIngredientsData(
    'Sparkling Citrus Berry Soda',
    'Carbonated purified water, high fructose corn syrup, concentrated apple juice, citric acid (E330), natural citrus flavors, sodium benzoate (E211 to preserve freshness), potassium sorbate (E202), sucralose (E955), caramel color IV (E150d).',
    {
      calories: 145,
      fat: 0,
      saturatedFat: 0,
      carbohydrates: 36,
      sugars: 34.5,
      fiber: 0,
      protein: 0,
      salt: 0.08,
      sodium: 32,
      servingSize: '330ml',
    },
    'FizzCraft Naturals',
    '7350083812019',
    'sample'
  ),
  analyzeIngredientsData(
    'Almond Crunch Plant Protein Bar',
    'Plant protein blend (pea protein isolate, brown rice protein), soluble tapioca fiber, almond butter, dark chocolate coating (cocoa mass, cane sugar, cocoa butter, soy lecithin E322, natural vanilla), roasted peanuts, vegetable glycerin, sea salt, xanthan gum (E415), stevia leaf extract.',
    {
      calories: 210,
      fat: 8.5,
      saturatedFat: 2.1,
      carbohydrates: 18.0,
      sugars: 3.5,
      fiber: 9.0,
      protein: 16.0,
      salt: 0.38,
      sodium: 152,
      servingSize: '60g',
    },
    'NutriFit Core',
    '0049000000450',
    'sample'
  ),
  analyzeIngredientsData(
    'Organic Barista Whole Oat Drink',
    'Purified water, organic whole Swedish oats (12%), cold-pressed sunflower oil, sea salt, dipotassium phosphate (acidity regulator E340), calcium carbonate.',
    {
      calories: 59,
      fat: 2.8,
      saturatedFat: 0.3,
      carbohydrates: 6.6,
      sugars: 3.8,
      fiber: 0.8,
      protein: 1.0,
      salt: 0.10,
      sodium: 40,
      servingSize: '100ml',
    },
    'Nordic Pure Harvest',
    '7394376616037',
    'sample'
  ),
  analyzeIngredientsData(
    'Ultra-Processed Hazelnut Cocoa Spread',
    'Sugar (56%), palm oil, hazelnuts (13%), skimmed milk powder (8.7%), fat-reduced cocoa (7.4%), emulsifier: lecithins (soya) (E322), vanillin (artificial flavouring).',
    {
      calories: 539,
      fat: 30.9,
      saturatedFat: 10.6,
      carbohydrates: 57.5,
      sugars: 56.3,
      fiber: 3.0,
      protein: 6.3,
      salt: 0.11,
      sodium: 44,
      servingSize: '100g',
    },
    'SweetTreats Confectionery',
    '8000500179864',
    'sample'
  ),
];
