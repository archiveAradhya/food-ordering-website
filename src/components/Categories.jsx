function Categories({ categories, selectedCategory, onSelectCategory }) {
  return (
    <section className="categories-section" aria-label="Food categories">
      <div className="container">
        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-button ${
                selectedCategory === category ? 'active' : ''
              }`}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
