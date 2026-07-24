import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ cartCount, onCartOpen }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container navbar">
        <a className="logo" href="#home" onClick={closeMenu}>
          <span className="logo-mark">F</span>
          <span>Foodie</span>
        </a>

        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="cart-button"
            type="button"
            onClick={onCartOpen}
            aria-label={`Open cart with ${cartCount} selected items`}
          >
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className={`nav-toggle ${isMenuOpen ? 'open' : ''}`}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
