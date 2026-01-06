import { Links, Meta, Scripts, ScrollRestoration } from "react-router";
import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';

interface RootLayoutProps {
    children: React.ReactNode;
}

export function RootLayout({ children }: RootLayoutProps) {
    return (
        <html lang="fr">
        <head>
            <meta charSet="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <Meta />
            <Links />
        </head>
        <body>
        <Header />
        {children}
        <Footer />
        <ScrollRestoration />
        <Scripts />
        </body>
        </html>
    );
}