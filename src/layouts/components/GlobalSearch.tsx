import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Icon } from '../../components/Icon';
import type { Session } from '../../features/auth/demoAuth';

export interface GlobalSearchProps {
  session?: Session;
  mobileExpanded?: boolean;
  onCloseMobile?: () => void;
}

const SEARCH_SCOPES = [
  { id: 'dni', label: 'DNI' },
  { id: 'operacion', label: 'Código de operación' },
  { id: 'cliente', label: 'Nombre del cliente' },
];

export function GlobalSearch({
  mobileExpanded = false,
  onCloseMobile,
}: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    if (mobileExpanded) inputRef.current?.focus();
  }, [mobileExpanded]);

  useEffect(() => {
    if (!panelOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setPanelOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanelOpen(false);
        inputRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [panelOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedQuery(query.trim());
    setPanelOpen(true);
  };

  return (
    <div
      ref={wrapperRef}
      className={`global-search ${mobileExpanded ? 'global-search--mobile-open' : ''}`}
      role="search"
      aria-label="Buscador global de ESCALL Control"
    >
      <form className="global-search-form" onSubmit={handleSubmit}>
        <div className="global-search-field">
          <span className="global-search-icon" aria-hidden="true">
            <Icon name="search" width={18} height={18} />
          </span>
          <label htmlFor="global-search-input" className="sr-only">
            Buscar DNI, operación o nombre
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            className="global-search-input"
            placeholder="Buscar DNI, operación o nombre..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              className="global-search-clear"
              aria-label="Limpiar búsqueda"
              onClick={() => {
                setQuery('');
                setSubmittedQuery(null);
                setPanelOpen(false);
                inputRef.current?.focus();
              }}
            >
              <Icon name="close" width={16} height={16} />
            </button>
          ) : (
            <kbd className="global-search-shortcut" aria-hidden="true">
              Ctrl K
            </kbd>
          )}
        </div>
        <button type="submit" className="global-search-submit">
          <span>Buscar</span>
        </button>
        {mobileExpanded && onCloseMobile && (
          <button
            type="button"
            className="icon-button global-search-mobile-close"
            aria-label="Cerrar buscador móvil"
            onClick={onCloseMobile}
          >
            <Icon name="close" width={18} height={18} />
          </button>
        )}
      </form>

      {panelOpen && (
        <div className="search-result-popover" role="status" aria-live="polite">
          <div className="search-popover-header">
            <div className="search-popover-title">
              <Icon name="info" width={17} height={17} />
              <strong>Búsqueda operativa pendiente de integración</strong>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Cerrar aviso de búsqueda"
              onClick={() => setPanelOpen(false)}
            >
              <Icon name="close" width={16} height={16} />
            </button>
          </div>
          {submittedQuery && (
            <p className="search-popover-query">
              Consulta ingresada: <strong>&ldquo;{submittedQuery}&rdquo;</strong>
            </p>
          )}
          <p className="search-popover-note">
            La consulta de clientes se habilitará en el siguiente módulo.
          </p>
          <div className="search-scope-list">
            {SEARCH_SCOPES.map((scope) => (
              <span key={scope.id} className="search-scope-chip">
                {scope.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
