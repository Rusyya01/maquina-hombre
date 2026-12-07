/**
 * Perfiles preparados para la arquitectura de navegación de ESCALL Control.
 * IMPORTANTE: La visibilidad en frontend es exclusivamente estructural/visual
 * y NO constituye un mecanismo de autorización de producción.
 */
export type UserRole = 'Administrador' | 'Supervisor' | 'Analista' | 'Asesor';

export const ALL_ROLES: readonly UserRole[] = [
  'Administrador',
  'Supervisor',
  'Analista',
  'Asesor',
];

export const ROLE_LABELS: Record<UserRole, string> = {
  Administrador: 'Administrador',
  Supervisor: 'Supervisor',
  Analista: 'Analista',
  Asesor: 'Asesor',
};
