import type {
  IngredientItem,
  NutritionFacts,
  AllergenMatch,
  HealthScoreBreakdown,
  ProductAnalysis
} from '../types';
import { findLibraryItem } from './ingredientDatabase';

// Standard 14 major allergens
export const MAJOR_ALLERGENS = [
  { name: 'Milk / Dairy', keywords: ['milk', 'whey', 'casein', 'caseinate', 'lactose', 'butter', 'cream', 'cheese', 'yogurt', 'dairy', 'curd'] },
  { name: 'Eggs', keywords: ['egg', 'albumin', 'globulin', 'ovomucin', 'lysozyme', 'mayonnaise', 'yolk'] },
  { name: 'Peanuts', keywords: ['peanut', 'groundnut', 'arachis'] },
  { name: 'Tree Nuts', keywords: ['almond', 'walnut', 'cashew', 'hazelnut', 'pecan', 'pistachio', 'macadamia', 'brazil nut', 'chestnut'] },
  { name: 'Wheat / Gluten', keywords: ['wheat', 'gluten', 'barley', 'rye', 'spelt', 'kamut', 'semolina', 'durum', 'farina', 'malt'] },
  { name: 'Soy', keywords: ['soy', 'soya', 'soybean', 'edamame', 'tofu', 'tempeh', 'lecithin (soy)'] },
  { name: 'Fish', keywords: ['fish', 'cod', 'salmon', 'tuna', 'anchovy', 'tilapia', 'halibut', 'mackerel'] },
  { name: 'Crustaceans / Shellfish', keywords: ['shrimp', 'prawn', 'crab', 'lobster', 'crayfish', 'shellfish'] },
  { name: 'Molluscs', keywords: ['clam', 'mussel', 'oyster', 'squid', 'octopus', 'snail'] },
  { name: 'Sesame', keywords: ['sesame', 'tahini', 'sesamum'] },
  { name: 'Sulfites', keywords: ['sulfite', 'sulphite', 'sulfur dioxide', 'sodium metabisulfite', 'e220', 'e221', 'e222', 'e223', 'e224', 'e228'] },
  { name: 'Mustard', keywords: ['mustard', 'sinapis'] },
  { name: 'Celery', keywords: ['celery', 'celeriac'] },
  { name: 'Lupin', keywords: ['lupin', 'lupine'] },
];

/**
 * Clean and split raw ingredient string by commas or semicolons, respecting nested parentheses
 */
export function splitIngredients(rawText: string): string[] {
  if (!rawText) return [];

  // Remove common prefixes like "Ingredients:" or "Contains:"
  let cleanText = rawText
    .replace(/^(ingredients|ingredient list|composition|contains|ingr\.)\s*[:\-]/i, '')
    .trim();

  const results: string[] = [];
  let current = '';
  let parenDepth = 0;

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    if (char === '(' || char === '[' || char === '{') {
      parenDepth++;
      current += char;
    } else if (char === ')' || char === ']' || char === '}') {
      parenDepth = Math.max(0, parenDepth - 1);
      current += char;
    } else if ((char === ',' || char === ';' || char === '•' || char === '.') && parenDepth === 0) {
      const trimmed = current.trim();
      if (trimmed.length > 1) {
        results.push(trimmed);
      }
      current = '';
    } else {
      current += char;
    }
  }

  if (current.trim().length > 1) {
    results.push(current.trim());
  }

  return results;
}

/**
 * Classify a single ingredient against known database and patterns
 */
