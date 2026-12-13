import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DetalleCriptoPage } from './pages/DetalleCriptoPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header>
          <h1>Pulso Abierto</h1>
          <p>Consulta el precio actual en USD de Bitcoin, Ethereum y Solana.</p>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/criptomonedas/:id" element={<DetalleCriptoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer>
          <p>Fuente de datos: API pública de CoinGecko.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;