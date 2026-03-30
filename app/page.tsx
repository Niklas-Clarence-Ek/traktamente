"use client";

import { useState, useMemo, useCallback } from "react";

const INRIKES_HEL = 300;
const INRIKES_HALV = 150;
const INRIKES_NATT = 150;

const RED_HEL = { alla: 270, lunchMiddag: 210, lunchEllerMiddag: 105, frukost: 60 };
const RED_HALV = { alla: 135, lunchMiddag: 105, lunchEllerMiddag: 53, frukost: 30 };

const countries = [
  { n: "Afghanistan", b: 340 }, { n: "Albanien", b: 460 }, { n: "Algeriet", b: 540 },
  { n: "Angola", b: 630 }, { n: "Argentina", b: 460 }, { n: "Armenien", b: 440 },
  { n: "Australien", b: 690 }, { n: "Azerbajdzjan", b: 510 }, { n: "Bahrain", b: 580 },
  { n: "Bangladesh", b: 420 }, { n: "Belgien", b: 680 }, { n: "Benin", b: 420 },
  { n: "Bolivia", b: 360 }, { n: "Bosnien-Hercegovina", b: 440 }, { n: "Botswana", b: 400 },
  { n: "Brasilien", b: 560 }, { n: "Bulgarien", b: 440 }, { n: "Burkina Faso", b: 390 },
  { n: "Chile", b: 500 }, { n: "Colombia", b: 470 }, { n: "Costa Rica", b: 440 },
  { n: "Cypern", b: 530 }, { n: "Danmark", b: 740 }, { n: "Ecuador", b: 400 },
  { n: "Egypten", b: 440 }, { n: "Elfenbenskusten", b: 510 }, { n: "Estland", b: 530 },
  { n: "Etiopien", b: 460 }, { n: "Filippinerna", b: 430 }, { n: "Finland", b: 680 },
  { n: "Frankrike", b: 680 }, { n: "Förenade Arabemiraten", b: 600 }, { n: "Georgien", b: 430 },
  { n: "Ghana", b: 460 }, { n: "Grekland", b: 550 }, { n: "Guatemala", b: 380 },
  { n: "Honduras", b: 360 }, { n: "Hongkong", b: 680 }, { n: "Indien", b: 490 },
  { n: "Indonesien", b: 440 }, { n: "Irak", b: 500 }, { n: "Iran", b: 440 },
  { n: "Irland", b: 690 }, { n: "Island", b: 710 }, { n: "Israel", b: 660 },
  { n: "Italien", b: 640 }, { n: "Jamaica", b: 480 }, { n: "Japan", b: 740 },
  { n: "Jordanien", b: 500 }, { n: "Kambodja", b: 390 }, { n: "Kamerun", b: 440 },
  { n: "Kanada", b: 600 }, { n: "Kazakstan", b: 460 }, { n: "Kenya", b: 510 },
  { n: "Kina", b: 560 }, { n: "Kongo DR", b: 510 }, { n: "Kosovo", b: 390 },
  { n: "Kroatien", b: 500 }, { n: "Kuba", b: 480 }, { n: "Kuwait", b: 530 },
  { n: "Laos", b: 370 }, { n: "Lettland", b: 530 }, { n: "Libanon", b: 530 },
  { n: "Libyen", b: 420 }, { n: "Litauen", b: 510 }, { n: "Luxemburg", b: 690 },
  { n: "Madagaskar", b: 370 }, { n: "Malaysia", b: 440 }, { n: "Mali", b: 400 },
  { n: "Malta", b: 540 }, { n: "Marocko", b: 510 }, { n: "Mexiko", b: 500 },
  { n: "Moldavien", b: 400 }, { n: "Mongoliet", b: 400 }, { n: "Montenegro", b: 440 },
  { n: "Moçambique", b: 490 }, { n: "Myanmar", b: 420 }, { n: "Nepal", b: 390 },
  { n: "Nederländerna", b: 680 }, { n: "Nicaragua", b: 370 }, { n: "Nigeria", b: 520 },
  { n: "Nordmakedonien", b: 400 }, { n: "Norge", b: 740 }, { n: "Nya Zeeland", b: 580 },
  { n: "Oman", b: 530 }, { n: "Pakistan", b: 370 }, { n: "Panama", b: 430 },
  { n: "Paraguay", b: 350 }, { n: "Peru", b: 430 }, { n: "Polen", b: 530 },
  { n: "Portugal", b: 560 }, { n: "Qatar", b: 570 }, { n: "Rumänien", b: 480 },
  { n: "Rwanda", b: 430 }, { n: "Ryssland", b: 560 }, { n: "Saudiarabien", b: 560 },
  { n: "Schweiz", b: 790 }, { n: "Senegal", b: 490 }, { n: "Serbien", b: 440 },
  { n: "Singapore", b: 640 }, { n: "Slovakien", b: 490 }, { n: "Slovenien", b: 500 },
  { n: "Spanien", b: 580 }, { n: "Sri Lanka", b: 410 }, { n: "Storbritannien", b: 730 },
  { n: "Sudan", b: 430 }, { n: "Sydafrika", b: 470 }, { n: "Sydkorea", b: 620 },
  { n: "Taiwan", b: 510 }, { n: "Tanzania", b: 480 }, { n: "Thailand", b: 450 },
  { n: "Tjeckien", b: 540 }, { n: "Tunisien", b: 430 }, { n: "Turkiet", b: 450 },
  { n: "Tyskland", b: 640 }, { n: "Uganda", b: 430 }, { n: "Ukraina", b: 480 },
  { n: "Ungern", b: 500 }, { n: "Uruguay", b: 430 }, { n: "USA", b: 700 },
  { n: "Uzbekistan", b: 380 }, { n: "Venezuela", b: 460 }, { n: "Vietnam", b: 430 },
  { n: "Zambia", b: 420 }, { n: "Zimbabwe", b: 400 }, { n: "Österrike", b: 650 },
].sort((a, b) => a.n.localeCompare(b.n, "sv"));

