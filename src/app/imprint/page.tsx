import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Imprint — lottaprojects",
  description: "Legal information and contact details for lottaprojects.",
};

export default function ImprintPage() {
  return (
    <PageShell title="Imprint">
      <p className="text-foreground font-medium">
        Information pursuant to § 5 DDG
      </p>

      <div>
        <p className="text-foreground font-medium">Deus Vult GmbH</p>
        <p>Neue Mainzer Str. 84</p>
        <p>60311 Frankfurt am Main</p>
        <p>Germany</p>
      </div>

      <div>
        <p className="text-foreground font-medium">
          Represented by (Managing Directors)
        </p>
        <p>Martino Klapez</p>
        <p>Valerius Schleich</p>
      </div>

      <div>
        <p className="text-foreground font-medium">Contact</p>
        <p>
          Email:{" "}
          <a
            href="mailto:hello@lottaprojects.com"
            className="text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            hello@lottaprojects.com
          </a>
        </p>
      </div>

      <div>
        <p className="text-foreground font-medium">Commercial Register</p>
        <p>Register Court: Amtsgericht Frankfurt am Main</p>
        <p>Registration Number: HRB 145239</p>
      </div>

      <div>
        <p className="text-foreground font-medium">
          VAT ID (USt-IdNr. pursuant to § 27a UStG)
        </p>
        <p>DE466101237</p>
      </div>
    </PageShell>
  );
}
