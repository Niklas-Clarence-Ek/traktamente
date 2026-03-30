"use client";

import { useState, useMemo, useCallback } from "react";

const INRIKES_HEL = 300;
const INRIKES_HALV = 150;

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

type DayType = { date: Date; type: "hel" | "halv" };

function classifyDays(
  startDate: string,
  startTime: string,
  endDate: string,
  endTime: string
): { days: DayType[]; hel: number; halv: number } {
  const sd = new Date(startDate + "T00:00:00");
  const ed = new Date(endDate + "T00:00:00");
  if (ed < sd) return { days: [], hel: 0, halv: 0 };

  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  const totalDays = Math.round((ed.getTime() - sd.getTime()) / 86400000) + 1;
  const days: DayType[] = [];

  if (totalDays === 1) {
    days.push({
      date: sd,
      type: startMin < 720 && endMin >= 1140 ? "hel" : "halv",
    });
  } else {
    for (let i = 0; i < totalDays; i++) {
      const d = new Date(sd);
      d.setDate(d.getDate() + i);
      if (i === 0) {
        days.push({ date: d, type: startMin < 720 ? "hel" : "halv" });
      } else if (i === totalDays - 1) {
        days.push({ date: d, type: endMin >= 1140 ? "hel" : "halv" });
      } else {
        days.push({ date: d, type: "hel" });
      }
    }
  }

  return {
    days,
    hel: days.filter((d) => d.type === "hel").length,
    halv: days.filter((d) => d.type === "halv").length,
  };
}

function getMealReduction(
  frukost: boolean,
  lunch: boolean,
  middag: boolean,
  isHalv: boolean
) {
  const r = isHalv ? RED_HALV : RED_HEL;
  if (frukost && lunch && middag) return r.alla;
  if (lunch && middag) return r.lunchMiddag;
  let total = 0;
  if (frukost) total += r.frukost;
  if (lunch) total += r.lunchEllerMiddag;
  if (middag) total += r.lunchEllerMiddag;
  return total;
}

function fmt(n: number) {
  return Math.round(n).toLocaleString("sv-SE") + " kr";
}

