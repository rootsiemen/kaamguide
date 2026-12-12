"use client";
import { useMemo, useState } from "react";

const fmt = (n: number) =>
  "Rs " + Math.round(n).toLocaleString("en-PK");

function Field(props: {
  label: string;
  value: number;
  set: (n: number) => void;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-zinc-700">{props.label}</span>
      <span className="mt-1 flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          value={props.value}
          onChange={(e) => props.set(Number(e.target.value) || 0)}
          className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-base focus:border-green-600 focus:outline-none"
        />
        {props.suffix && <span className="text-sm text-zinc-500">{props.suffix}</span>}
      </span>
    </label>
  );
}

export default function Calculator() {
  const [price, setPrice] = useState(2999);
  const [cost, setCost] = useState(1200);
  const [shipCharged, setShipCharged] = useState(250);
  const [courier, setCourier] = useState(350);
  const [packaging, setPackaging] = useState(60);
  const [adCost, setAdCost] = useState(400);
  const [rto, setRto] = useState(25);
  const [returnCourier, setReturnCourier] = useState(200);
  const [codFeePct, setCodFeePct] = useState(2);
  const [other, setOther] = useState(50);

  const r = useMemo(() => {
    const revenue = price + shipCharged;
    const codFee = (revenue * codFeePct) / 100;
    const deliveredProfit =
      revenue - cost - courier - packaging - adCost - codFee - other;
    const returnLoss = courier + returnCourier + packaging + adCost + other;
    const d = Math.min(100, Math.max(0, 100 - rto)) / 100;
    const perOrder = d * deliveredProfit - (1 - d) * returnLoss;
    const per100 = perOrder * 100;
    const breakEvenAd =
      d > 0
        ? (d * (revenue - cost - courier - packaging - codFee - other) -
            (1 - d) * (courier + returnCourier + packaging + other))
        : 0;
    const margin = revenue > 0 ? (perOrder / revenue) * 100 : 0;
    return { revenue, codFee, deliveredProfit, returnLoss, perOrder, per100, breakEvenAd, margin };
  }, [price, cost, shipCharged, courier, packaging, adCost, rto, returnCourier, codFeePct, other]);

  const preset = (name: string) => {
    if (name === "shopify") {
      setCodFeePct(2); setCourier(350); setReturnCourier(200); setRto(25);
    } else {
      setCodFeePct(8); setCourier(0); setReturnCourier(0); setRto(20);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex gap-2">
          <button onClick={() => preset("shopify")} className="rounded-full bg-green-700 px-4 py-1.5 text-sm font-semibold text-white">Shopify / Apni Website</button>
          <button onClick={() => preset("daraz")} className="rounded-full border border-green-700 px-4 py-1.5 text-sm font-semibold text-green-800">Daraz Style</button>
        </div>
        <p className="mt-2 text-xs text-zinc-500">Preset sirf shuruaat hai — har number apne asal kharchay ke hisab se badal lein.</p>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Field label="Selling Price (Rs)" value={price} set={setPrice} />
          <Field label="Product Cost (Rs)" value={cost} set={setCost} />
          <Field label="Customer se Delivery Charges (Rs)" value={shipCharged} set={setShipCharged} />
          <Field label="Courier Cost per Order (Rs)" value={courier} set={setCourier} />
          <Field label="Packaging (Rs)" value={packaging} set={setPackaging} />
          <Field label="Ad Cost per Order (Rs)" value={adCost} set={setAdCost} />
          <Field label="Return / RTO Rate" value={rto} set={setRto} suffix="%" />
          <Field label="Return Courier Cost (Rs)" value={returnCourier} set={setReturnCourier} />
          <Field label="COD / Platform Fee" value={codFeePct} set={setCodFeePct} suffix="%" />
          <Field label="Deegar Kharcha per Order (Rs)" value={other} set={setOther} />
        </div>
      </div>
      <div className={`rounded-2xl border p-5 ${r.perOrder >= 0 ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
        <h2 className="font-extrabold text-zinc-900">Natija</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between"><dt>Delivered order par profit</dt><dd className="font-bold">{fmt(r.deliveredProfit)}</dd></div>
          <div className="flex justify-between"><dt>Return order par nuqsan</dt><dd className="font-bold">-{fmt(r.returnLoss)}</dd></div>
          <div className="flex justify-between border-t border-zinc-300 pt-3 text-base"><dt className="font-bold">Asal profit per order (returns mila kar)</dt><dd className="font-extrabold">{fmt(r.perOrder)}</dd></div>
          <div className="flex justify-between"><dt>100 orders par profit</dt><dd className="font-bold">{fmt(r.per100)}</dd></div>
          <div className="flex justify-between"><dt>Margin</dt><dd className="font-bold">{r.margin.toFixed(1)}%</dd></div>
          <div className="flex justify-between"><dt>Break-even ad cost (is se zyada = nuqsan)</dt><dd className="font-bold">{fmt(Math.max(0, r.breakEvenAd))}</dd></div>
        </dl>
        {r.perOrder < 0 && (
          <p className="mt-4 rounded-xl bg-red-100 p-3 text-sm font-semibold text-red-800">
            Warning: in numbers par aap har order par nuqsan kar rahe hain. Price barhayein, ad cost kam karein ya RTO ghatayein.
          </p>
        )}
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
          Formula: delivered profit = price + delivery charges − product − courier − packaging − ads − COD fee − deegar. Return par courier, return charges, packaging aur ad cost doob jata hai.
        </p>
      </div>
    </div>
  );
}
