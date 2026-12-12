import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Solar Quote Checker Pakistan — Installer Ki Quote Mehngi Hai Ya Theek?",
  description:
    "Solar installer ki quote daalein aur per watt rate market range se compare karein. 5kW, 10kW on-grid aur hybrid system ki munasib qeemat, missing items aur installer se pochne wale sawal.",
  alternates: { canonical: "/tools/solar-quote-checker" },
};

const FAQS = [
  {
    q: "5kW solar system ki qeemat Pakistan me kitni honi chahiye?",
    a: "December 2026 ke market andazon ke mutabiq 5kW on-grid system takreeban Rs 5.5 se 7.5 lakh aur hybrid (battery ke sath) Rs 9.5 se 13 lakh ke aas paas hai. Brand, sheher aur roof ki halat se farq parta hai.",
  },
  {
    q: "Per watt rate kese nikala jata hai?",
    a: "Total quote ko system ke kul watts se taqseem karein. Masalan 5kW system ki Rs 6,50,000 quote ka matlab hai Rs 130 per watt. Isi number ko market range se compare kiya jata hai.",
  },
  {
    q: "Sirf panel ki qeemat aur poore system ki qeemat me kya farq hai?",
    a: "Tier-1 panel sirf Rs 38-46 per watt ke aas paas hai, lekin inverter, structure, wiring, earthing aur labour mila kar poora installed system Rs 95-220 per watt tak jata hai, system type par munhasir hai.",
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
        Solar Quote Checker Pakistan
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-zinc-600">
        Installer ne quote de di hai lekin samajh nahi aa raha ke mehngi hai ya
        theek? System size aur total quote daalein — tool per watt rate nikaal kar
        December 2026 ki market range se compare karega aur batayega ke quote me
        kya cheezain missing hain.
      </p>
      <div className="mt-8"><Calculator /></div>
      <h2 className="mt-12 text-xl font-extrabold text-zinc-900">Quote Lene Se Pehle</h2>
      <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed text-zinc-600">
        <li>Kam az kam 3 installers se likhi hui quote lein, panel aur inverter ka brand/model lazmi likhwayein.</li>
        <li>Net billing ke liye <a href="/guides/solar-net-billing-apply-online-pakistan" className="font-semibold text-green-700 hover:underline">solar net billing apply karne ki guide</a> parh lein.</li>
        <li>Sarkari scheme ke liye <a href="/guides/cm-punjab-free-solar-panel-scheme-apply-online" className="font-semibold text-green-700 hover:underline">CM Punjab free solar panel scheme</a> check karein.</li>
        <li>Bijli ka bill samajhne ke liye <a href="/guides/bijli-ka-bill-online-check" className="font-semibold text-green-700 hover:underline">bijli bill online check</a> wali guide dekhein.</li>
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-zinc-500">
        Market ranges December 2026 ke public market rates par mabni andazay hain
        (panel Rs 38–46/Watt, installed system type ke hisab se). Qeematain dollar
        rate aur sheher ke hisab se badalti hain — final faislay se pehle taaza
        quote lazmi lein.
      </p>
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
        <a href="/tools/mdcat-ecat-aggregate-calculator" className="font-semibold text-green-700 hover:underline">MDCAT/ECAT Aggregate Calculator</a>
      </p>
    </section>
  );
}
