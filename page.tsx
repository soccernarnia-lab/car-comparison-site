"use client";

import { useMemo, useState } from "react";

type Car = {
  name: string;
  horsepower: number;
  curbWeight: number;
  year: number;
  msrp: number;
  usedPrice: number | null;
  weightHpRatio: number;
  zeroToSixty: number;
  zeroToOneHundred: number;
  topSpeed: number;
  handlingScore: number;
  unitsProduced: number | null;
};

const initialCars: Car[] = [
  {
    name: "2012 Porsche 911 GT2 RS",
    horsepower: 611,
    curbWeight: 3020,
    year: 2012,
    msrp: 245000,
    usedPrice: 527044,
    weightHpRatio: 4.943,
    zeroToSixty: 3.5,
    zeroToOneHundred: 6.682,
    topSpeed: 213.2,
    handlingScore: 6.7,
    unitsProduced: 500,
  },
  {
    name: "2014 Porsche 911 Turbo S",
    horsepower: 560,
    curbWeight: 3607,
    year: 2014,
    msrp: 182095,
    usedPrice: 98000,
    weightHpRatio: 6.441,
    zeroToSixty: 2.6,
    zeroToOneHundred: 6.8,
    topSpeed: 215.6,
    handlingScore: 5.9,
    unitsProduced: 10000,
  },
  {
    name: "2015 Porsche Cayman GTS",
    horsepower: 340,
    curbWeight: 2965,
    year: 2015,
    msrp: 75200,
    usedPrice: null,
    weightHpRatio: 8.72,
    zeroToSixty: 4.1,
    zeroToOneHundred: 9.8,
    topSpeed: 177,
    handlingScore: 5.7,
    unitsProduced: null,
  },
  {
    name: "2016 Porsche Cayman GT4",
    horsepower: 385,
    curbWeight: 2955,
    year: 2016,
    msrp: 85000,
    usedPrice: 98895,
    weightHpRatio: 7.675,
    zeroToSixty: 4.082,
    zeroToOneHundred: 8.981,
    topSpeed: 193.6,
    handlingScore: 7.3,
    unitsProduced: 2500,
  },
  {
    name: "2016 Porsche 911 GT3 RS",
    horsepower: 500,
    curbWeight: 3131,
    year: 2016,
    msrp: 175900,
    usedPrice: 200000,
    weightHpRatio: 6.262,
    zeroToSixty: 3.0,
    zeroToOneHundred: 6.9,
    topSpeed: 193,
    handlingScore: 7.5,
    unitsProduced: 4500,
  },
  {
    name: "2019 Porsche 911 GT3 RS",
    horsepower: 520,
    curbWeight: 3150,
    year: 2019,
    msrp: 188550,
    usedPrice: 260000,
    weightHpRatio: 6.058,
    zeroToSixty: 3.0,
    zeroToOneHundred: 6.7,
    topSpeed: 193,
    handlingScore: 7.6,
    unitsProduced: 4500,
  },
  {
    name: "2021 Porsche 911 GT3",
    horsepower: 502,
    curbWeight: 3126,
    year: 2021,
    msrp: 161100,
    usedPrice: 280000,
    weightHpRatio: 6.227,
    zeroToSixty: 3.2,
    zeroToOneHundred: 6.8,
    topSpeed: 197,
    handlingScore: 7.7,
    unitsProduced: null,
  },
  {
    name: "2023 Porsche 911 GT3 RS",
    horsepower: 518,
    curbWeight: 3268,
    year: 2023,
    msrp: 225250,
    usedPrice: 350000,
    weightHpRatio: 6.309,
    zeroToSixty: 2.8,
    zeroToOneHundred: 6.6,
    topSpeed: 184,
    handlingScore: 8.0,
    unitsProduced: null,
  },
];

