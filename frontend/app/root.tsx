import {
    isRouteErrorResponse,
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
} from "react-router";

import type { Route } from './+types/root';
import "./root.css";
import { RootLayout } from './components/RootLayout/RootLayout.tsx';
import { RootErrorBoundary } from './components/RootErrorBoundary/RootErrorBoundary.tsx';
import { UserDataProvider } from "./context/UserDataProvider.jsx";

export const links: Route.LinksFunction = () => [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
    },
    {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
    },
];

export function Layout({ children }: { children: React.ReactNode }) {
    return <RootLayout>{children}</RootLayout>;
}

export default function App() {
    return (
        <UserDataProvider>
            <Outlet />
        </UserDataProvider>
    );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    return <RootErrorBoundary error={error} />;
}