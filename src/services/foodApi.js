const USDA_SEARCH_URL = "https://api.nal.usda.gov/fdc/v1/foods/search";

export async function searchUsdaFoods(query) {
  const apiKey = import.meta.env.VITE_USDA_API_KEY;

  if (!apiKey) {
    throw new Error("missing-usda-api-key");
  }

  const response = await fetch(`${USDA_SEARCH_URL}?api_key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      pageSize: 6,
    }),
  });

  if (!response.ok) {
    throw new Error("usda-search-failed");
  }

  const data = await response.json();
  return (data.foods ?? []).map(mapUsdaFoodToResult);
}

function mapUsdaFoodToResult(food) {
  return {
    id: String(food.fdcId),
    description: food.description,
    brandName: food.brandName ?? "",
    servingSize: getServingLabel(food),
    calories: Math.round(getNutrientValue(food, ["Energy"]) ?? 0),
    protein: Math.round(getNutrientValue(food, ["Protein"]) ?? 0),
    carbs: Math.round(
      getNutrientValue(food, [
        "Carbohydrate, by difference",
        "Carbohydrate",
      ]) ?? 0,
    ),
    fat: Math.round(
      getNutrientValue(food, [
        "Total lipid (fat)",
        "Total Fat",
      ]) ?? 0,
    ),
  };
}

function getServingLabel(food) {
  if (food.householdServingFullText) {
    return food.householdServingFullText;
  }

  if (food.servingSize && food.servingSizeUnit) {
    return `${food.servingSize} ${food.servingSizeUnit}`;
  }

  if (food.servingSize && food.unitName) {
    return `${food.servingSize} ${food.unitName}`;
  }

  return "100 g";
}

function getNutrientValue(food, possibleNames) {
  const nutrient = (food.foodNutrients ?? []).find((item) =>
    possibleNames.includes(item.nutrientName),
  );

  return nutrient?.value ?? nutrient?.amount ?? null;
}
