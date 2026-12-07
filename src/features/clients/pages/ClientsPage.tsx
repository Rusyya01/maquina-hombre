import { useCallback, useEffect, useState } from 'react';
import { Icon } from '../../../components/Icon';
import { useAppRouter } from '../../../router/RouterContext';
import type { Session } from '../../auth/demoAuth';
import { ClientResultsTable } from '../components/ClientResultsTable';
import { ClientSearch } from '../components/ClientSearch';
import { DEMO_ADVISOR_PRIMARY_ID } from '../mocks/clients.mock';
import { clientsService } from '../services/clientsService';
import type { ClientSearchItem } from '../types/client.types';

export interface ClientsPageProps {
  session: Session;
}

const DEMO_HINTS = [
  { label: 'DNI único (abre ficha directa): 90000001', query: '90000001' },
  { label: 'Varias coincidencias: Valverde', query: 'Valverde' },
  { label: 'Sin tildes: Lucia', query: 'Lucia' },
  { label: 'Otra cartera (bloqueado para Asesor): 90000005', query: '90000005' },
];

export function ClientsPage({ session }: ClientsPageProps) {
  const { search, navigate } = useAppRouter();
  const urlQuery = new URLSearchParams(search).get('q')?.trim() ?? '';

  const [executedQuery, setExecutedQuery] = useState(urlQuery);
  const [results, setResults] = useState<ClientSearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(Boolean(urlQuery));

  const runSearch = useCallback(
    async (queryToRun: string, autoOpenSingle: boolean) => {
      const clean = queryToRun.trim();
      if (!clean) {
        setExecutedQuery('');
        setResults([]);
        setHasSearched(false);
        return;
      }

      setLoading(true);
      setExecutedQuery(clean);
      setHasSearched(true);

      try {
        const matched = await clientsService.searchClients(clean, {
          role: session.role,
          advisorId: session.advisorId,
        });

        if (autoOpenSingle && matched.length === 1) {
          navigate(`/clientes/${matched[0].id}`);
          return;
        }

        setResults(matched);
      } finally {
        setLoading(false);
      }
    },
    [session.role, session.advisorId, navigate]
  );

  useEffect(() => {
    if (urlQuery) {
      void runSearch(urlQuery, false);
    } else {
      setExecutedQuery('');
      setResults([]);
      setHasSearched(false);
    }
  }, [urlQuery, runSearch]);

  const handleManualSearch = (nextQuery: string) => {
    navigate(`/clientes?q=${encodeURIComponent(nextQuery)}`, { replace: true });
    void runSearch(nextQuery, true);
  };

  const handleClear = () => {
    setExecutedQuery('');
    setResults([]);
    setHasSearched(false);
    if (urlQuery) {
      navigate('/clientes', { replace: true });
    }
  };

  const isAdvisorScope = session.role === 'Asesor';

  return (
    <div className="clients-page">
      <section className="clients-search-hero" aria-labelledby="clients-page-title">
        <div className="clients-hero-top">
          <div>
            <span className="clients-kicker">CONSULTA DE CARTERA · 360°</span>
            <h1 id="clients-page-title" className="clients-page-title">
              Consulta de clientes
            </h1>
            <p className="clients-page-subtitle">
              Busca rápidamente por DNI o nombres y apellidos para acceder a la ficha
              integral del cliente, sus operaciones, teléfonos, gestiones, promesas y
              pagos.
            </p>
          </div>

          <div
            className={`role-scope-banner ${isAdvisorScope ? 'role-scope-banner--restricted' : ''}`}
            role="note"
          >
            <Icon name="shield" width={16} height={16} />
            <div>
              <strong>
                {isAdvisorScope
                  ? `Alcance de perfil Asesor (${session.advisorId || DEMO_ADVISOR_PRIMARY_ID})`
                  : `Perfil activo: ${session.role}`}
              </strong>
              <span>
                {isAdvisorScope
                  ? 'Solo puedes consultar clientes ficticios asignados a tu cartera. En producción Laravel valida esto en cada consulta.'
                  : 'Visualización ampliada sobre registros de demostración. Cambia a "Asesor" en tu perfil para probar la restricción de cartera.'}
              </span>
            </div>
          </div>
        </div>

        <ClientSearch
          initialQuery={executedQuery}
          loading={loading}
          onSearch={handleManualSearch}
          onClear={handleClear}
          autoFocus={!urlQuery}
        />

        <div className="demo-hints-bar" aria-label="Ejemplos rápidos con datos ficticios">
          <span className="demo-hints-label">Pruebas rápidas (datos ficticios):</span>
          <div className="demo-hints-chips">
            {DEMO_HINTS.map((hint) => (
              <button
                key={hint.query}
                type="button"
                className="demo-hint-btn"
                onClick={() => handleManualSearch(hint.query)}
              >
                {hint.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Loading state */}
      {loading && (
        <div className="clients-state-card" role="status" aria-live="polite">
          <Icon name="spinner" width={28} height={28} className="spin-icon state-icon-primary" />
          <h2>Consultando clientes…</h2>
          <p>Verificando coincidencias para &ldquo;{executedQuery}&rdquo;.</p>
        </div>
      )}

      {/* Initial search-oriented empty state (no indiscriminate client dump) */}
      {!loading && !hasSearched && (
        <section className="clients-state-card clients-state-card--initial">
          <span className="clients-state-icon" aria-hidden="true">
            <Icon name="users" width={28} height={28} />
          </span>
          <h2>Inicia una búsqueda para consultar la ficha 360°</h2>
          <p>
            Por privacidad y rapidez operativa, la base de clientes no se despliega de
            forma masiva. Ingresa un <strong>DNI exacto</strong> o parte de los{' '}
            <strong>nombres o apellidos</strong> para localizar al cliente.
          </p>
          <div className="clients-initial-features">
            <span>
              <Icon name="check" width={15} height={15} />
              Coincidencia única abre la ficha directa
            </span>
            <span>
              <Icon name="check" width={15} height={15} />
              Varias coincidencias muestran tabla seleccionable
            </span>
            <span>
              <Icon name="check" width={15} height={15} />
              Insensible a tildes y mayúsculas
            </span>
          </div>
        </section>
      )}

      {/* No results state */}
      {!loading && hasSearched && results.length === 0 && (
        <section className="clients-state-card" role="status" aria-live="polite">
          <span className="clients-state-icon clients-state-icon--muted" aria-hidden="true">
            <Icon name="search" width={26} height={26} />
          </span>
          <h2>No se encontraron clientes</h2>
          <p>
            No existen coincidencias para <strong>&ldquo;{executedQuery}&rdquo;</strong>
            {isAdvisorScope
              ? ' dentro de tu cartera asignada como Asesor.'
              : ' en los registros disponibles.'}
          </p>
          <button
            type="button"
            className="btn-corporate-outline"
            onClick={handleClear}
          >
            <Icon name="reset" width={16} height={16} />
            <span>Limpiar búsqueda</span>
          </button>
        </section>
      )}

      {/* Results table */}
      {!loading && hasSearched && results.length > 0 && (
        <ClientResultsTable
          query={executedQuery}
          results={results}
          onSelectClient={(clientId) => navigate(`/clientes/${clientId}`)}
        />
      )}
    </div>
  );
}
