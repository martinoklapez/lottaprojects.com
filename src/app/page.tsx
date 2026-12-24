import { LocationBadge } from "@/components/location-badge";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <div className="bg-background flex flex-1 flex-col">
      <main className="flex flex-1 flex-col items-center px-4 sm:px-8">
        <section className="flex w-full max-w-4xl flex-1 flex-col items-center justify-center py-16 text-center sm:py-20">
          <Logo />

          <h1 className="text-foreground mt-10 max-w-3xl text-[2.125rem] leading-[1.05] font-semibold tracking-tight text-balance sm:mt-12 sm:text-5xl md:text-6xl">
            Consumer apps with distribution in their DNA
          </h1>

          <p className="text-muted-foreground mt-6 text-base leading-relaxed sm:text-lg">
            An independent app studio in{" "}
            <LocationBadge className="mx-0.5 align-[-0.15em]" />.
          </p>

          <div
            id="contact"
            className="mt-16 flex scroll-mt-16 flex-col items-center sm:mt-20"
          >
            <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">
              Say hi
            </p>
            <a
              href="mailto:hello@lottaprojects.com"
              className="text-foreground mt-2 text-3xl font-medium tracking-tight underline decoration-1 underline-offset-[6px] transition-opacity hover:opacity-70 sm:text-4xl md:text-5xl"
            >
              hello@lottaprojects.com
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
