import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';

export type NotificationCategory =
  | 'sync'
  | 'import'
  | 'promise'
  | 'alert'
  | 'document';

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  categoryLabel: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  isDemo: boolean;
}

const INITIAL_DEMO_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'demo-1',
    category: 'sync',
    categoryLabel: 'Sincronización de datos',
    title: 'Arquitectura lista para alertas operativas',
    message:
      'Este panel recibirá avisos de sincronización, importaciones y promesas vencidas cuando el backend esté conectado.',
    timestamp: 'Ejemplo demostrativo',
    read: false,
    isDemo: true,
  },
  {
    id: 'demo-2',
    category: 'document',
    categoryLabel: 'Generación de documentos',
    title: 'Módulo documental preparado',
    message:
      'Las notificaciones de generación PDF y envío por correo electrónico se integrarán en las próximas fases.',
    timestamp: 'Ejemplo demostrativo',
    read: false,
    isDemo: true,
  },
];

const CATEGORY_ICONS: Record<NotificationCategory, IconName> = {
  sync: 'history',
  import: 'upload',
  promise: 'calendar',
  alert: 'alertCircle',
  document: 'fileText',
};

const PLANNED_CATEGORIES = [
  'Sincronización de datos',
  'Importaciones',
  'Promesas vencidas',
  'Alertas operativas',
  'Generación de documentos',
];

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_DEMO_NOTIFICATIONS
  );

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const dismiss = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handlePointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismiss();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleToggleItemRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  return (
    <div ref={wrapRef} className="header-dropdown-wrap">
      <button
        ref={triggerRef}
        type="button"
        className={`header-icon-trigger ${open ? 'is-open' : ''}`}
        aria-label={
          unreadCount > 0
            ? `Notificaciones, ${unreadCount} pendientes`
            : 'Notificaciones, sin pendientes'
        }
        aria-expanded={open}
        aria-controls="notifications-panel"
        aria-haspopup="dialog"
        onClick={() => (open ? dismiss() : setOpen(true))}
      >
        <Icon name="bell" width={20} height={20} />
        {unreadCount > 0 && (
          <span className="notification-badge" aria-hidden="true">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <section
          id="notifications-panel"
          className="header-popover notifications-popover"
          role="dialog"
          aria-modal="false"
          aria-labelledby="notifications-title"
        >
          <header className="popover-header">
            <div className="popover-title-group">
              <h2 id="notifications-title">Notificaciones</h2>
              <span className="popover-count-pill">
                {unreadCount} {unreadCount === 1 ? 'pendiente' : 'pendientes'}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              className="icon-button"
              aria-label="Cerrar notificaciones"
              onClick={dismiss}
            >
              <Icon name="close" width={17} height={17} />
            </button>
          </header>

          {notifications.length > 0 && (
            <div className="notifications-toolbar">
              <button
                type="button"
                className="popover-link-btn"
                disabled={unreadCount === 0}
                onClick={handleMarkAllRead}
              >
                <Icon name="checkCheck" width={15} height={15} />
                <span>Marcar todas como leídas</span>
              </button>

              <button
                type="button"
                className="popover-link-btn popover-link-btn--muted"
                onClick={handleClearAll}
              >
                Vaciar lista
              </button>
            </div>
          )}

          {notifications.length > 0 ? (
            <ul className="notifications-list">
              {notifications.map((item) => (
                <li
                  key={item.id}
                  className={`notification-item ${item.read ? 'is-read' : 'is-unread'}`}
                >
                  <button
                    type="button"
                    className="notification-item-btn"
                    onClick={() => handleToggleItemRead(item.id)}
                  >
                    <span className="notification-item-icon" aria-hidden="true">
                      <Icon name={CATEGORY_ICONS[item.category]} width={16} height={16} />
                    </span>
                    <span className="notification-item-content">
                      <span className="notification-item-meta">
                        <span className="notification-category">{item.categoryLabel}</span>
                        {item.isDemo && <span className="demo-pill-tag">Demo</span>}
                      </span>
                      <strong className="notification-item-title">{item.title}</strong>
                      <span className="notification-item-desc">{item.message}</span>
                      <span className="notification-item-time">{item.timestamp}</span>
                    </span>
                    {!item.read && (
                      <span
                        className="notification-unread-dot"
                        aria-label="No leída"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="notifications-empty">
              <span className="notifications-empty-icon" aria-hidden="true">
                <Icon name="bell" width={24} height={24} />
              </span>
              <strong>No tienes notificaciones pendientes</strong>
              <p>
                Cuando el sistema esté conectado al entorno operativo, aquí aparecerán
                los eventos relevantes.
              </p>
              <div className="notifications-planned-tags">
                {PLANNED_CATEGORIES.map((category) => (
                  <span key={category} className="search-scope-chip">
                    {category}
                  </span>
                ))}
              </div>
            </div>
          )}

          <footer className="popover-footer">
            <button type="button" className="popover-close-text-btn" onClick={dismiss}>
              Cerrar panel
            </button>
          </footer>
        </section>
      )}
    </div>
  );
}
