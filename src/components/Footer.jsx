function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="logo footer-logo" href="#home">
            <span className="logo-mark">F</span>
            <span>Foodie</span>
          </a>
          <p>
            Fresh, warm, and satisfying meals for busy students, families, and
            food lovers.
          </p>
        </div>

        <div id="about">
          <h3>About</h3>
          <p>
            Foodie is a simple frontend food-ordering project built with React,
            Vite, JavaScript, and plain CSS.
          </p>
        </div>

        <div id="contact">
          <h3>Contact</h3>
          <p>Email: hello@foodie.example</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
