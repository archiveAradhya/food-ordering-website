import FoodCard from './FoodCard'

function FoodMenu({ foods, searchText, onSearchChange, onAddToCart }) {
  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="section-heading menu-heading">
          <div>
            <p className="eyebrow">Popular dishes</p>
            <h2>Choose from our menu</h2>
          </div>

          <div className="search-box">
            <label className="sr-only" htmlFor="food-search">
              Search food by name
            </label>
            <input
              id="food-search"
              type="search"
              placeholder="Search your favorite food"
              value={searchText}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
        </div>

        {foods.length > 0 ? (
          <div className="food-grid">
            {foods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No dishes found</h3>
            <p>Try another search term or choose a different category.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default FoodMenu
