function Header() {
  return (
    <header className="header">
      <div className="logo">facebook</div>

      <input
        className="search-box"
        type="text"
        placeholder="Search Facebook"
      />

      <div className="header-links">
        <span>Home</span>
        <span>Friends</span>
        <span>Messages</span>
        <span>Profile</span>
      </div>
    </header>
  );
}

export default Header;