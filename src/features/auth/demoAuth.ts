import type { UserRole } from '../../types/roles';

// Autenticación exclusivamente de prototipo. No usar como seguridad real.
export const DEMO_EMAIL = 'admin@demo.test';
export const DEMO_PASSWORD = 'EscallDemo2026!';

export interface Session {
  name: string;
  firstName: string;
  email: string;
  role: UserRole;
  /** Identificador ficticio de asesor para simular alcance del rol ASESOR */
  advisorId?: string;
}

export async function demoLogin(
  email: string,
  password: string
): Promise<Session | null> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return email.trim().toLowerCase() === DEMO_EMAIL &&
    password === DEMO_PASSWORD
    ? {
        name: 'Administrador de prueba',
        firstName: 'Administrador',
        email: DEMO_EMAIL,
        role: 'Administrador',
      }
    : null;
}
