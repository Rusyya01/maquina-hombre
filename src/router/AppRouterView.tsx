import { DashboardPage } from '../features/dashboard/DashboardPage';
import { PendingModulePage } from '../features/modules/PendingModulePage';
import type { Session } from '../features/auth/demoAuth';
import { useAppRouter } from './RouterContext';
import { DEFAULT_APP_PATH } from './routes';

export interface AppRouterViewProps {
  session: Session;
}

export function AppRouterView({ session }: AppRouterViewProps) {
  const { currentRoute } = useAppRouter();

  if (currentRoute.path === DEFAULT_APP_PATH) {
    return <DashboardPage session={session} />;
  }

  return <PendingModulePage route={currentRoute} session={session} />;
}
