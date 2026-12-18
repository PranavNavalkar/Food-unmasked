import type { NutritionFacts, ProductAnalysis } from '../types';
import { analyzeIngredientsData } from './ingredientAnalyzer';

export interface OpenFoodFactsResult {
  found: boolean;
  product?: ProductAnalysis;
  rawResponse?: any;
  errorMessage?: string;
}

export async function fetchProductByBarcode(
  barcode: string,
  declaredAllergies: string[] = []
): Promise<OpenFoodFactsResult> {
  const cleanBarcode = barcode.trim().replace(/[^0-9]/g, '');

  if (!cleanBarcode || cleanBarcode.length < 5) {
    return {
      found: false,
      errorMessage: 'Invalid barcode. Please check the number and try again.',
    };
  }

  try {
    const url = `https://world.openfoodfacts.org/api/v2/product/${cleanBarcode}.json`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'FoodLabelScannerAI - Web - Version 1.0 (https://foodlabel-ai.local)',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return {
          found: false,
          errorMessage: `Barcode ${cleanBarcode} was not found in the Open Food Facts global database. You can still scan the ingredient label directly with your camera.`,
        };
      }
      return {
        found: false,
        errorMessage: `Open Food Facts API error (Status ${response.status}). Please try again or enter ingredients manually.`,
      };
    }

    const data = await response.json();

    if (data.status !== 1 || !data.product) {
      return {
        found: false,
        errorMessage: `Barcode ${cleanBarcode} was not found in the Open Food Facts database. You can scan the ingredient label directly with your camera or enter the text manually.`,
      };
    }

    const prod = data.product;
    const productName = prod.product_name || prod.product_name_en || 'Product ' + cleanBarcode;
    const brand = prod.brands || prod.brand_owner || undefined;
    const rawIngredients = prod.ingredients_text || prod.ingredients_text_en || '';

    // Parse nutrition facts
    const nutriments = prod.nutriments || {};
    const nutrition: NutritionFacts = {
      calories: nutriments['energy-kcal_100g'] ?? nutriments['energy-kcal'] ?? undefined,
      fat: nutriments.fat_100g ?? undefined,
      saturatedFat: nutriments['saturated-fat_100g'] ?? undefined,
      carbohydrates: nutriments.carbohydrates_100g ?? undefined,
      sugars: nutriments.sugars_100g ?? undefined,
      fiber: nutriments.fiber_100g ?? undefined,
      protein: nutriments.proteins_100g ?? undefined,
      salt: nutriments.salt_100g ?? undefined,
      sodium: nutriments.sodium_100g ? Math.round(nutriments.sodium_100g * 1000) : undefined,
      servingSize: prod.serving_size || undefined,
    };

    const analysis = analyzeIngredientsData(
      productName,
      rawIngredients,
      nutrition,
      brand,
      cleanBarcode,
      'barcode',
      declaredAllergies
    );

    if (prod.image_front_url || prod.image_url) {
      analysis.imageUrl = prod.image_front_url || prod.image_url;
    }

    return {
      found: true,
      product: analysis,
      rawResponse: prod,
    };
  } catch (err: any) {
    console.error('Error fetching barcode from Open Food Facts:', err);
    return {
      found: false,
      errorMessage: err.message?.includes('Failed to fetch')
        ? 'Network error: Unable to connect to Open Food Facts database. Please check your internet connection.'
        : `Lookup failed: ${err.message || 'Unknown error'}`,
    };
  }
}
