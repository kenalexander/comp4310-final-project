import { useState } from "react";
import { searchUsdaFoods } from "../services/foodApi";

const initialForm = {
  name: "",
  servingSize: "",
  entryDate: getTodayDateInputValue(),
  calories: "",
  protein: "",
  carbs: "",
  fat: "",
};

function FoodEntryForm({ onAddFood }) {
  const [form, setForm] = useState(initialForm);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchState, setSearchState] = useState({
    isLoading: false,
    error: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      return;
    }

    setSearchState({
      isLoading: true,
      error: "",
    });

    try {
      const results = await searchUsdaFoods(searchTerm.trim());
      setSearchResults(results);
      setSearchState({
        isLoading: false,
        error: results.length === 0 ? "No matching foods found." : "",
      });
    } catch (error) {
      setSearchState({
        isLoading: false,
        error: getFoodSearchErrorMessage(error),
      });
      setSearchResults([]);
    }
  };

  const handleSearchSubmit = async (event) => {
    event.preventDefault();
    await handleSearch();
  };

  const handleSelectFood = (food) => {
    setForm((current) => ({
      ...current,
      name: food.description,
      servingSize: food.servingSize,
      calories: String(food.calories),
      protein: String(food.protein),
      carbs: String(food.carbs),
      fat: String(food.fat),
    }));
    setSearchResults([]);
    setSearchTerm(food.description);
    setSearchState({
      isLoading: false,
      error: "",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const food = {
      id: crypto.randomUUID(),
      name: form.name,
      servingSize: form.servingSize,
      entryDate: form.entryDate,
      calories: Number(form.calories),
      protein: Number(form.protein),
      carbs: Number(form.carbs),
      fat: Number(form.fat),
      createdAt: new Date().toISOString(),
    };

    await onAddFood(food);
    setForm(initialForm);
  };

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Add a Meal or Snack</h2>
          <p>
            Search USDA foods to auto-fill nutrition details, or enter them
            manually.
          </p>
        </div>
      </div>

      <div className="food-search-block">
        <form className="food-search-form" onSubmit={handleSearchSubmit}>
          <label className="full-width">
            Search food
            <div className="food-search-row">
              <input
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Try banana, chicken breast, oatmeal..."
                type="text"
                value={searchTerm}
              />
              <button className="secondary-action-button" type="submit">
                {searchState.isLoading ? "Searching..." : "Search USDA"}
              </button>
            </div>
          </label>
        </form>

        {searchState.error ? (
          <p className="search-feedback">{searchState.error}</p>
        ) : null}

        {searchResults.length > 0 ? (
          <div className="search-results">
            {searchResults.map((food) => (
              <button
                className="search-result-card"
                key={food.id}
                onClick={() => handleSelectFood(food)}
                type="button"
              >
                <span className="search-result-title">{food.description}</span>
                <span className="search-result-meta">
                  {food.brandName ? `${food.brandName} • ` : ""}
                  {food.servingSize}
                </span>
                <span className="search-result-meta">
                  {food.calories} kcal • {food.protein}P • {food.carbs}C • {food.fat}F
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="full-width">
          Food item
          <input
            name="name"
            onChange={handleChange}
            placeholder="Grilled chicken wrap"
            required
            type="text"
            value={form.name}
          />
        </label>

        <label>
          Serving size
          <input
            name="servingSize"
            onChange={handleChange}
            placeholder="1 wrap"
            required
            type="text"
            value={form.servingSize}
          />
        </label>

        <label>
          Date
          <input
            max={getTodayDateInputValue()}
            name="entryDate"
            onChange={handleChange}
            required
            type="date"
            value={form.entryDate}
          />
        </label>

        <label>
          Calories
          <input
            min="0"
            name="calories"
            onChange={handleChange}
            required
            type="number"
            value={form.calories}
          />
        </label>

        <label>
          Protein (g)
          <input
            min="0"
            name="protein"
            onChange={handleChange}
            required
            type="number"
            value={form.protein}
          />
        </label>

        <label>
          Carbs (g)
          <input
            min="0"
            name="carbs"
            onChange={handleChange}
            required
            type="number"
            value={form.carbs}
          />
        </label>

        <label>
          Fat (g)
          <input
            min="0"
            name="fat"
            onChange={handleChange}
            required
            type="number"
            value={form.fat}
          />
        </label>

        <button className="primary-button" type="submit">
          Add Entry
        </button>
      </form>
    </div>
  );
}

function getTodayDateInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getFoodSearchErrorMessage(error) {
  if (error.message === "missing-usda-api-key") {
    return "Add VITE_USDA_API_KEY to your .env file to enable USDA food search.";
  }

  return "Unable to search USDA foods right now. You can still enter values manually.";
}

export default FoodEntryForm;