const columns = [
  { key: "name", label: "Car", type: "text" },
  { key: "horsepower", label: "Horsepower", type: "number" },
  { key: "hpPerTon", label: "HP / Ton", type: "decimal" },
  { key: "pricePerHp", label: "$ / HP", type: "currency" },
  { key: "curbWeight", label: "Curb Weight", type: "number" },
  { key: "year", label: "Year", type: "number" },
  { key: "msrp", label: "MSRP", type: "currency" },
  { key: "usedPrice", label: "Current Used Value", type: "currency" },
  { key: "weightHpRatio", label: "Weight / HP", type: "decimal" },
  { key: "zeroToSixty", label: "0–60 mph (s)", type: "decimal" },
  { key: "zeroToOneHundred", label: "0–100 mph (s)", type: "decimal" },
  { key: "topSpeed", label: "Top Speed (mph)", type: "decimal" },
  { key: "handlingScore", label: "Handling", type: "decimal" },
  { key: "unitsProduced", label: "Units Produced", type: "number" },
] as const;

type SortKey = typeof columns[number]["key"];

function formatValue(value: number | string | null | undefined, type: string) {
  if (value === null || value === undefined || value === "") return "—";
  if (type === "currency") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(value));
  }
  if (type === "number") return new Intl.NumberFormat("en-US").format(Number(value));
  if (type === "decimal") return Number(value).toFixed(2);
  return String(value);
}

export default function Page() {
  const [cars] = useState<Car[]>(initialCars);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [direction, setDirection] = useState<"asc" | "desc">("asc");

  const sortedCars = useMemo(() => {
    const filtered = cars.filter((car) => car.name.toLowerCase().includes(search.toLowerCase()));
    return [...filtered].sort((a, b) => {
      const getValue = (car: Car, key: SortKey) => {
        if (key === "hpPerTon") return car.horsepower / (car.curbWeight / 2000);
        if (key === "pricePerHp") return car.msrp / car.horsepower;
        return car[key as keyof Car] ?? -Infinity;
      };
      const av = getValue(a, sortKey);
      const bv = getValue(b, sortKey);
      const result = typeof av === "string" || typeof bv === "string"
        ? String(av).localeCompare(String(bv))
        : Number(av) - Number(bv);
      return direction === "asc" ? result : -result;
    });
  }, [cars, search, sortKey, direction]);

  const headerButton = (key: SortKey) => {
    if (sortKey === key) return direction === "asc" ? "▲" : "▼";
    return "↕";
  };

  return (
    <main style={{ padding: 24, maxWidth: 1400, margin: "0 auto" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 14, color: "#475569", marginBottom: 8 }}>Car comparison tool</div>
        <h1 style={{ fontSize: 36, margin: 0 }}>Compare cars side by side</h1>
        <p style={{ color: "#475569" }}>Sort by any metric and search by model name.</p>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search cars..."
        style={{
          width: "100%",
          maxWidth: 320,
          padding: "12px 14px",
          borderRadius: 12,
          border: "1px solid #cbd5e1",
          marginBottom: 20,
          background: "white"
        }}
      />

      <div style={{ overflowX: "auto", background: "white", borderRadius: 18, border: "1px solid #e2e8f0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 1300 }}>
          <thead style={{ background: "#f1f5f9" }}>
            <tr>
              {columns.map((column) => (
                <th key={column.key} style={{ textAlign: "left", padding: 14, borderBottom: "1px solid #e2e8f0" }}>
                  <button
                    onClick={() => {
                      if (sortKey === column.key) setDirection(direction === "asc" ? "desc" : "asc");
                      else {
                        setSortKey(column.key);
                        setDirection("asc");
                      }
                    }}
                    style={{ background: "none", border: 0, padding: 0, cursor: "pointer", fontWeight: 700 }}
                  >
                    {column.label} {headerButton(column.key)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedCars.map((car, i) => (
              <tr key={car.name} style={{ background: i % 2 ? "#f8fafc" : "white" }}>
                {columns.map((column) => {
                  let value: number | string | null | undefined = car[column.key as keyof Car];
                  if (column.key === "hpPerTon") value = car.horsepower / (car.curbWeight / 2000);
                  if (column.key === "pricePerHp") value = car.msrp / car.horsepower;
                  return (
                    <td key={column.key} style={{ padding: 14, borderBottom: "1px solid #e2e8f0" }}>
                      {formatValue(value, column.type)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
