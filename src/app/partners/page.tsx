import type { Metadata } from "next";
import { EMAIL } from "@/data/links";

// Unlisted page for the Kingsday Blockparty 2027 partner deck: the PDF links here
// because PDFs can't play video. Not in the nav, kept out of search.
export const metadata: Metadata = {
  title: "CloseCall · Partners",
  description: "Kingsday Blockparty recap for partners",
  robots: { index: false, follow: false },
};

export default function PartnersPage() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 pt-[76px] md:px-8">
      <p className="label">Kingsday Blockparty · Partners</p>
      <h1 className="display mt-[19px] text-[clamp(3rem,10vw,103px)]">The recap</h1>
      <p className="mt-[19px] max-w-[560px]">Kingsday 2026, edition two, on the Herengracht.</p>
      <div className="mt-[57px] border border-ink bg-ink">
        <video
          className="block aspect-video w-full"
          src="/video/kingsday-2026-recap.mp4"
          poster="/video/kingsday-2026-recap-poster.jpg"
          controls
          playsInline
          preload="metadata"
        />
      </div>
      <div className="mt-[38px] border border-ink bg-paper p-5 md:p-[30px]">
        <p className="label">Partnerships</p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-[19px] block text-[clamp(1.4rem,3vw,34px)] leading-none underline-offset-4 hover:underline"
        >
          {EMAIL}
        </a>
      </div>
    </section>
  );
}