export function parseSingleIngredient(rawIngredient: string, index: number): IngredientItem {
  const cleanName = rawIngredient.replace(/^[-*•\s]+/, '').trim();
  const lower = cleanName.toLowerCase();

  // Try matching against our rich library
  const libMatch = findLibraryItem(lower);
  if (libMatch) {
    return {
      id: `ing-${index}-${Date.now()}`,
      name: cleanName,
      cleanName: libMatch.name,
      category: libMatch.category.toLowerCase() as any,
      purpose: libMatch.commonUses,
      safetyStatus: libMatch.safetyStatus,
      description: libMatch.description,
      eNumber: libMatch.eNumber,
      isAllergen: !!libMatch.potentialAllergen,
      allergenType: libMatch.potentialAllergen,
      considerations: libMatch.considerations,
      verified: libMatch.verified,
    };
  }

  // Detect E-numbers (e.g., E330, E-250, INS 415)
  const eNumberMatch = cleanName.match(/\b(E[- ]?[0-9]{3,4}[a-z]?|INS\s*[0-9]{3,4}[a-z]?)\b/i);
  const detectedENumber = eNumberMatch ? eNumberMatch[0].toUpperCase().replace(/\s+/g, '') : undefined;

  // Check allergen patterns
  let isAllergen = false;
  let allergenType: string | undefined = undefined;

  for (const allergen of MAJOR_ALLERGENS) {
    for (const kw of allergen.keywords) {
      const regex = new RegExp(`\\b${kw}\\b`, 'i');
      if (regex.test(lower)) {
        isAllergen = true;
        allergenType = allergen.name;
        break;
      }
    }
    if (isAllergen) break;
  }

  // Check if it's an additive, preservative or stabilizer
  let category: IngredientItem['category'] = 'general';
  let safetyStatus: IngredientItem['safetyStatus'] = 'informational';
  let description = 'Natural or standard food ingredient.';

  if (isAllergen) {
    safetyStatus = 'allergen_alert';
    category = 'allergen';
    description = `Potential major food allergen (${allergenType}).`;
  } else if (detectedENumber || /preservative|emulsifier|stabilizer|color|colour|flavor|flavouring|antioxidant|acid/i.test(lower)) {
    category = 'additive';
    description = detectedENumber ? `Recognized food additive standard (${detectedENumber}).` : 'Functional food additive or processing aid.';
    safetyStatus = 'informational';
  } else if (/sugar|syrup|dextrose|sucrose|fructose|maltodextrin|honey|stevia/i.test(lower)) {
    category = 'sweetener';
    description = 'Sweetening agent or caloric carbohydrate source.';
  } else if (/oil|fat|butter|margarine|shortening/i.test(lower)) {
    category = 'natural';
    description = 'Dietary lipid or oil source.';
  }

  return {
    id: `ing-${index}-${Date.now()}`,
    name: cleanName,
    cleanName: cleanName,
    category,
    safetyStatus,
    description,
    eNumber: detectedENumber,
    isAllergen,
    allergenType,
    verified: false,
  };
}

/**
 * Transparent Health Score Calculation
 * Based on transparent nutritional balance (FSA / Nutri-Score principles):
 * Positive points: Fiber, Protein, Low sugar/sodium
 * Negative points: High sugars, High saturated fat, Excessive sodium, High calorie density
 */
export function calculateHealthScore(nutrition?: NutritionFacts, additivesCount = 0): HealthScoreBreakdown {
  if (!nutrition || (nutrition.calories === undefined && nutrition.sugars === undefined && nutrition.sodium === undefined)) {
    return {
      score: 50,
      grade: 'C',
      label: 'Moderate / Incomplete Data',
      color: '#F59E0B',
      points: { negativePoints: 0, positivePoints: 0 },
      explanation: [
        'Essential nutrition data (calories, sugar, sodium) was not fully available on this label.',
        'Score is a baseline estimate. For complete accuracy, check the printed nutrition table.'
      ],
      isEstimated: true,
    };
  }

  let negScore = 0;
  let posScore = 0;
  const explanations: string[] = [];

  // Sugar assessment (per 100g)
  const sugars = nutrition.sugars ?? 0;
  if (sugars <= 4.5) {
    posScore += 15;
    explanations.push(`Low sugar content (${sugars}g/100g) contributes positively.`);
  } else if (sugars > 22.5) {
    negScore += 25;
    explanations.push(`High sugar content (${sugars}g/100g) reduces the score.`);
  } else if (sugars > 10) {
    negScore += 12;
    explanations.push(`Moderate sugar content (${sugars}g/100g).`);
  }

  // Saturated Fat assessment
  const satFat = nutrition.saturatedFat ?? 0;
  if (satFat <= 1.5) {
    posScore += 15;
    explanations.push(`Low saturated fat (${satFat}g/100g) is beneficial for cardiovascular balance.`);
  } else if (satFat > 5.0) {
    negScore += 20;
    explanations.push(`Contains higher saturated fat (${satFat}g/100g).`);
  }

  // Salt / Sodium assessment
  const salt = nutrition.salt ?? ((nutrition.sodium ?? 0) * 2.5 / 1000);
  if (salt <= 0.3) {
    posScore += 15;
    explanations.push(`Very low sodium/salt (${salt.toFixed(2)}g/100g).`);
  } else if (salt > 1.5) {
    negScore += 20;
    explanations.push(`Elevated salt level (${salt.toFixed(2)}g/100g).`);
  } else if (salt > 0.8) {
    negScore += 10;
    explanations.push(`Moderate salt level (${salt.toFixed(2)}g/100g).`);
  }

  // Protein assessment
  const protein = nutrition.protein ?? 0;
  if (protein >= 8.0) {
    posScore += 20;
    explanations.push(`High in protein (${protein}g/100g), supporting satiety and muscle maintenance.`);
  } else if (protein >= 4.0) {
    posScore += 10;
    explanations.push(`Good source of dietary protein (${protein}g/100g).`);
  }

  // Fiber assessment
  const fiber = nutrition.fiber ?? 0;
  if (fiber >= 6.0) {
    posScore += 20;
    explanations.push(`High dietary fiber (${fiber}g/100g), beneficial for gut microbiome.`);
  } else if (fiber >= 3.0) {
    posScore += 10;
    explanations.push(`Contains beneficial dietary fiber (${fiber}g/100g).`);
  }

  // Base score 65, adjusted by positive - negative
  let calculated = Math.min(100, Math.max(10, Math.round(60 + posScore - negScore)));

  // If heavy additives
  if (additivesCount >= 4) {
    calculated = Math.max(10, calculated - 5);
    explanations.push(`Contains multiple formulated additives (${additivesCount} identified).`);
  }

  let grade: 'A' | 'B' | 'C' | 'D' | 'E';
  let label: string;
  let color: string;

  if (calculated >= 80) {
    grade = 'A';
    label = 'Excellent Nutritional Quality';
    color = '#168A45'; // Primary green
  } else if (calculated >= 65) {
    grade = 'B';
    label = 'Good Nutritional Balance';
    color = '#52C263';
  } else if (calculated >= 45) {
    grade = 'C';
    label = 'Moderate Balance';
    color = '#F59E0B';
  } else if (calculated >= 25) {
    grade = 'D';
    label = 'Review Consumption';
    color = '#EA580C';
  } else {
    grade = 'E';
    label = 'High in Saturated Fat / Sugar / Salt';
    color = '#DC2626';
  }

  return {
    score: calculated,
    grade,
    label,
    color,
    points: {
      negativePoints: negScore,
      positivePoints: posScore,
    },
    explanation: explanations,
    isEstimated: false,
  };
}

