import './App.css'
import logoHeader from './assets/logo_header.png'
import logoColor from './assets/logo_color.png'

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="site-header__bar" aria-hidden />
        <div className="site-header__inner">
          <img
            src={logoHeader}
            alt="Herencia Joyería"
            className="site-header__logo"
            width={160}
            height={56}
            decoding="async"
          />
        </div>
      </header>

      <main className="landing" aria-label="Herencia Joyería, próximamente">
        <div className="landing__ambient" aria-hidden />
        <div className="landing__grain" aria-hidden />

        <div className="landing__content">
          <p className="landing__eyebrow">Un legado que perdura en el tiempo</p>

          <h1 className="landing__title">
            <img
              src={logoColor}
              alt="Herencia — Joyas certificadas"
              className="landing__logo-hero"
              width={640}
              height={200}
              decoding="async"
            />
          </h1>

          <div className="landing__ornament" aria-hidden>
            <span className="landing__ornament-line" />
            <span className="landing__ornament-dot" />
            <span className="landing__ornament-line" />
          </div>

          <p className="landing__soon">Próximamente</p>

          <p className="landing__hint">
            Estamos preparando algo especial. Vuelve pronto.
          </p>
        </div>

        <footer className="landing__footer">
          <span>© {new Date().getFullYear()} Herencia Joyería</span>
        </footer>
      </main>
    </div>
  )
}

export default App
