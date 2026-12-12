"use client";
import { useMemo, useState } from "react";

function Pair(props: {
  label: string; obtained: number; total: number;
  setObtained: (n: number) => void; setTotal: (n: number) => void;
}) {
  const input = "w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-base focus:border-green-600 focus:outline-none";
  return (
    <div>
      <span className="text-sm font-semibold text-zinc-700">{props.label}</span>
      <div className="mt-1 grid grid-cols-2 gap-2">
        <input type="number" inputMode="decimal" aria-label={`${props.label} obtained marks`}
          value={props.obtained} onChange={(e) => props.setObtained(Number(e.target.value) || 0)} className={input} />
        <input type="number" inputMode="decimal" aria-label={`${props.label} total marks`}
          value={props.total} onChange={(e) => props.setTotal(Number(e.target.value) || 0)} className={input} />
      </div>
      <p className="mt-1 text-xs text-zinc-500">Hasil karda marks / kul marks</p>
    </div>
  );
}

const VARIANTS = {
  mdcat: { label: "MDCAT (PMDC) — Matric 10%, FSc 40%, MDCAT 50%", w: [10, 40, 50], testTotal: 180, fscLabel: "FSc (Pre-Medical) Marks", testLabel: "MDCAT Marks" },
  ecat: { label: "ECAT (UET Lahore) — Matric 17%, FSc Part-I 50%, ECAT 33%", w: [17, 50, 33], testTotal: 400, fscLabel: "FSc Part-I Marks", testLabel: "ECAT Marks" },
  custom: { label: "Custom Weights (apni university ke hisab se)", w: [10, 40, 50], testTotal: 200, fscLabel: "FSc / Intermediate Marks", testLabel: "Entry Test Marks" },
} as const;

export default function Calculator() {
  const [variant, setVariant] = useState<keyof typeof VARIANTS>("mdcat");
  const [matric, setMatric] = useState(1020);
  const [matricTotal, setMatricTotal] = useState(1100);
  const [fsc, setFsc] = useState(1010);
  const [fscTotal, setFscTotal] = useState(1200);
  const [test, setTest] = useState(160);
  const [testTotal, setTestTotal] = useState(180);
  const [weights, setWeights] = useState<number[]>([...VARIANTS.mdcat.w]);

  const changeVariant = (v: keyof typeof VARIANTS) => {
    setVariant(v);
    setWeights([...VARIANTS[v].w]);
    setTestTotal(VARIANTS[v].testTotal);
    if (v === "ecat") { setFscTotal(550); setFsc(480); setTest(260); }
    if (v === "mdcat") { setFscTotal(1200); setFsc(1010); setTest(160); }
  };

  const r = useMemo(() => {
    const parts = [
      { name: "Matric", pct: matricTotal > 0 ? (matric / matricTotal) * 100 : 0, w: weights[0] },
      { name: "FSc", pct: fscTotal > 0 ? (fsc / fscTotal) * 100 : 0, w: weights[1] },
      { name: "Entry Test", pct: testTotal > 0 ? (test / testTotal) * 100 : 0, w: weights[2] },
    ].map((p) => ({ ...p, points: (p.pct * p.w) / 100 }));
    return { parts, aggregate: parts.reduce((s, p) => s + p.points, 0) };
  }, [matric, matricTotal, fsc, fscTotal, test, testTotal, weights]);

  const v = VARIANTS[variant];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <label className="block">
          <span className="text-sm font-semibold text-zinc-700">Formula Chunein</span>
          <select value={variant} onChange={(e) => changeVariant(e.target.value as keyof typeof VARIANTS)}
            className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-base">
            {Object.entries(VARIANTS).map(([k, x]) => <option key={k} value={k}>{x.label}</option>)}
          </select>
        </label>
        <div className="mt-4 space-y-4">
          <Pair label="Matric Marks" obtained={matric} total={matricTotal} setObtained={setMatric} setTotal={setMatricTotal} />
          <Pair label={v.fscLabel} obtained={fsc} total={fscTotal} setObtained={setFsc} setTotal={setFscTotal} />
          <Pair label={v.testLabel} obtained={test} total={testTotal} setObtained={setTest} setTotal={setTestTotal} />
        </div>
        {variant === "custom" && (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {["Matric %", "FSc %", "Test %"].map((label, i) => (
              <label key={label} className="block">
                <span className="text-xs font-semibold text-zinc-700">{label}</span>
                <input type="number" value={weights[i]}
                  onChange={(e) => { const w = [...weights]; w[i] = Number(e.target.value) || 0; setWeights(w); }}
                  className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 text-base" />
              </label>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
          MDCAT formula PMDC Admissions Regulations 2026 ke mutabiq hai (session 2026-27). ECAT formula UET Lahore Undergraduate Prospectus Fall 2026 ke mutabiq hai — FSc sirf Part-I gina jata hai. Apni university ka prospectus lazmi confirm karein.
        </p>
      </div>
      <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
        <h2 className="font-extrabold text-zinc-900">Aap ka Aggregate</h2>
        <p className="mt-3 text-4xl font-extrabold text-green-800">{r.aggregate.toFixed(4)}%</p>
        <table className="mt-5 w-full text-sm">
          <thead>
            <tr className="border-b border-green-200 text-left text-zinc-500">
              <th className="py-2">Hissa</th><th>Percentage</th><th>Weight</th><th className="text-right">Points</th>
            </tr>
          </thead>
          <tbody>
            {r.parts.map((p) => (
              <tr key={p.name} className="border-b border-green-100">
                <td className="py-2 font-semibold">{p.name}</td>
                <td>{p.pct.toFixed(2)}%</td>
                <td>{p.w}%</td>
                <td className="text-right font-bold">{p.points.toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
          Ye sirf aggregate ka hisaab hai. Merit list, closing merit, quota aur eligibility har university aur saal ke hisab se alag hoti hai.
        </p>
      </div>
    </div>
  );
}