/**
 * Match parsed ingredients against user's declared allergies
 */
export function matchDeclaredAllergies(
  ingredients: IngredientItem[],
  declaredAllergies: string[]
): AllergenMatch[] {
  if (!declaredAllergies || declaredAllergies.length === 0) return [];

  const matches: AllergenMatch[] = [];

  for (const declared of declaredAllergies) {
    const declaredLower = declared.toLowerCase().trim();
    // Find corresponding keyword set in MAJOR_ALLERGENS if matching standard allergen
    const allergenDef = MAJOR_ALLERGENS.find(a => 
      a.name.toLowerCase().includes(declaredLower) || declaredLower.includes(a.name.toLowerCase())
    );

    for (const item of ingredients) {
      const itemLower = item.name.toLowerCase();
      let isHit = false;

      // 1. Direct name match
      if (itemLower.includes(declaredLower) || declaredLower.includes(itemLower)) {
        isHit = true;
      }

      // 2. Keyword group match
      if (!isHit && allergenDef) {
        for (const kw of allergenDef.keywords) {
          const kwRegex = new RegExp(`\\b${kw}\\b`, 'i');
          if (kwRegex.test(itemLower)) {
            isHit = true;
            break;
          }
        }
      }

      // 3. Tagged allergenType match
      if (!isHit && item.allergenType && item.allergenType.toLowerCase().includes(declaredLower)) {
        isHit = true;
      }

      if (isHit) {
        // Prevent duplicate allergen-ingredient pairs
        if (!matches.some(m => m.allergen === declared && m.matchedIngredient === item.name)) {
          matches.push({
            allergen: declared,
            matchedIngredient: item.name,
            severity: 'high',
            note: `Product ingredient "${item.name}" matches your declared allergy "${declared}". Please verify full product packaging.`
          });
        }
      }
    }
  }

  return matches;
}

/**
 * Perform comprehensive analysis of raw ingredients string and optional nutrition facts
 */
export function analyzeIngredientsData(
  productName: string,
  rawIngredientsText: string,
  nutrition?: NutritionFacts,
  brand?: string,
  barcode?: string,
  source: 'camera_ocr' | 'barcode' | 'manual' | 'sample' = 'manual',
  declaredAllergies: string[] = []
): ProductAnalysis {
  const rawList = splitIngredients(rawIngredientsText);
  const parsedIngredients = rawList.map((str, idx) => parseSingleIngredient(str, idx));

  // Extract additives
  const additives = parsedIngredients.filter(i => 
    i.category === 'additive' || i.category === 'preservative' || i.category === 'colorant' || i.category === 'emulsifier' || !!i.eNumber
  );

  // Extract allergens found
  const allergensFoundSet = new Set<string>();
  parsedIngredients.forEach(i => {
    if (i.isAllergen && i.allergenType) {
      allergensFoundSet.add(i.allergenType);
    }
  });

  // Match declared allergies
  const allergenMatches = matchDeclaredAllergies(parsedIngredients, declaredAllergies);

  // Calculate Health Score
  const healthScore = calculateHealthScore(nutrition, additives.length);

  return {
    id: `scan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    productName: productName.trim() || 'Scanned Food Product',
    brand: brand?.trim(),
    barcode,
    ingredientsRaw: rawIngredientsText,
    parsedIngredients,
    additives,
    allergensFound: Array.from(allergensFoundSet),
    allergenMatches,
    nutritionFacts: nutrition,
    healthScore,
    source,
    timestamp: Date.now(),
  };
}