function fmtDate(d: Date) {
  const days = ["sön", "mån", "tis", "ons", "tor", "fre", "lör"];
  return `${days[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;
}

function getDefaultDates() {
  const today = new Date();
  const end = new Date(today);
  end.setDate(end.getDate() + 2);
  return {
    startDate: today.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

export default function Home() {
  const defaults = getDefaultDates();
  const [tab, setTab] = useState<"inrikes" | "utrikes">("inrikes");
  const [iStartDate, setIStartDate] = useState(defaults.startDate);
  const [iStartTime, setIStartTime] = useState("08:00");
  const [iEndDate, setIEndDate] = useState(defaults.endDate);
  const [iEndTime, setIEndTime] = useState("18:00");
  const [meals, setMeals] = useState({ frukost: false, lunch: false, middag: false });

  const [uStartDate, setUStartDate] = useState(defaults.startDate);
  const [uStartTime, setUStartTime] = useState("08:00");
  const [uEndDate, setUEndDate] = useState(defaults.endDate);
  const [uEndTime, setUEndTime] = useState("18:00");
  const [uMeals, setUMeals] = useState({ frukost: false, lunch: false, middag: false });
  const [country, setCountry] = useState(0);

  const toggleMeal = useCallback(
    (key: "frukost" | "lunch" | "middag", isUtrikes: boolean) => {
      if (isUtrikes) setUMeals((m) => ({ ...m, [key]: !m[key] }));
      else setMeals((m) => ({ ...m, [key]: !m[key] }));
    },
    []
  );

  const inrikesResult = useMemo(() => {
    if (!iStartDate || !iEndDate) return null;
    const r = classifyDays(iStartDate, iStartTime, iEndDate, iEndTime);
    const redHel = getMealReduction(meals.frukost, meals.lunch, meals.middag, false);
    const redHalv = getMealReduction(meals.frukost, meals.lunch, meals.middag, true);
    const helPer = Math.max(0, INRIKES_HEL - redHel);
    const halvPer = Math.max(0, INRIKES_HALV - redHalv);
    const total = helPer * r.hel + halvPer * r.halv;
    return { ...r, redHel, redHalv, total };
  }, [iStartDate, iStartTime, iEndDate, iEndTime, meals]);

  const utrikesResult = useMemo(() => {
    if (!uStartDate || !uEndDate || country === 0) return null;
    const r = classifyDays(uStartDate, uStartTime, uEndDate, uEndTime);
    const halvNb = Math.round(country / 2);
    let redPctHel = 0;
    if (uMeals.frukost && uMeals.lunch && uMeals.middag) redPctHel = 0.85;
    else if (uMeals.lunch && uMeals.middag) redPctHel = 0.7;
    else {
      if (uMeals.frukost) redPctHel += 0.15;
      if (uMeals.lunch) redPctHel += 0.35;
      if (uMeals.middag) redPctHel += 0.35;
    }
    let redPctHalv = redPctHel;
    const redHel = Math.round(country * redPctHel);
    const redHalv = Math.round(halvNb * redPctHalv);
    const helPer = Math.max(0, country - redHel);
    const halvPer = Math.max(0, halvNb - redHalv);
    const total = helPer * r.hel + halvPer * r.halv;
    return { ...r, redHel, redHalv, total, nb: country, halvNb };
  }, [uStartDate, uStartTime, uEndDate, uEndTime, uMeals, country]);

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
        <button
          className={`tab ${tab === "inrikes" ? "active" : ""}`}
          onClick={() => setTab("inrikes")}
        >
          Inrikes
        </button>
        <button
          className={`tab ${tab === "utrikes" ? "active" : ""}`}
          onClick={() => setTab("utrikes")}
        >
          Utrikes
        </button>
      </div>

      {tab === "inrikes" && (
        <div className="panel">
          <div className="field-group">
            <div className="field-row">
              <label>
                <span className="label">Avresedatum</span>
                <input
                  type="date"
                  value={iStartDate}
                  onChange={(e) => setIStartDate(e.target.value)}
                />
              </label>
              <label>
                <span className="label">Avresetid</span>
                <input
                  type="time"
                  value={iStartTime}
                  onChange={(e) => setIStartTime(e.target.value)}
                />
              </label>
            </div>
            <div className="field-row">
              <label>
                <span className="label">Hemkomstdatum</span>
                <input
                  type="date"
                  value={iEndDate}
                  onChange={(e) => setIEndDate(e.target.value)}
                />
              </label>
              <label>
                <span className="label">Hemkomsttid</span>
                <input
                  type="time"
                  value={iEndTime}
                  onChange={(e) => setIEndTime(e.target.value)}
                />
              </label>
            </div>
          </div>

          {inrikesResult && inrikesResult.days.length > 0 && (
            <div className="breakdown">
              {inrikesResult.days.map((d, i) => (
                <div className="day-row" key={i}>
                  <span>{fmtDate(d.date)}</span>
                  <span className={`tag tag-${d.type}`}>
                    {d.type === "hel" ? "heldag" : "halvdag"}
                  </span>
                </div>
              ))}
              <div className="day-summary">
                {inrikesResult.hel} heldag{inrikesResult.hel !== 1 && "ar"},{" "}
                {inrikesResult.halv} halvdag{inrikesResult.halv !== 1 && "ar"}
              </div>
            </div>
          )}

          <div className="field-group">
            <span className="label">Fria måltider per dag</span>
            <div className="checks">
              {(["frukost", "lunch", "middag"] as const).map((m) => (
                <label className="check" key={m}>
                  <input
                    type="checkbox"
                    checked={meals[m]}
                    onChange={() => toggleMeal(m, false)}
                  />
                  <span>{m.charAt(0).toUpperCase() + m.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          {inrikesResult && inrikesResult.days.length > 0 && (
            <div className="result-card">
              {inrikesResult.hel > 0 && (
                <>
                  <div className="result-row">
                    <span>
                      {inrikesResult.hel} heldag{inrikesResult.hel > 1 && "ar"}{" "}
                      × {fmt(INRIKES_HEL)}
                    </span>
                    <span>{fmt(INRIKES_HEL * inrikesResult.hel)}</span>
                  </div>
                  {inrikesResult.redHel > 0 && (
                    <div className="result-row sub">
                      <span>Måltidsavdrag × {inrikesResult.hel}</span>
                      <span className="neg">
                        −{fmt(inrikesResult.redHel * inrikesResult.hel)}
                      </span>
                    </div>
                  )}
                </>
              )}
              {inrikesResult.halv > 0 && (
                <>
                  <div className="result-row">
                    <span>
                      {inrikesResult.halv} halvdag{inrikesResult.halv > 1 && "ar"}{" "}
                      × {fmt(INRIKES_HALV)}
                    </span>
                    <span>{fmt(INRIKES_HALV * inrikesResult.halv)}</span>
                  </div>
                  {inrikesResult.redHalv > 0 && (
                    <div className="result-row sub">
                      <span>Måltidsavdrag × {inrikesResult.halv}</span>
                      <span className="neg">
                        −{fmt(inrikesResult.redHalv * inrikesResult.halv)}
                      </span>
                    </div>
                  )}
                </>
              )}
              <div className="result-row total">
                <span>Skattefritt traktamente</span>
                <span className="pos">{fmt(inrikesResult.total)}</span>
              </div>

              {inrikesResult.days.length === 1 && (
                <p className="info-note">
                  Skattefritt traktamente kräver övernattning (00–06) och minst
                  50 km från bostad/tjänsteställe.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "utrikes" && (
        <div className="panel">
          <div className="field-group">
            <label>
              <span className="label">Land</span>
              <select
                value={country}
                onChange={(e) => setCountry(Number(e.target.value))}
              >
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
                <input
                  type="date"
                  value={uStartDate}
                  onChange={(e) => setUStartDate(e.target.value)}
                />
              </label>
              <label>
                <span className="label">Avresetid</span>
                <input
                  type="time"
                  value={uStartTime}
                  onChange={(e) => setUStartTime(e.target.value)}
                />
              </label>
            </div>
            <div className="field-row">
              <label>
                <span className="label">Hemkomstdatum</span>
                <input
                  type="date"
                  value={uEndDate}
                  onChange={(e) => setUEndDate(e.target.value)}
                />
              </label>
              <label>
                <span className="label">Hemkomsttid</span>
                <input
                  type="time"
                  value={uEndTime}
                  onChange={(e) => setUEndTime(e.target.value)}
                />
              </label>
            </div>
          </div>

          {utrikesResult && utrikesResult.days.length > 0 && (
            <div className="breakdown">
              {utrikesResult.days.map((d, i) => (
                <div className="day-row" key={i}>
                  <span>{fmtDate(d.date)}</span>
                  <span className={`tag tag-${d.type}`}>
                    {d.type === "hel" ? "heldag" : "halvdag"}
                  </span>
                </div>
              ))}
              <div className="day-summary">
                {utrikesResult.hel} heldag{utrikesResult.hel !== 1 && "ar"},{" "}
                {utrikesResult.halv} halvdag{utrikesResult.halv !== 1 && "ar"}
              </div>
            </div>
          )}

          <div className="field-group">
            <span className="label">Fria måltider per dag</span>
            <div className="checks">
              {(["frukost", "lunch", "middag"] as const).map((m) => (
                <label className="check" key={m}>
                  <input
                    type="checkbox"
                    checked={uMeals[m]}
                    onChange={() => toggleMeal(m, true)}
                  />
                  <span>{m.charAt(0).toUpperCase() + m.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          {country === 0 && (
            <p className="info-note" style={{ marginTop: "1rem" }}>
              Välj ett land för att beräkna traktamente.
            </p>
          )}

          {utrikesResult && utrikesResult.days.length > 0 && (
            <div className="result-card">
              {utrikesResult.hel > 0 && (
                <>
                  <div className="result-row">
                    <span>
                      {utrikesResult.hel} heldag{utrikesResult.hel > 1 && "ar"}{" "}
                      × {fmt(utrikesResult.nb)}
                    </span>
                    <span>{fmt(utrikesResult.nb * utrikesResult.hel)}</span>
                  </div>
                  {utrikesResult.redHel > 0 && (
                    <div className="result-row sub">
                      <span>Måltidsavdrag × {utrikesResult.hel}</span>
                      <span className="neg">
                        −{fmt(utrikesResult.redHel * utrikesResult.hel)}
                      </span>
                    </div>
                  )}
                </>
              )}
              {utrikesResult.halv > 0 && (
                <>
                  <div className="result-row">
                    <span>
                      {utrikesResult.halv} halvdag
                      {utrikesResult.halv > 1 && "ar"} ×{" "}
                      {fmt(utrikesResult.halvNb)}
                    </span>
                    <span>{fmt(utrikesResult.halvNb * utrikesResult.halv)}</span>
                  </div>
                  {utrikesResult.redHalv > 0 && (
                    <div className="result-row sub">
                      <span>Måltidsavdrag × {utrikesResult.halv}</span>
                      <span className="neg">
                        −{fmt(utrikesResult.redHalv * utrikesResult.halv)}
                      </span>
                    </div>
                  )}
                </>
              )}
              <div className="result-row total">
                <span>Skattefritt traktamente</span>
                <span className="pos">{fmt(utrikesResult.total)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      <footer>
        <p>
          Baserat på Skatteverkets schablonbelopp för inkomståret 2026.
          Heldag = avresa före 12:00 / hemkomst efter 19:00. Halvdag = övriga fall.
          Mellandagar räknas alltid som heldagar.
        </p>
      </footer>
    </div>
  );
}
