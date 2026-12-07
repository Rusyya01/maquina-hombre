import { useMemo } from 'react';
import { Icon } from '../../components/Icon';
import type { Session } from '../auth/demoAuth';

export interface DashboardPageProps {
  session: Session;
}

function formatSpanishDate(date: Date): string {
  const formatted = new Intl.DateTimeFormat('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function extractFirstName(session: Session): string {
  if (session.firstName?.trim()) return session.firstName.trim();
  const token = session.name.trim().split(/\s+/)[0];
  return token || 'Usuario';
}

export function DashboardPage({ session }: DashboardPageProps) {
  const firstName = extractFirstName(session);
  const formattedDate = useMemo(() => formatSpanishDate(new Date()), []);

  return (
    <div className="dashboard-page">
      {/* Personalized Welcome Card */}
      <section className="welcome-hero-card" aria-labelledby="dashboard-greeting-title">
        <div className="welcome-hero-decor" aria-hidden="true">
          <span className="welcome-orb welcome-orb--primary" />
          <span className="welcome-orb welcome-orb--sky" />
          <span className="welcome-orb welcome-orb--soft" />
        </div>

        <div className="welcome-hero-content">
          <div className="welcome-meta-row">
            <span className="welcome-date-pill">
              <Icon name="calendar" width={14} height={14} />
              <span>{formattedDate}</span>
            </span>

            <span className="welcome-role-pill">
              <Icon name="shield" width={14} height={14} />
              <span>Perfil: {session.role}</span>
            </span>
          </div>

          <h1 id="dashboard-greeting-title" className="welcome-greeting-title">
            ¡Hola, <span className="welcome-greeting-name">{firstName}</span>!
          </h1>

          <p className="welcome-greeting-lead">Bienvenido a ESCALL Control.</p>

          <p className="welcome-greeting-copy">
            Desde aquí podrás supervisar y controlar la operación de cobranzas.
          </p>
        </div>
      </section>

      {/* Reserved Section for Future Operational Indicators (Zero Invented Metrics) */}
      <section
        className="indicators-section"
        aria-labelledby="operational-indicators-title"
      >
        <header className="section-header">
          <div>
            <h2 id="operational-indicators-title" className="section-title">
              Indicadores operativos
            </h2>
            <p className="section-subtitle">
              Monitoreo y seguimiento de la gestión de cobranzas.
            </p>
          </div>
          <span className="section-status-badge">
            <Icon name="layers" width={14} height={14} />
            <span>Espacio reservado</span>
          </span>
        </header>

        <div
          className="indicators-placeholder-card"
          role="region"
          aria-label="Contenedor reservado para futuros indicadores operativos"
        >
          <div className="indicators-placeholder-icon" aria-hidden="true">
            <Icon name="chart" width={26} height={26} />
          </div>

          <h3 className="indicators-placeholder-title">
            Contenedor preparado para indicadores operativos
          </h3>

          <p className="indicators-placeholder-copy">
            Esta área está reservada para integrar los indicadores, fórmulas de negocio,
            filtros, tablas y visualizaciones oficiales de ESCALL Control en la siguiente
            etapa del proyecto.
          </p>

          <div className="indicators-placeholder-slots" aria-hidden="true">
            <span className="placeholder-slot-box" />
            <span className="placeholder-slot-box" />
            <span className="placeholder-slot-box" />
          </div>
        </div>
      </section>
    </div>
  );
}
