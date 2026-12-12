import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "MDCAT ECAT Aggregate Calculator — Merit Formula Ke Sath",
  description:
    "MDCAT aggregate calculator PMDC formula (Matric 10%, FSc 40%, MDCAT 50%) aur ECAT aggregate calculator UET Lahore formula (Matric 17%, FSc Part-I 50%, ECAT 33%) ke sath. Marks daalein, aggregate nikalein.",
  alternates: { canonical: "/tools/mdcat-ecat-aggregate-calculator" },
};

const FAQS = [
  {
    q: "MDCAT aggregate formula kya hai?",
    a: "PMDC Admissions Regulations 2026 ke mutabiq: Matric 10%, FSc (Pre-Medical) 40% aur MDCAT 50%. MDCAT kul 180 marks ka hota hai. Aggregate = (Matric/total × 10) + (FSc/total × 40) + (MDCAT/180 × 50).",
  },
  {
    q: "ECAT aggregate formula kya hai?",
    a: "UET Lahore ke Undergraduate Prospectus Fall 2026 ke mutabiq: Matric 17%, FSc Part-I 50% aur ECAT 33%. ECAT kul 400 marks ka hota hai aur FSc ka sirf Part-I gina jata hai.",
  },
  {
    q: "Kya ye aggregate merit list wala hi hoga?",
    a: "Hisaab wahi hai, lekin merit list me quota, domicile, rounding aur eligibility bhi shamil hoti hai. Apni university ka prospectus aur merit list lazmi confirm karein.",
  },
];

export default function Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question", name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
        MDCAT / ECAT Aggregate Calculator
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-zinc-600">
        Matric, FSc aur entry test ke marks daalein, aggregate foran niklega —
        hisaab ki poori tafseel ke sath. MDCAT ka formula PMDC ke mutabiq hai aur
        ECAT ka UET Lahore ke prospectus ke mutabiq.
      </p>
      <div className="mt-8"><Calculator /></div>
      <h2 className="mt-12 text-xl font-extrabold text-zinc-900">Formula</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-zinc-600">
        <p><strong>MDCAT (PMDC, session 2026-27):</strong> Aggregate = (Matric ÷ total × 10) + (FSc ÷ total × 40) + (MDCAT ÷ 180 × 50)</p>
        <p><strong>ECAT (UET Lahore, Fall 2026):</strong> Aggregate = (Matric ÷ total × 17) + (FSc Part-I ÷ total × 50) + (ECAT ÷ 400 × 33)</p>
        <p>Formula December 2026 me PMDC Admissions Regulations 2026 aur UET Lahore Undergraduate Prospectus Fall 2026 se verify kiya gaya hai. Har saal prospectus confirm karna zaroori hai.</p>
      </div>
      <h2 className="mt-10 text-xl font-extrabold text-zinc-900">Students Ke Liye Guides</h2>
      <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed text-zinc-600">
        <li><a href="/guides/duplicate-matric-inter-certificate" className="font-semibold text-green-700 hover:underline">Duplicate Matric/Inter certificate banwane ka tareeqa</a></li>
        <li><a href="/guides/domicile-certificate-banane-ka-tareeqa" className="font-semibold text-green-700 hover:underline">Domicile certificate banane ka tareeqa</a> — admission ke liye zaroori hai</li>
      </ul>
      <h2 className="mt-10 text-xl font-extrabold text-zinc-900">Aksar Poche Jane Wale Sawal</h2>
      <div className="mt-4 space-y-5">
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3 className="font-bold text-zinc-900">{f.q}</h3>
            <p className="mt-1 leading-relaxed text-zinc-600">{f.a}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-sm text-zinc-500">
        Deegar tools: <a href="/tools/cod-profit-calculator" className="font-semibold text-green-700 hover:underline">COD Profit Calculator</a> ·{" "}
        <a href="/tools/solar-quote-checker" className="font-semibold text-green-700 hover:underline">Solar Quote Checker</a>
      </p>
    </section>
  );
}
