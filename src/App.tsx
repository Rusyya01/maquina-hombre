import { useState } from 'react';
import { Accessibility } from './components/Accessibility';
import { AccessibilityProvider } from './components/AccessibilityContext';
import { Brand } from './components/Brand';
import { Icon } from './components/Icon';
import { Login } from './features/auth/Login';
import type { Session } from './features/auth/demoAuth';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);

  return (
    <AccessibilityProvider>
      {session ? (
        <main className="welcome">
          <header>
            <Brand />
            <div className="welcome-actions">
              <Accessibility />
              <button
                type="button"
                className="secondary"
                onClick={() => setSession(null)}
              >
                <Icon name="logout" /> Cerrar sesión
              </button>
            </div>
          </header>
          <section className="welcome-content">
            <div className="form-badge">
              <Icon name="check" />
            </div>
            <p className="kicker">SESIÓN DE DEMOSTRACIÓN</p>
            <h1>Bienvenido, {session.firstName}</h1>
            <p>Has iniciado sesión correctamente en ESCALL Control.</p>
            <p className="intro">
              El layout principal y los módulos operativos se incorporarán en las
              siguientes etapas del prototipo. No hay conexión con el backend real.
            </p>
          </section>
        </main>
      ) : (
        <Login onLogin={setSession} />
      )}
    </AccessibilityProvider>
  );
}
