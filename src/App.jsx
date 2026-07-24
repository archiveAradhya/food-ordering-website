import { useEffect, useMemo, useState } from 'react'
import "./styles/main.css";
import Cart from './components/Cart'
import Categories from './components/Categories'
import FoodMenu from './components/FoodMenu'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import foodData from './data/foodData'

const CATEGORIES = [
  'All',
  'Pizza',
  'Burger',
  'Indian',
  'Chinese',
  'South Indian',
  'Dessert',
]

const DELIVERY_CHARGE = 49
const CART_STORAGE_KEY = 'foodie-cart'

function getSavedCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)
    return savedCart ? JSON.parse(savedCart) : []
  } catch {
    return []
  }
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchText, setSearchText] = useState('')
  const [cartItems, setCartItems] = useState(getSavedCart)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const filteredFoods = useMemo(() => {
    const searchValue = searchText.trim().toLowerCase()

    return foodData.filter((food) => {
      const matchesCategory =
        selectedCategory === 'All' || food.category === selectedCategory
      const matchesSearch = food.name.toLowerCase().includes(searchValue)

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchText])

  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }, [cartItems])

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    )
  }, [cartItems])

  const deliveryCharge = cartItems.length > 0 ? DELIVERY_CHARGE : 0
  const finalTotal = subtotal + deliveryCharge

  function handleAddToCart(food) {
    setOrderSuccess(false)

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === food.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { ...food, quantity: 1 }]
    })
  }

  function handleIncreaseQuantity(foodId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === foodId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    )
  }

  function handleDecreaseQuantity(foodId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === foodId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    )
  }

  function handleRemoveItem(foodId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== foodId),
    )
  }

  function handleCheckout() {
    if (cartItems.length === 0) {
      return
    }

    setCartItems([])
    setOrderSuccess(true)
  }

  return (
    <div className="app">
      <Navbar cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <Categories
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <FoodMenu
          foods={filteredFoods}
          searchText={searchText}
          onSearchChange={setSearchText}
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        cartItems={cartItems}
        subtotal={subtotal}
        deliveryCharge={deliveryCharge}
        finalTotal={finalTotal}
        orderSuccess={orderSuccess}
        onClose={() => setIsCartOpen(false)}
        onIncrease={handleIncreaseQuantity}
        onDecrease={handleDecreaseQuantity}
        onRemove={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  )
}

export default App
