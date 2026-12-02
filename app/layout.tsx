import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "GitHub OAuth Demo",
    description: "Sign in with GitHub to view your basic account information.",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
