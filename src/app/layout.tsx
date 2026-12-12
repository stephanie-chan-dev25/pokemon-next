import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pokemons",
  description: "Liste de Pokemons avec Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
