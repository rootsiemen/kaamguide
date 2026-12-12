import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Tools — Calculator Roman Urdu Me",
  description:
    "KaamGuide ke free tools: COD profit calculator, solar quote checker aur MDCAT/ECAT aggregate calculator. Koi signup nahi, hisaab foran.",
  alternates: { canonical: "/tools" },
};

const TOOLS = [
  {
    href: "/tools/cod-profit-calculator",
    title: "COD Profit Calculator",
    blurb: "Shopify/Daraz sellers ke liye: courier, ads aur return/RTO mila kar asal profit per order nikalein.",
  },
  {
    href: "/tools/solar-quote-checker",
    title: "Solar Quote Checker",
    blurb: "Installer ki quote per watt market range se compare karein — mehngi hai ya theek, foran pata chale.",
  },
  {
    href: "/tools/mdcat-ecat-aggregate-calculator",
    title: "MDCAT / ECAT Aggregate Calculator",
    blurb: "PMDC aur UET Lahore ke official formula se apna aggregate nikalein, tafseel ke sath.",
  },
];

export default function Page() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
        Free Tools
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-zinc-600">
        Roz-marra ke hisaab ke liye free calculators — koi signup nahi, koi fees
        nahi. Numbers daalein, jawab foran lein.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {TOOLS.map((t) => (
          <a key={t.href} href={t.href}
            className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-green-500 hover:shadow-md">
            <h2 className="font-bold leading-snug text-zinc-900">{t.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">{t.blurb}</p>
            <p className="mt-3 text-sm font-semibold text-green-700">Tool kholein →</p>
          </a>
        ))}
      </div>
    </section>
  );
}
