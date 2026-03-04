import "./globals.css";

export const metadata = {
    title: "WebLaunch Agency — Helping Local Businesses Go Online",
    description:
        "We build affordable professional websites with booking, ordering, and customer management features for small businesses. Get your bakery, gym, salon, or restaurant online today.",
    keywords: [
        "small business website",
        "affordable web design",
        "online booking system",
        "local business",
        "website development",
        "digital agency",
    ],
    openGraph: {
        title: "WebLaunch Agency — Helping Local Businesses Go Online",
        description:
            "Affordable professional websites for small businesses with booking, ordering, and management features.",
        type: "website",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="antialiased">{children}</body>
        </html>
    );
}
