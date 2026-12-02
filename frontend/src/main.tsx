import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { loadSession, login } from './utils/auth';
import './index.css';

// Private app: nothing shows before the visitor is signed in (auth-estv),
// except the public pages.
const PUBLIC = /^\/shared\//;

function render(node: React.ReactNode) {
  createRoot(document.getElementById('root')!).render(<StrictMode>{node}</StrictMode>);
}

if (PUBLIC.test(window.location.pathname)) {
  void loadSession().finally(() => render(<App />));
} else {
  void loadSession().then((state) => {
    if (state === 'signed-in') render(<App />);
    else if (state === 'signed-out') login();
    else render(
      <p style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', marginTop: '20vh', color: '#525252' }}>
        Le service de connexion ne répond pas. Réessaie dans un instant.
      </p>
    );
  });
}
