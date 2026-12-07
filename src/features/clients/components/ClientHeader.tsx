import { Icon } from '../../../components/Icon';
import { displayOrEmpty } from '../services/clientsService';
import type { Client } from '../types/client.types';

export interface ClientHeaderProps {
  client: Client;
  onNewSearch: () => void;
}

function getClientInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ClientHeader({ client, onNewSearch }: ClientHeaderProps) {
  const initials = getClientInitials(client.fullName);

  return (
    <header className="client-header-card">
      <div className="client-header-top">
        <div className="client-header-identity">
          <span className="client-avatar-lg" aria-hidden="true">
            {initials}
          </span>

          <div className="client-identity-body">
            <div className="client-identity-tags">
              <span className="client-dni-badge">
                DNI: <strong>{client.documentNumber}</strong>
              </span>
              <span className="client-status-badge">
                Estado: {displayOrEmpty(client.clientStatus)}
              </span>
              {client.isDemoRecord && (
                <span className="demo-data-badge">Registro ficticio (Demo)</span>
              )}
            </div>

            <h1 className="client-full-name">{client.fullName}</h1>
          </div>
        </div>

        <div className="client-header-actions">
          <button
            type="button"
            className="btn-corporate-outline"
            onClick={onNewSearch}
          >
            <Icon name="search" width={16} height={16} />
            <span>Nueva búsqueda</span>
          </button>
        </div>
      </div>

      <dl className="client-header-meta">
        <div className="client-meta-item">
          <dt>
            <Icon name="building" width={15} height={15} />
            <span>Cartera</span>
          </dt>
          <dd>{displayOrEmpty(client.portfolio)}</dd>
        </div>

        <div className="client-meta-item">
          <dt>
            <Icon name="user" width={15} height={15} />
            <span>Asesor asignado</span>
          </dt>
          <dd>{displayOrEmpty(client.assignedAdvisorName)}</dd>
        </div>

        <div className="client-meta-item">
          <dt>
            <Icon name="history" width={15} height={15} />
            <span>Última gestión</span>
          </dt>
          <dd>{displayOrEmpty(client.lastInteractionDate)}</dd>
        </div>
      </dl>
    </header>
  );
}
