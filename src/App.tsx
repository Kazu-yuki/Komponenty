import './App.css'
import OfertaSamochodow from './OfertaSamochodow';

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Salon samochodowy</h2>

        <nav>
          <p>Oferta samochodów</p>
          <p>Rezerwacje</p>
          <p>Klienci</p>
          <p>Serwis</p>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Panel główny</h1>
        </header>

        <section className="dashboard">
          <OfertaSamochodow />
        </section>

      </main>
    </div>
  )
}

export default App