type DayInfo = {
  date: Date;
  type: "hel" | "halv";
  frukost: boolean;
  lunch: boolean;
  middag: boolean;
  natt: boolean;
};

function buildDays(
  startDate: string,
  startTime: string,
  endDate: string,
  endTime: string,
  prev: DayInfo[]
): DayInfo[] {
  if (!startDate || !endDate || !startTime || !endTime) return [];
  const sd = new Date(startDate + "T00:00:00");
  const ed = new Date(endDate + "T00:00:00");
  if (ed < sd) return [];

  const [sh, sm] = startTime.split(":").map(Number);
  const [eh] = endTime.split(":").map(Number);
  const em = Number(endTime.split(":")[1]);
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  const totalDays = Math.round((ed.getTime() - sd.getTime()) / 86400000) + 1;
  const days: DayInfo[] = [];

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(sd);
    d.setDate(d.getDate() + i);
    let type: "hel" | "halv";
    if (totalDays === 1) {
      type = startMin < 720 && endMin >= 1140 ? "hel" : "halv";
    } else if (i === 0) {
      type = startMin < 720 ? "hel" : "halv";
    } else if (i === totalDays - 1) {
      type = endMin >= 1140 ? "hel" : "halv";
    } else {
      type = "hel";
    }
    const isLast = i === totalDays - 1;
    const old = prev.find((p) => p.date.toDateString() === d.toDateString());
    days.push({
      date: d,
      type,
      frukost: old?.frukost ?? false,
      lunch: old?.lunch ?? false,
      middag: old?.middag ?? false,
      natt: isLast ? false : (old?.natt ?? true),
    });
  }
  return days;
}

function getMealRedInrikes(f: boolean, l: boolean, m: boolean, isHalv: boolean) {
  const r = isHalv ? RED_HALV : RED_HEL;
  if (f && l && m) return r.alla;
  if (l && m) return r.lunchMiddag;
  let t = 0;
  if (f) t += r.frukost;
  if (l) t += r.lunchEllerMiddag;
  if (m) t += r.lunchEllerMiddag;
  return t;
}

function getMealRedUtrikes(f: boolean, l: boolean, m: boolean, base: number) {
  let pct = 0;
  if (f && l && m) pct = 0.85;
  else if (l && m) pct = 0.7;
  else {
    if (f) pct += 0.15;
    if (l) pct += 0.35;
    if (m) pct += 0.35;
  }
  return Math.round(base * pct);
}

function fmt(n: number) {
  return Math.round(n).toLocaleString("sv-SE") + " kr";
}

