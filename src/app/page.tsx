import Image from "next/image";
import { INSTAGRAM } from "@/data/links";

// Holding page until the new site launches (expected January 2027).
// The full homepage is in git history: commit 45e188c, src/app/page.tsx.
export default function Homepage() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-120px)] w-full max-w-[1400px] flex-col justify-between px-4 pt-[30px] md:px-8">
      <Image
        src="/brand/logos/closecall-wordmark.png"
        alt="CloseCall"
        width={1600}
        height={171}
        priority
        className="h-[14px] w-auto self-start md:h-[17px]"
      />
      <div className="py-[76px]">
        <h1 className="display text-[clamp(1.4rem,7vw,103px)]">
          Website in
          <br />
          development
        </h1>
        <p className="mt-[30px] text-[clamp(1.2rem,2.4vw,28px)] leading-tight">Expected launch January 2027</p>
      </div>
      <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="label self-start underline-offset-4 hover:underline">
        Follow @itsaclosecall for news ↗
      </a>
    </section>
  );
}
