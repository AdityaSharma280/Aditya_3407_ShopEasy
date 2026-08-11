function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
        ShopEasy
      </h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      <button className="login-btn">
        Login
      </button>

    </nav>
  );
}

export default Navbar;