function fmtDate(d: Date) {
  const dn = ["sön", "mån", "tis", "ons", "tor", "fre", "lör"];
  return `${dn[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;
}

function defaults() {
  const t = new Date();
  const e = new Date(t);
  e.setDate(e.getDate() + 2);
  return { sd: t.toISOString().slice(0, 10), ed: e.toISOString().slice(0, 10) };
}

export default function Home() {
  const def = defaults();
  const [tab, setTab] = useState<"inrikes" | "utrikes">("inrikes");

  const [iSD, setISD] = useState(def.sd);
  const [iST, setIST] = useState("08:00");
  const [iED, setIED] = useState(def.ed);
  const [iET, setIET] = useState("18:00");
  const [iDays, setIDays] = useState<DayInfo[]>(() =>
    buildDays(def.sd, "08:00", def.ed, "18:00", [])
  );

  const [uSD, setUSD] = useState(def.sd);
  const [uST, setUST] = useState("08:00");
  const [uED, setUED] = useState(def.ed);
  const [uET, setUET] = useState("18:00");
  const [uDays, setUDays] = useState<DayInfo[]>(() =>
    buildDays(def.sd, "08:00", def.ed, "18:00", [])
  );
  const [country, setCountry] = useState(0);

  const updateI = useCallback(
    (f: string, v: string) => {
      const s = { sd: iSD, st: iST, ed: iED, et: iET, [f]: v };
      if (f === "sd") setISD(v);
      if (f === "st") setIST(v);
      if (f === "ed") setIED(v);
      if (f === "et") setIET(v);
      setIDays((p) => buildDays(s.sd, s.st, s.ed, s.et, p));
    },
    [iSD, iST, iED, iET]
  );

  const updateU = useCallback(
    (f: string, v: string) => {
      const s = { sd: uSD, st: uST, ed: uED, et: uET, [f]: v };
      if (f === "sd") setUSD(v);
      if (f === "st") setUST(v);
      if (f === "ed") setUED(v);
      if (f === "et") setUET(v);
      setUDays((p) => buildDays(s.sd, s.st, s.ed, s.et, p));
    },
    [uSD, uST, uED, uET]
  );

  const toggleMeal = useCallback(
    (i: number, meal: "frukost" | "lunch" | "middag" | "natt", utr: boolean) => {
      const set = utr ? setUDays : setIDays;
      set((p) => p.map((d, idx) => (idx === i ? { ...d, [meal]: !d[meal] } : d)));
    },
    []
  );

  const iCalc = useMemo(() => {
    if (iDays.length === 0) return null;
    let brutto = 0,
      red = 0,
      nattTotal = 0;
    const rows = iDays.map((d) => {
      const isH = d.type === "halv";
      const base = isH ? INRIKES_HALV : INRIKES_HEL;
      const r = getMealRedInrikes(d.frukost, d.lunch, d.middag, isH);
      const natt = d.natt ? INRIKES_NATT : 0;
      brutto += base;
      red += r;
      nattTotal += natt;
      return { label: fmtDate(d.date), type: d.type, amount: base, red: r, natt };
    });
    return { rows, total: brutto - red + nattTotal, nattTotal };
  }, [iDays]);

  const uCalc = useMemo(() => {
    if (uDays.length === 0 || country === 0) return null;
    const halvNb = Math.round(country / 2);
    const nattBelopp = halvNb;
    let brutto = 0,
      red = 0,
      nattTotal = 0;
    const rows = uDays.map((d) => {
      const isH = d.type === "halv";
      const base = isH ? halvNb : country;
      const r = getMealRedUtrikes(d.frukost, d.lunch, d.middag, base);
      const natt = d.natt ? nattBelopp : 0;
      brutto += base;
      red += r;
      nattTotal += natt;
      return { label: fmtDate(d.date), type: d.type, amount: base, red: r, natt };
    });
    return { rows, total: brutto - red + nattTotal, nattTotal };
  }, [uDays, country]);

  const renderDays = (days: DayInfo[], utr: boolean) => (
    <>
      <div className="meal-legend">
        <span className="label" style={{ marginBottom: 0 }}>
          Fria måltider &amp; natt per dag
        </span>
        <span className="meal-legend-hint">F = frukost · L = lunch · M = middag · N = natt</span>
      </div>
      <div className="days-grid">
        {days.map((d, i) => {
          const isLast = i === days.length - 1;
          return (
            <div className="day-card" key={d.date.toISOString()}>
              <div className="day-card-header">
                <span className="day-card-date">{fmtDate(d.date)}</span>
                <span className={`tag tag-${d.type}`}>
                  {d.type === "hel" ? "heldag" : "halvdag"}
                </span>
              </div>
              <div className="day-card-meals">
                {(["frukost", "lunch", "middag"] as const).map((m) => (
                  <label className="meal-check" key={m}>
                    <input
                      type="checkbox"
                      checked={d[m]}
                      onChange={() => toggleMeal(i, m, utr)}
                    />
                    <span>{m === "frukost" ? "F" : m === "lunch" ? "L" : "M"}</span>
                  </label>
                ))}
                {!isLast && (
                  <label className="meal-check night-check">
                    <input
                      type="checkbox"
                      checked={d.natt}
                      onChange={() => toggleMeal(i, "natt", utr)}
                    />
                    <span>N</span>
                  </label>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  const renderResult = (
    calc: { rows: { label: string; type: string; amount: number; red: number; natt: number }[]; total: number; nattTotal: number } | null,
    showNote: boolean
  ) => {
    if (!calc) return null;
    return (
      <div className="result-card">
        {calc.rows.map((r, i) => (
          <div key={i}>
            <div className="result-row">
              <span>
                {r.label}{" "}
                <span className="result-type">
                  {r.type === "hel" ? "hel" : "halv"}
                </span>
              </span>
              <span>{r.red > 0 ? fmt(r.amount - r.red) : fmt(r.amount)}</span>
            </div>
            {r.red > 0 && (
              <div className="result-row sub">
                <span>
                  {fmt(r.amount)} − avdrag {fmt(r.red)}
                </span>
              </div>
            )}
            {r.natt > 0 && (
              <div className="result-row sub">
                <span>+ nattraktamente {fmt(r.natt)}</span>
              </div>
            )}
          </div>
        ))}
        {calc.nattTotal > 0 && (
          <div className="result-row natt-total">
            <span>Varav nattraktamente</span>
            <span>{fmt(calc.nattTotal)}</span>
          </div>
        )}
        <div className="result-row total">
          <span>Skattefritt traktamente</span>
          <span className="pos">{fmt(calc.total)}</span>
        </div>
        {showNote && calc.rows.length === 1 && (
          <p className="info-note">
            Skattefritt traktamente kräver övernattning (00–06) och minst 50 km
            från bostad/tjänsteställe.
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="page">
      <header>
        <div className="logo-mark" />
        <div>
          <h1>Traktamente 2026</h1>
          <p className="subtitle">Belopp enligt Skatteverket</p>
        </div>
      </header>

      <div className="tabs">
        <button className={`tab ${tab === "inrikes" ? "active" : ""}`} onClick={() => setTab("inrikes")}>
          Inrikes
        </button>
        <button className={`tab ${tab === "utrikes" ? "active" : ""}`} onClick={() => setTab("utrikes")}>
          Utrikes
        </button>
      </div>

      {tab === "inrikes" && (
        <div className="panel">
          <div className="field-group">
            <div className="field-row">
              <label>
                <span className="label">Avresedatum</span>
                <input type="date" value={iSD} onChange={(e) => updateI("sd", e.target.value)} />
              </label>
              <label>
                <span className="label">Avresetid</span>
                <input type="time" value={iST} onChange={(e) => updateI("st", e.target.value)} />
              </label>
            </div>
            <div className="field-row">
              <label>
                <span className="label">Hemkomstdatum</span>
                <input type="date" value={iED} onChange={(e) => updateI("ed", e.target.value)} />
              </label>
              <label>
                <span className="label">Hemkomsttid</span>
                <input type="time" value={iET} onChange={(e) => updateI("et", e.target.value)} />
              </label>
            </div>
          </div>
          {iDays.length > 0 && renderDays(iDays, false)}
          {renderResult(iCalc, true)}
        </div>
      )}

      {tab === "utrikes" && (
        <div className="panel">
          <div className="field-group">
            <label>
              <span className="label">Land</span>
              <select value={country} onChange={(e) => setCountry(Number(e.target.value))}>
                <option value={0}>Välj land...</option>
                {countries.map((c) => (
                  <option key={c.n} value={c.b}>
                    {c.n} ({c.b} kr)
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="field-group">
            <div className="field-row">
              <label>
                <span className="label">Avresedatum</span>
                <input type="date" value={uSD} onChange={(e) => updateU("sd", e.target.value)} />
              </label>
              <label>
                <span className="label">Avresetid</span>
                <input type="time" value={uST} onChange={(e) => updateU("st", e.target.value)} />
              </label>
            </div>
            <div className="field-row">
              <label>
                <span className="label">Hemkomstdatum</span>
                <input type="date" value={uED} onChange={(e) => updateU("ed", e.target.value)} />
              </label>
              <label>
                <span className="label">Hemkomsttid</span>
                <input type="time" value={uET} onChange={(e) => updateU("et", e.target.value)} />
              </label>
            </div>
          </div>
          {country === 0 && (
            <p className="info-note" style={{ marginTop: "1rem" }}>
              Välj ett land för att beräkna traktamente.
            </p>
          )}
          {uDays.length > 0 && country > 0 && renderDays(uDays, true)}
          {renderResult(uCalc, false)}
        </div>
      )}

      <footer>
        <p>
          Baserat på Skatteverkets schablonbelopp för inkomståret 2026. Heldag =
          avresa före 12:00 / hemkomst efter 19:00. Halvdag = övriga fall.
          Mellandagar räknas alltid som heldagar. Nattraktamente: inrikes 150
          kr/natt, utrikes halva normalbeloppet. Natt avser övernattning och
          utgår för alla dagar utom sista dagen.
        </p>
      </footer>
    </div>
  );
}
