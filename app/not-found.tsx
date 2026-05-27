import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Stranica nije pronađena",
  description:
    "Tražena stranica ne postoji. Vratite se na početnu stranicu CERTUS PROJEKT d.o.o.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Stranica koju tražite ne postoji.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
        >
          Povratak na početnu
        </Link>
      </div>
    </main>
  );
}
