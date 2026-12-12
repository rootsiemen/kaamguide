import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "COD Profit Calculator Pakistan — Asal Profit Per Order Nikalein",
  description:
    "Pakistan ke Shopify aur Daraz sellers ke liye free COD profit calculator: selling price, courier, ad cost aur return/RTO rate daal kar asal profit per order aur 100 orders ka hisaab nikalein.",
  alternates: { canonical: "/tools/cod-profit-calculator" },
};

const FAQS = [
  {
    q: "COD profit kese calculate hota hai?",
    a: "Delivered order par price aur delivery charges me se product cost, courier, packaging, ad cost aur COD fee nikalta hai. Return order par courier, return charges, packaging aur ad cost doob jata hai. Asal profit dono ko RTO rate ke hisab se mila kar nikala jata hai.",
  },
  {
    q: "RTO rate kitna hona chahiye?",
    a: "Pakistan me COD RTO aam tor par 15% se 35% ke darmiyan hota hai. Order confirmation call, sahi address aur WhatsApp confirmation se RTO kam hota hai.",
  },
  {
    q: "Break-even ad cost kya hai?",
    a: "Ye woh zyada se zyada ad cost per order hai jis par aap na profit me hain na nuqsan me. Is se zyada ad cost hua to har order nuqsan dega.",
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
        COD Profit Calculator Pakistan
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-zinc-600">
        Sirf selling price minus product cost profit nahi hota. Courier, packaging,
        ad cost, COD fee aur sab se barh kar <strong>return/RTO</strong> asal profit
        kha jata hai. Apne numbers daalein aur dekhein ke har order par asal me
        kitna bachta hai — aur 100 orders par kitna.
      </p>
      <div className="mt-8"><Calculator /></div>
      <h2 className="mt-12 text-xl font-extrabold text-zinc-900">Profit Barhane Ke Tareeqay</h2>
      <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed text-zinc-600">
        <li>Har order ko dispatch se pehle call ya WhatsApp par confirm karein — RTO sab se bara kharcha hai.</li>
        <li>Ad cost per order ko break-even se neechay rakhein, warna scale karna nuqsan barhayega.</li>
        <li>Delivery charges customer se lein ya price me shamil karein, lekin hisaab dono ka rakhein.</li>
        <li>Business shuru karne se pehle <a href="/guides/fbr-filer-banne-ka-tareeqa" className="font-semibold text-green-700 hover:underline">FBR filer banne ki guide</a> parh lein.</li>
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
        Deegar tools: <a href="/tools/solar-quote-checker" className="font-semibold text-green-700 hover:underline">Solar Quote Checker</a> ·{" "}
        <a href="/tools/mdcat-ecat-aggregate-calculator" className="font-semibold text-green-700 hover:underline">MDCAT/ECAT Aggregate Calculator</a>
      </p>
    </section>
  );
}
