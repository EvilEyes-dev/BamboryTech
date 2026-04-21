import { useState } from 'react'

function Header () {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header>
      <h2>BamboryTech</h2>

      {/* BOUTON DE MENU */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
      ☰
      </div>

      {/* LIENS DE NAVIGATION */}
      <nav className={menuOpen ? "active" : ""}>
        <ul>
          <li><a href="#hero" onClick={() => setMenuOpen(false)}>Accueil</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>
      
    </header>
  )
}
export default Header





