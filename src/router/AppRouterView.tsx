import { ClientDetailPage } from '../features/clients/pages/ClientDetailPage';
import { ClientsPage } from '../features/clients/pages/ClientsPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { PendingModulePage } from '../features/modules/PendingModulePage';
import type { Session } from '../features/auth/demoAuth';
import { useAppRouter } from './RouterContext';
import { DEFAULT_APP_PATH } from './routes';

export interface AppRouterViewProps {
  session: Session;
}

export function AppRouterView({ session }: AppRouterViewProps) {
  const { currentRoute, clientId } = useAppRouter();

  if (clientId) {
    return <ClientDetailPage clientId={clientId} session={session} />;
  }

  if (currentRoute.path === '/clientes') {
    return <ClientsPage session={session} />;
  }

  if (currentRoute.path === DEFAULT_APP_PATH) {
    return <DashboardPage session={session} />;
  }

  return <PendingModulePage route={currentRoute} session={session} />;
}
