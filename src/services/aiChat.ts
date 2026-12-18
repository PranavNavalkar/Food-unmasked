import type { ProductAnalysis, ChatMessage } from '../types';
import { INGREDIENT_LIBRARY_DATA } from './ingredientDatabase';

export interface ChatResponse {
  text: string;
  isRealAI: boolean;
  suggestions: string[];
}

/**
 * Intelligent AI Chat handler with offline knowledge base fallback
 */
export async function getFoodLabelAiReply(
  userQuery: string,
  currentProduct?: ProductAnalysis | null,
  chatHistory: ChatMessage[] = []
): Promise<ChatResponse> {
  const queryLower = userQuery.toLowerCase().trim();
  const aiEndpoint = import.meta.env.VITE_AI_API_ENDPOINT;

  // 1. Try secure backend if configured
  if (aiEndpoint) {
    try {
      const response = await fetch(aiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: userQuery,
          currentProduct,
          history: chatHistory.slice(-4),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          return {
            text: data.reply,
            isRealAI: true,
            suggestions: data.suggestions || [
              'What do the food additives mean?',
              'Is this product high in sugar?',
              'Does it contain common allergens?'
            ],
          };
        }
      }
    } catch (err) {
      console.warn('AI Backend unreachable, falling back to built-in food science engine:', err);
    }
  }

  // 2. Built-in Food Science Knowledge Assistant (Clearly labeled educational assistant)
  const isGreeting = /^(hi|hello|hey|greetings|help)\b/i.test(queryLower);
  if (isGreeting) {
    return {
      text: `Hello! I am **FoodLabel AI (Educational Assistant)**. 

I can explain any food ingredient, review additives like preservatives and emulsifiers, clarify nutrition facts, and check for declared allergens. 

${currentProduct ? `You are currently viewing **${currentProduct.productName}** (${currentProduct.healthScore?.label || 'Score: ' + currentProduct.healthScore?.score}). Feel free to ask anything about this product!` : 'What would you like to inspect today?'}`,
      isRealAI: false,
      suggestions: currentProduct
        ? [
            `Explain the additives in ${currentProduct.productName}`,
            `Is this suitable for low-sugar diets?`,
            `Are there allergens I should watch for?`
          ]
        : [
            'What is Monosodium Glutamate (MSG)?',
            'Is Citric Acid safe to eat daily?',
            'How are Health Scores calculated?'
          ],
    };
  }

  // 3. Questions about current product additives
  if (queryLower.includes('additive') || queryLower.includes('preservative') || queryLower.includes('e-number')) {
    if (currentProduct && currentProduct.additives.length > 0) {
      const additiveNames = currentProduct.additives.map(a => `• **${a.name}** (${a.category}): ${a.description}`).join('\n');
      return {
        text: `Here is the additive breakdown for **${currentProduct.productName}**:\n\n${additiveNames}\n\n*Note: Food additives are strictly regulated by food authorities (such as EFSA, FDA, FSSAI). They serve specific technical roles like preserving freshness or stabilizing textures and are not automatically harmful.*`,
        isRealAI: false,
        suggestions: ['Is this safe for kids?', 'What are the sugar levels?', 'Check allergen matches'],
      };
    } else if (currentProduct) {
      return {
        text: `Great news! **${currentProduct.productName}** does not appear to contain any synthetic preservatives or additives identified in our standard database.`,
        isRealAI: false,
        suggestions: ['What about sodium and fat?', 'Show full ingredients'],
      };
    }
  }

  // 4. Questions about sugar, sodium, fat, calories
  if (queryLower.includes('sugar') || queryLower.includes('sodium') || queryLower.includes('salt') || queryLower.includes('fat') || queryLower.includes('calorie')) {
    if (currentProduct && currentProduct.nutritionFacts) {
      const n = currentProduct.nutritionFacts;
      return {
        text: `Here is the key nutritional summary for **${currentProduct.productName}**:
• **Calories:** ${n.calories !== undefined ? `${n.calories} kcal` : 'Not specified'}
• **Sugars:** ${n.sugars !== undefined ? `${n.sugars}g` : 'Not specified'} ${n.sugars && n.sugars > 15 ? '(⚠️ Higher in sugar)' : '(Healthy range)'}
• **Sodium / Salt:** ${n.salt !== undefined ? `${n.salt}g salt` : (n.sodium ? `${n.sodium}mg sodium` : 'Not specified')}
• **Saturated Fat:** ${n.saturatedFat !== undefined ? `${n.saturatedFat}g` : 'Not specified'}
• **Protein:** ${n.protein !== undefined ? `${n.protein}g` : 'Not specified'}

*Guideline Reference: Health agencies recommend limiting added sugars to under 30g per day and sodium under 2,000mg per day.*`,
        isRealAI: false,
        suggestions: ['How was the health score computed?', 'Show ingredient list'],
      };
    } else if (currentProduct) {
      return {
        text: `Nutrition facts (sugar, fat, sodium) are not printed on this item's digital record. You can refer to the printed label on your packaging.`,
        isRealAI: false,
        suggestions: ['Explain ingredients', 'Check allergens'],
      };
    }
  }

  // 5. Questions about allergens
  if (queryLower.includes('allergen') || queryLower.includes('allergy') || queryLower.includes('gluten') || queryLower.includes('dairy') || queryLower.includes('nut')) {
    if (currentProduct) {
      const allergensFound = currentProduct.allergensFound.length > 0
        ? currentProduct.allergensFound.join(', ')
        : 'None of the top 14 major allergens detected directly in the ingredient text';
      
      const userMatches = currentProduct.allergenMatches.length > 0
        ? `\n\n🚨 **Warning against your declared profile:**\n${currentProduct.allergenMatches.map(m => `• Matches declared allergy: **${m.allergen}** in ingredient "${m.matchedIngredient}"`).join('\n')}`
        : '';

      return {
        text: `**Allergen Analysis for ${currentProduct.productName}**:
• Detected allergen categories: **${allergensFound}**${userMatches}

*Important:* Incomplete labels or shared manufacturing facilities can introduce cross-contact allergens. Always inspect physical packaging statements like "May contain traces of...".`,
        isRealAI: false,
        suggestions: ['Is this gluten-free?', 'Explain health score'],
      };
    }
  }

  // 6. Ingredient specific lookups (e.g. "what is citric acid", "is maltodextrin bad")
  for (const item of INGREDIENT_LIBRARY_DATA) {
    if (queryLower.includes(item.name.toLowerCase()) || (item.eNumber && queryLower.includes(item.eNumber.toLowerCase()))) {
      return {
        text: `**${item.name}** ${item.eNumber ? `(${item.eNumber})` : ''} - *${item.category}*
${item.description}

• **Common Uses:** ${item.commonUses}
• **Educational Considerations:** ${item.considerations}
• **Status:** ${item.safetyStatus === 'review' ? 'Under scientific monitoring / Review consumption' : item.safetyStatus === 'allergen_alert' ? 'Major Allergen' : 'Standard Informational'}`,
        isRealAI: false,
        suggestions: ['Explain another ingredient', 'How is the score calculated?'],
      };
    }
  }

  // 7. General health score calculation question
  if (queryLower.includes('score') || queryLower.includes('calculation') || queryLower.includes('grade')) {
    return {
      text: `**How the Food Health Score is Calculated:**
Our scoring model uses a transparent, science-backed framework derived from the international Nutri-Score & FSA standards:

1. **Negative Points (0 to 55):** High energy density (calories), excessive sugars, high saturated fats, and high sodium deduct points.
2. **Positive Points (0 to 45):** Dietary fiber, plant protein, and healthy balance add points.
3. **Additives Balance:** Formulations with 4+ synthetic additives receive minor caution weighting.

*Disclaimer: This score is an educational indicator to help you compare items easily. It is not medical or personalized dietary advice.*`,
      isRealAI: false,
      suggestions: ['Check current product score', 'Search ingredient library'],
    };
  }

  // Default helpful response
  return {
    text: `I've analyzed your question regarding "${userQuery}".

To get detailed scientific information, you can also search our built-in **Ingredient Library** with over 20+ verified additives and nutrients, or scan any barcode to fetch official Open Food Facts data.

Would you like me to inspect a specific ingredient or review your current product's nutritional balance?`,
    isRealAI: false,
    suggestions: [
      'What are common food additives?',
      'How to read an ingredient list?',
      'Check current product score'
    ],
  };
}
