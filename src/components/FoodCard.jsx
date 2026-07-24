import { FOOD_IMAGE_FALLBACK } from '../data/foodData'

function FoodCard({ food, onAddToCart }) {
  function handleImageError(event) {
    if (event.currentTarget.src.endsWith(FOOD_IMAGE_FALLBACK)) {
      return
    }

    event.currentTarget.src = FOOD_IMAGE_FALLBACK
  }

  return (
    <article className="food-card">
      <div className="food-image">
        <img src={food.image} alt={food.name} onError={handleImageError} />
      </div>

      <div className="food-card-body">
        <div className="food-card-top">
          <div>
            <p className="food-category">{food.category}</p>
            <h3>{food.name}</h3>
          </div>
          <span className="food-rating">Rating {food.rating}</span>
        </div>

        <p className="food-description">{food.description}</p>

        <div className="food-card-footer">
          <span className="food-price">Rs. {food.price}</span>
          <button
            className="add-button"
            type="button"
            onClick={() => onAddToCart(food)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
