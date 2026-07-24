import { FOOD_IMAGE_FALLBACK } from '../data/foodData'

const heroImage = '/foodie-food.png'

function Hero() {
  function handleImageError(event) {
    if (event.currentTarget.src.endsWith(FOOD_IMAGE_FALLBACK)) {
      return
    }

    event.currentTarget.src = FOOD_IMAGE_FALLBACK
  }

  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">Fresh meals every day</p>
          <h1>Delicious Food Delivered To Your Door</h1>
          <p className="hero-description">
            Order your favorite dishes from Foodie and enjoy hot, tasty food at
            home without waiting in long lines.
          </p>

          <div className="hero-buttons">
            <a className="btn btn-primary" href="#menu">
              Order Now
            </a>
            <a className="btn btn-secondary" href="#menu">
              View Menu
            </a>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img
            src={heroImage}
            alt="Fresh food served in bowls"
            onError={handleImageError}
          />
          <div className="hero-badge top">30 min delivery</div>
          <div className="hero-badge bottom">Rated 4.8 by food lovers</div>
        </div>
      </div>
    </section>
  )
}

export default Hero
