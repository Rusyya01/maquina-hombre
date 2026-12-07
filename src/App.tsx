import { useState } from 'react';
import { AccessibilityProvider } from './components/AccessibilityContext';
import { Login } from './features/auth/Login';
import type { Session } from './features/auth/demoAuth';
import { AppLayout } from './layouts/AppLayout';
import { AppRouterView } from './router/AppRouterView';
import { RouterProvider } from './router/RouterContext';
import { DEFAULT_APP_PATH } from './router/routes';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);

  const handleLogin = (nextSession: Session) => {
    setSession(nextSession);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', DEFAULT_APP_PATH);
    }
  };

  const handleLogout = () => {
    setSession(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      document.title = 'ESCALL Control | Iniciar sesión';
    }
  };

  const handleSwitchDemoRole = (nextRole: 'Administrador' | 'Asesor') => {
    setSession((prev) => {
      if (!prev) return prev;
      return nextRole === 'Asesor'
        ? { ...prev, role: 'Asesor', name: 'Asesor Demo 01', firstName: 'Asesor' }
        : {
            ...prev,
            role: 'Administrador',
            name: 'Administrador de prueba',
            firstName: 'Administrador',
          };
    });
  };

  return (
    <AccessibilityProvider>
      {session ? (
        <RouterProvider>
          <AppLayout
            session={session}
            onSwitchDemoRole={handleSwitchDemoRole}
            onLogout={handleLogout}
          >
            <AppRouterView session={session} />
          </AppLayout>
        </RouterProvider>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </AccessibilityProvider>
  );
}
