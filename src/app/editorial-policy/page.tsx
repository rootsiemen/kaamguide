import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "KaamGuide editorial policy — hum fees aur process official sources se kaise verify karte hain, ghaltiyan kaise durust hoti hain, aur ishtehaarat hamari guides par asar kyun nahi dalte.",
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
        Editorial Policy
      </h1>
      <div className="prose-article">
        <p>
          <strong>Last updated: December 21, 2026</strong>
        </p>
        <p>
          KaamGuide Pakistan ke sarkari kaamon ki Roman Urdu guides publish
          karta hai. Har guide ki tehqeeq, tehreer aur editing ki nigrani{" "}
          <strong>Muhammad Raza Haider, Founder &amp; Editor</strong>, karte
          hain. Ye policy batati hai ke hum maloomat kahan se lete hain, usay
          kaise verify karte hain, aur ghalti milne par kya karte hain.
        </p>

        <h2>Sources: official maloomat pehle</h2>
        <ul>
          <li>
            Fees, documents, eligibility aur process ki buniyad mutaliqa
            idaray ki official website, published fee chart, gazette
            notification ya official press release hoti hai — masalan NADRA,
            Directorate General of Passports, FBR, ya mutaliqa provincial
            department.
          </li>
          <li>
            Jahan official source online maujood ho, guide me us ka link
            dene ki koshish ki jati hai taake parhne wala khud tasdeeq kar
            sake.
          </li>
          <li>
            Social media posts, agenton ke daaway aur ghair-mustanad websites
            ko fees ya rules ka source nahi banaya jata.
          </li>
          <li>
            Agar kisi fee ya rule ki official tasdeeq na mil sake to guide me
            usay pakki maloomat ke tor par pesh nahi kiya jata; ya to wo
            hissa chhor diya jata hai ya wazeh likha jata hai ke tasdeeq
            baqi hai.
          </li>
        </ul>

        <h2>Verification aur update</h2>
        <ul>
          <li>
            Har guide par publish ya update ki tareekh di jati hai. Fees aur
            rules badalne ki ittila mile to guide ko official source se
            dobara verify karke update kiya jata hai aur tareekh badal di
            jati hai.
          </li>
          <li>
            Technology tools tehqeeq aur draft me madad kar sakte hain, lekin
            koi guide editor ki official-source verification ke baghair
            publish nahi hoti. Shaya shuda maloomat ki zimmedari editor ki
            hai.
          </li>
          <li>
            Sarkari fees aur rules waqt ke saath badalte rehte hain, is liye
            apply karne se pehle mutaliqa idaray ki official website se
            aakhri tasdeeq hamesha kar lein.
          </li>
        </ul>

        <h2>Ghalti ki durustgi (corrections)</h2>
        <p>
          Agar kisi guide me ghalat fee, purana process ya koi aur ghalti
          nazar aye to <a href="/contact">Contact page</a> par diye gaye
          email par humein bata dein. Hum official source se verify karke
          guide durust kar dete hain aur update ki tareekh bhi badal di jati
          hai. Barri tabdeeli ki surat me guide me note bhi shamil kiya jata
          hai ke kya badla.
        </p>

        <h2>Azadi aur ishtehaarat</h2>
        <ul>
          <li>
            KaamGuide kisi sarkari idaray se mansalik nahi hai aur koi
            sarkari service faraham nahi karta.
          </li>
          <li>
            Hum kisi agent, consultancy ya service provider se commission
            nahi lete, aur kisi guide ka content kisi ishtehaar dene walay ke
            kehne par nahi badla jata.
          </li>
          <li>
            Website par Google AdSense ke ishtehaarat chal sakte hain.
            Ishtehaarat hamari editorial maloomat se alag hain aur kisi
            product ya service ki sifarish nahi hain.
          </li>
        </ul>

        <h2>Zaati maloomat kabhi na bhejein</h2>
        <p>
          Correction ya sawal bhejte waqt apna CNIC number, passport number ya
          koi zaati dastaveez kabhi na bhejein. Humein aisi maloomat ki
          zaroorat nahi hoti aur hum kabhi email par ye nahi mangtay.
        </p>
      </div>
    </div>
  );
}
