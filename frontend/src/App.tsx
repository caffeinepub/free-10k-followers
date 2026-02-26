import { useState } from 'react';
import {
  createRouter,
  createRoute,
  createRootRoute,
  RouterProvider,
  Outlet,
  useNavigate,
  useRouterState,
} from '@tanstack/react-router';
import AppHeader from './components/AppHeader';
import ProfileScreen from './components/ProfileScreen';
import TasksScreen from './components/TasksScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import RegisterScreen from './components/RegisterScreen';
import FastTrackScreen from './components/FastTrackScreen';
import AppFooter from './components/AppFooter';

// Username persistence via localStorage
export function getStoredUsername(): string | null {
  return localStorage.getItem('followers_username');
}

export function setStoredUsername(username: string): void {
  localStorage.setItem('followers_username', username);
}

export function clearStoredUsername(): void {
  localStorage.removeItem('followers_username');
}

function Layout() {
  const [username, setUsername] = useState<string | null>(getStoredUsername());
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const handleLogout = () => {
    clearStoredUsername();
    setUsername(null);
    navigate({ to: '/' });
  };

  if (!username && currentPath !== '/') {
    navigate({ to: '/' });
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {username && (
        <AppHeader username={username} onLogout={handleLogout} currentPath={currentPath} />
      )}
      <main className="flex-1">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

function RegisterScreenWrapper() {
  const [username] = useState<string | null>(getStoredUsername());
  const navigate = useNavigate();

  if (username) {
    navigate({ to: '/profile' });
    return null;
  }

  const handleRegister = (newUsername: string) => {
    setStoredUsername(newUsername);
    // Force a full navigation so Layout re-reads localStorage
    window.location.href = '/profile';
  };

  return <RegisterScreen onRegister={handleRegister} />;
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: RegisterScreenWrapper,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: function ProfilePage() {
    const username = getStoredUsername();
    if (!username) return null;
    return <ProfileScreen username={username} />;
  },
});

const tasksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tasks',
  component: function TasksPage() {
    const username = getStoredUsername();
    if (!username) return null;
    return <TasksScreen username={username} />;
  },
});

const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/leaderboard',
  component: function LeaderboardPage() {
    const username = getStoredUsername();
    if (!username) return null;
    return <LeaderboardScreen currentUsername={username} />;
  },
});

const fastTrackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/fast-track',
  component: function FastTrackPage() {
    const username = getStoredUsername();
    if (!username) return null;
    return <FastTrackScreen username={username} />;
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  profileRoute,
  tasksRoute,
  leaderboardRoute,
  fastTrackRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
