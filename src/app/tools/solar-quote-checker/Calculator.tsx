"use client";
import { useMemo, useState } from "react";

const fmt = (n: number) => "Rs " + Math.round(n).toLocaleString("en-PK");

function Field(props: { label: string; value: number; set: (n: number) => void; suffix?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-zinc-700">{props.label}</span>
      <span className="mt-1 flex items-center gap-2">
        <input type="number" inputMode="decimal" value={props.value}
          onChange={(e) => props.set(Number(e.target.value) || 0)}
          className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-base focus:border-green-600 focus:outline-none" />
        {props.suffix && <span className="text-sm text-zinc-500">{props.suffix}</span>}
      </span>
    </label>
  );
}

const RANGES: Record<string, { low: number; high: number; label: string }> = {
  ongrid: { low: 95, high: 150, label: "On-Grid (battery nahi)" },
  hybrid: { low: 150, high: 220, label: "Hybrid (battery ke sath)" },
  offgrid: { low: 180, high: 260, label: "Off-Grid (battery ke sath)" },
};

export default function Calculator() {
  const [kw, setKw] = useState(5);
  const [quote, setQuote] = useState(650000);
  const [type, setType] = useState("ongrid");
  const [panels, setPanels] = useState(9);
  const [panelWatt, setPanelWatt] = useState(585);
  const [batteryKwh, setBatteryKwh] = useState(0);
  const [city, setCity] = useState("");
  const [low, setLow] = useState(RANGES.ongrid.low);
  const [high, setHigh] = useState(RANGES.ongrid.high);
  const [included, setIncluded] = useState<Record<string, boolean>>({
    structure: true, wiring: true, earthing: true, netMetering: false, labour: true,
  });

  const changeType = (t: string) => {
    setType(t); setLow(RANGES[t].low); setHigh(RANGES[t].high);
  };

  const r = useMemo(() => {
    const watts = kw * 1000;
    const perWatt = watts > 0 ? quote / watts : 0;
    const panelWatts = panels * panelWatt;
    const verdict = perWatt < low ? "sasti" : perWatt <= high ? "theek" : "mehngi";
    const fairLow = watts * low, fairHigh = watts * high;
    const missing = Object.entries(included).filter(([, v]) => !v).map(([k]) => k);
    return { perWatt, panelWatts, verdict, fairLow, fairHigh, missing };
  }, [kw, quote, panels, panelWatt, low, high, included]);

  const labels: Record<string, string> = {
    structure: "Mounting structure", wiring: "Wiring / cables / breakers",
    earthing: "Earthing", netMetering: "Net metering / net billing file",
    labour: "Installation labour",
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="grid grid-cols-2 gap-4">
          <Field label="System Size" value={kw} set={setKw} suffix="kW" />
          <Field label="Total Quote (Rs)" value={quote} set={setQuote} />
          <Field label="Panels ki Tadaad" value={panels} set={setPanels} />
          <Field label="Har Panel ke Watt" value={panelWatt} set={setPanelWatt} suffix="W" />
          <Field label="Battery Size (agar hai)" value={batteryKwh} set={setBatteryKwh} suffix="kWh" />
          <label className="block">
            <span className="text-sm font-semibold text-zinc-700">Sheher</span>
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Masalan Lahore"
              className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-base focus:border-green-600 focus:outline-none" />
          </label>
        </div>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-zinc-700">System Type</span>
          <select value={type} onChange={(e) => changeType(e.target.value)}
            className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-base">
            {Object.entries(RANGES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </label>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-zinc-700">Quote me kya kya shamil hai?</legend>
          <div className="mt-2 space-y-2">
            {Object.keys(labels).map((k) => (
              <label key={k} className="flex items-center gap-2 text-sm text-zinc-700">
                <input type="checkbox" checked={included[k]}
                  onChange={(e) => setIncluded({ ...included, [k]: e.target.checked })}
                  className="h-4 w-4 accent-green-700" />
                {labels[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Field label="Market Range Kam (Rs/Watt)" value={low} set={setLow} />
          <Field label="Market Range Zyada (Rs/Watt)" value={high} set={setHigh} />
        </div>
        <p className="mt-2 text-xs text-zinc-500">Market range December 2026 ke andazay hain, aap badal sakte hain. Panel sirf Rs 38–46/Watt ke aas paas hai, poora installed system is se mehnga hota hai.</p>
      </div>
      <div className={`rounded-2xl border p-5 ${r.verdict === "mehngi" ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}`}>
        <h2 className="font-extrabold text-zinc-900">Quote ka Natija{city ? ` — ${city}` : ""}</h2>
        <p className="mt-3 text-3xl font-extrabold text-zinc-900">Rs {r.perWatt.toFixed(0)} <span className="text-base font-semibold text-zinc-500">per watt</span></p>
        <p className="mt-2 font-bold">
          {r.verdict === "sasti" && "Ye quote market range se sasti hai — brand aur warranty lazmi check karein."}
          {r.verdict === "theek" && "Ye quote market range ke andar hai — munasib lagti hai."}
          {r.verdict === "mehngi" && "Ye quote market range se mehngi hai — doosri quote lazmi lein aur negotiate karein."}
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt>Munasib qeemat ki range</dt><dd className="font-bold">{fmt(r.fairLow)} – {fmt(r.fairHigh)}</dd></div>
          <div className="flex justify-between"><dt>Panels se banti kul capacity</dt><dd className="font-bold">{(r.panelWatts / 1000).toFixed(2)} kW</dd></div>
          {batteryKwh > 0 && <div className="flex justify-between"><dt>Battery</dt><dd className="font-bold">{batteryKwh} kWh</dd></div>}
        </dl>
        {r.missing.length > 0 && (
          <div className="mt-4 rounded-xl bg-amber-100 p-3 text-sm text-amber-900">
            <p className="font-bold">Quote me ye cheezain shamil nahi lagti:</p>
            <ul className="mt-1 list-inside list-disc">
              {r.missing.map((k) => <li key={k}>{labels[k]}</li>)}
            </ul>
            <p className="mt-1">In ka kharcha baad me alag se par sakta hai.</p>
          </div>
        )}
        <h3 className="mt-5 font-bold text-zinc-900">Installer se ye sawal lazmi poochein</h3>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-zinc-700">
          <li>Panel ka brand, model aur watt likh kar dein, warranty kitne saal?</li>
          <li>Inverter ka brand aur warranty? Battery ki type aur warranty?</li>
          <li>Structure, wiring, earthing aur labour quote me shamil hai ya alag?</li>
          <li>Net metering / net billing ki file aur fees kis ke zimme?</li>
          <li>Payment schedule kya hai — advance kitna aur kab?</li>
        </ul>
      </div>
    </div>
  );
}
