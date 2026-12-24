import Link from "next/link";
import { CopyrightYear } from "./copyright-year";
import { LocationBadge } from "./location-badge";

export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-8">
        <LocationBadge />
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <nav className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            <Link
              href="/imprint"
              className="hover:text-foreground transition-colors"
            >
              Imprint
            </Link>
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
          </nav>
          <p className="text-muted-foreground text-xs">
            © <CopyrightYear /> lottaprojects
          </p>
        </div>
      </div>
    </footer>
  );
}
