export type SafetyStatus = 'informational' | 'review' | 'allergen_alert';

export interface IngredientItem {
  id: string;
  name: string;
  cleanName: string;
  category: 'additive' | 'preservative' | 'sweetener' | 'emulsifier' | 'colorant' | 'allergen' | 'natural' | 'nutrient' | 'general';
  purpose?: string;
  safetyStatus: SafetyStatus;
  description: string;
  eNumber?: string;
  isAllergen?: boolean;
  allergenType?: string;
  considerations?: string;
  verified: boolean;
}

export interface NutritionFacts {
  calories?: number; // kcal per 100g or serving
  fat?: number; // g
  saturatedFat?: number; // g
  carbohydrates?: number; // g
  sugars?: number; // g
  fiber?: number; // g
  protein?: number; // g
  salt?: number; // g
  sodium?: number; // mg
  servingSize?: string;
}

export interface AllergenMatch {
  allergen: string;
  matchedIngredient: string;
  severity: 'high' | 'medium';
  note: string;
}

export interface HealthScoreBreakdown {
  score: number; // 0 - 100
  grade: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string;
  color: string;
  points: {
    negativePoints: number; // sugars, saturated fat, sodium, calories
    positivePoints: number; // fiber, protein, healthy ratio
  };
  explanation: string[];
  isEstimated: boolean;
}

export interface ProductAnalysis {
  id: string;
  productName: string;
  brand?: string;
  barcode?: string;
  imageUrl?: string;
  ingredientsRaw: string;
  parsedIngredients: IngredientItem[];
  additives: IngredientItem[];
  allergensFound: string[];
  allergenMatches: AllergenMatch[];
  nutritionFacts?: NutritionFacts;
  healthScore?: HealthScoreBreakdown;
  source: 'camera_ocr' | 'barcode' | 'manual' | 'sample';
  timestamp: number;
}

export interface UserProfile {
  uid?: string;
  email?: string;
  displayName?: string;
  age?: number;
  dietaryPreferences: string[];
  declaredAllergies: string[];
  nutritionPreferences?: {
    lowSugar?: boolean;
    lowSodium?: boolean;
    highProtein?: boolean;
    lowFat?: boolean;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: number;
  suggestions?: string[];
}

export const TYPES_VERSION = '1.0.0';

