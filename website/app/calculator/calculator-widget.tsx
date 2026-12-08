"use client";

import { useId, useState } from "react";

export interface RateItem {
  metal: "GOLD" | "SILVER" | "PLATINUM" | "PALLADIUM";
  pricePerOzt: number;
}

type CurrencyCode = "USD" | "INR" | "GBP" | "EUR" | "CAD" | "AUD" | "AED";

const CURRENCIES: ReadonlyArray<{
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  defaultFxFromUsd: number;
}> = [
  { code: "USD", symbol: "$", label: "USD ($)", locale: "en-US", defaultFxFromUsd: 1 },
  { code: "INR", symbol: "₹", label: "INR (₹)", locale: "en-IN", defaultFxFromUsd: 84.5 },
  { code: "GBP", symbol: "£", label: "GBP (£)", locale: "en-GB", defaultFxFromUsd: 0.79 },
  { code: "EUR", symbol: "€", label: "EUR (€)", locale: "en-IE", defaultFxFromUsd: 0.94 },
  { code: "CAD", symbol: "C$", label: "CAD (C$)", locale: "en-CA", defaultFxFromUsd: 1.4 },
  { code: "AUD", symbol: "A$", label: "AUD (A$)", locale: "en-AU", defaultFxFromUsd: 1.54 },
  { code: "AED", symbol: "AED ", label: "AED", locale: "en-AE", defaultFxFromUsd: 3.6725 },
];

const PURITY_PRESETS = [
  { label: "Bullion Gold (.9999)", factor: 1.0, metal: "GOLD" },
  { label: "24K Gold (Fine / 999)", factor: 0.999, metal: "GOLD" },
  { label: "22K Gold (916 BIS)", factor: 0.916, metal: "GOLD" },
  { label: "18K Gold (750)", factor: 0.75, metal: "GOLD" },
  { label: "14K Gold (585)", factor: 0.585, metal: "GOLD" },
  { label: "10K Gold (417)", factor: 0.417, metal: "GOLD" },
  { label: "Fine Silver (999)", factor: 0.999, metal: "SILVER" },
  { label: "Sterling Silver (925)", factor: 0.925, metal: "SILVER" },
  { label: "Platinum 950 (Pt950)", factor: 0.95, metal: "PLATINUM" },
  { label: "Palladium 950 (Pd950)", factor: 0.95, metal: "PALLADIUM" },
] as const;

const WEIGHT_UNITS = [
  { label: "Grams (g)", toGrams: 1.0 },
  { label: "Troy Ounces (oz t)", toGrams: 31.1034768 },
  { label: "Tola (11.66g)", toGrams: 11.6638038 },
  { label: "Vori (11.66g)", toGrams: 11.6638038 },
  { label: "Pennyweight (dwt)", toGrams: 1.55517384 },
] as const;

const GRAMS_PER_TROY_OUNCE = 31.1034768;

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.84rem",
  fontWeight: 600,
  color: "var(--silver, #c9cdd3)",
  marginBottom: "7px",
  letterSpacing: "0.02em",
};

const fieldStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 11px",
  borderRadius: "8px",
  border: "1px solid var(--line, rgba(255, 255, 255, 0.14))",
  background: "var(--coal-2, #1a1a1a)",
  color: "var(--text, #ede9df)",
  fontSize: "0.93rem",
  outline: "none",
};

function formatMoney(
  value: number,
  currency: (typeof CURRENCIES)[number],
): string {
  return `${currency.symbol}${value.toLocaleString(currency.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function CalculatorWidget({ initialRates }: { initialRates: RateItem[] }) {
  const uid = useId();
  const [selectedMetal, setSelectedMetal] = useState<RateItem["metal"]>("GOLD");
  const [selectedPurityIdx, setSelectedPurityIdx] = useState<number>(3); // Default 18K Gold
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>("USD");
  const [fxMultiplier, setFxMultiplier] = useState<number>(1);
  const [customRatePerGram, setCustomRatePerGram] = useState<string>("");
  const [weightValue, setWeightValue] = useState<number>(10.0);
  const [unitIdx, setUnitIdx] = useState<number>(0); // Grams
  const [makingChargeType, setMakingChargeType] = useState<
    "percent" | "per_gram" | "flat"
  >("percent");
  const [makingChargeValue, setMakingChargeValue] = useState<number>(12.0);
  const [wastagePercent, setWastagePercent] = useState<number>(3.0);
  const [markupPercent, setMarkupPercent] = useState<number>(20.0);
  const [taxPercent, setTaxPercent] = useState<number>(0.0);

  const currency =
    CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];

  const handleCurrencyChange = (nextCode: CurrencyCode) => {
    const nextCurrency = CURRENCIES.find((c) => c.code === nextCode);
    setCurrencyCode(nextCode);
    if (nextCurrency) {
      setFxMultiplier(nextCurrency.defaultFxFromUsd);
    }
    setCustomRatePerGram("");
  };

  const currentRateObj =
    initialRates.find((r) => r.metal === selectedMetal) || initialRates[0];
  const baseUsdPerOzt = currentRateObj?.pricePerOzt || 4017.99;

  const parsedCustomGram = parseFloat(customRatePerGram);
  const usingCustomGramRate =
    Number.isFinite(parsedCustomGram) && parsedCustomGram > 0;

  const spotPerGram = usingCustomGramRate
    ? parsedCustomGram
    : (baseUsdPerOzt * Math.max(0.0001, fxMultiplier)) / GRAMS_PER_TROY_OUNCE;
  const spotPerOzt = spotPerGram * GRAMS_PER_TROY_OUNCE;
  const spotPer10Grams = spotPerGram * 10;

  const purityFactor = PURITY_PRESETS[selectedPurityIdx]?.factor ?? 0.75;
  const unitGramsFactor = WEIGHT_UNITS[unitIdx]?.toGrams ?? 1.0;
  const totalWeightInGrams = Math.max(0, weightValue) * unitGramsFactor;

  // Order of operations matches metalrate-sync/app/services/pricing.server.ts
  const fineWeightGrams = totalWeightInGrams * purityFactor;
  const rawMetalCost = fineWeightGrams * spotPerGram;
  const wastageCost = rawMetalCost * (Math.max(0, wastagePercent) / 100);

  let makingCost = 0;
  if (makingChargeType === "percent") {
    makingCost = rawMetalCost * (Math.max(0, makingChargeValue) / 100);
  } else if (makingChargeType === "per_gram") {
    makingCost = totalWeightInGrams * Math.max(0, makingChargeValue);
  } else {
    makingCost = Math.max(0, makingChargeValue);
  }

  const baseProductionCost = rawMetalCost + wastageCost + makingCost;
  const markupAmount = baseProductionCost * (Math.max(0, markupPercent) / 100);
  const preTaxPrice = baseProductionCost + markupAmount;
  const taxAmount = preTaxPrice * (Math.max(0, taxPercent) / 100);
  const finalPrice = preTaxPrice + taxAmount;

  return (
    <div
      style={{
        background: "var(--coal, #121212)",
        border: "1px solid var(--line, rgba(255, 255, 255, 0.12))",
        borderRadius: "var(--radius, 14px)",
        padding: "28px",
        margin: "28px 0 36px",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
        color: "var(--text, #ede9df)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "28px",
        }}
      >
        {/* Controls Column */}
        <div>
          <div
            style={{
              marginTop: 0,
              marginBottom: "16px",
              fontSize: "1.15rem",
              fontWeight: 600,
              color: "var(--text, #ede9df)",
            }}
          >
            1. Metal, Currency &amp; Weight
          </div>

          <div style={{ marginBottom: "15px" }}>
            <span style={labelStyle}>Precious Metal:</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {(["GOLD", "SILVER", "PLATINUM", "PALLADIUM"] as const).map(
                (m) => {
                  const isSelected = selectedMetal === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setSelectedMetal(m);
                        const matchingIdx = PURITY_PRESETS.findIndex(
                          (p) => p.metal === m && p.factor < 1,
                        );
                        if (matchingIdx !== -1) {
                          setSelectedPurityIdx(matchingIdx);
                        }
                      }}
                      style={{
                        padding: "7px 13px",
                        borderRadius: "8px",
                        fontSize: "0.84rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        border: isSelected
                          ? "1px solid var(--gold, #e8b54a)"
                          : "1px solid var(--line, rgba(255, 255, 255, 0.14))",
                        background: isSelected
                          ? "var(--gold, #e8b54a)"
                          : "var(--coal-2, #1a1a1a)",
                        color: isSelected
                          ? "var(--ink, #0a0a0a)"
                          : "var(--silver, #c9cdd3)",
                        boxShadow: isSelected
                          ? "0 2px 8px rgba(232, 181, 74, 0.25)"
                          : "none",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {m}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: currencyCode === "USD" ? "1fr" : "1fr 1fr",
              gap: "12px",
              marginBottom: "15px",
            }}
          >
            <div>
              <label htmlFor={`${uid}-currency`} style={labelStyle}>
                Store Currency:
              </label>
              <select
                id={`${uid}-currency`}
                value={currencyCode}
                onChange={(e) =>
                  handleCurrencyChange(e.target.value as CurrencyCode)
                }
                style={fieldStyle}
              >
                {CURRENCIES.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    style={{ background: "#1a1a1a", color: "#ede9df" }}
                  >
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            {currencyCode !== "USD" && (
              <div>
                <label htmlFor={`${uid}-fx`} style={labelStyle}>
                  USD &rarr; {currencyCode} FX Rate:
                </label>
                <input
                  id={`${uid}-fx`}
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={fxMultiplier}
                  onChange={(e) =>
                    setFxMultiplier(parseFloat(e.target.value) || 0)
                  }
                  style={{
                    ...fieldStyle,
                    fontFamily: "var(--font-mono-stack)",
                  }}
                />
              </div>
            )}
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label htmlFor={`${uid}-custom-rate`} style={labelStyle}>
              Custom 24K Rate / Gram ({currency.code}, optional IBJA / MCX override):
            </label>
            <input
              id={`${uid}-custom-rate`}
              type="number"
              min="0"
              step="0.01"
              placeholder={`Auto from spot (${formatMoney((baseUsdPerOzt * fxMultiplier) / GRAMS_PER_TROY_OUNCE, currency)}/g)`}
              value={customRatePerGram}
              onChange={(e) => setCustomRatePerGram(e.target.value)}
              style={{
                ...fieldStyle,
                fontFamily: "var(--font-mono-stack)",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label htmlFor={`${uid}-purity`} style={labelStyle}>
              Alloy &amp; Purity:
            </label>
            <select
              id={`${uid}-purity`}
              value={selectedPurityIdx}
              onChange={(e) => setSelectedPurityIdx(Number(e.target.value))}
              style={fieldStyle}
            >
              {PURITY_PRESETS.map((p, idx) => (
                <option
                  key={p.label}
                  value={idx}
                  style={{ background: "#1a1a1a", color: "#ede9df" }}
                >
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "16px",
            }}
          >
            <div>
              <label htmlFor={`${uid}-weight`} style={labelStyle}>
                Weight:
              </label>
              <input
                id={`${uid}-weight`}
                type="number"
                min="0.01"
                step="0.01"
                value={weightValue}
                onChange={(e) => setWeightValue(parseFloat(e.target.value) || 0)}
                style={{
                  ...fieldStyle,
                  fontFamily: "var(--font-mono-stack)",
                }}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-unit`} style={labelStyle}>
                Unit:
              </label>
              <select
                id={`${uid}-unit`}
                value={unitIdx}
                onChange={(e) => setUnitIdx(Number(e.target.value))}
                style={fieldStyle}
              >
                {WEIGHT_UNITS.map((u, idx) => (
                  <option
                    key={u.label}
                    value={idx}
                    style={{ background: "#1a1a1a", color: "#ede9df" }}
                  >
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            style={{
              marginTop: "22px",
              marginBottom: "14px",
              fontSize: "1.15rem",
              fontWeight: 600,
              color: "var(--text, #ede9df)",
            }}
          >
            2. Making Charges, Wastage &amp; Tax / GST
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label htmlFor={`${uid}-making-type`} style={labelStyle}>
              Making Charges:
            </label>
            <div style={{ display: "flex", gap: "8px" }}>
              <select
                id={`${uid}-making-type`}
                value={makingChargeType}
                onChange={(e) =>
                  setMakingChargeType(
                    e.target.value as "percent" | "per_gram" | "flat",
                  )
                }
                style={{
                  ...fieldStyle,
                  width: "48%",
                  fontSize: "0.88rem",
                }}
              >
                <option
                  value="percent"
                  style={{ background: "#1a1a1a", color: "#ede9df" }}
                >
                  % of Metal
                </option>
                <option
                  value="per_gram"
                  style={{ background: "#1a1a1a", color: "#ede9df" }}
                >
                  {currency.symbol.trim()} per Gram
                </option>
                <option
                  value="flat"
                  style={{ background: "#1a1a1a", color: "#ede9df" }}
                >
                  Flat Fee ({currency.symbol.trim()})
                </option>
              </select>
              <input
                aria-label="Making charge amount"
                type="number"
                min="0"
                step="0.1"
                value={makingChargeValue}
                onChange={(e) =>
                  setMakingChargeValue(parseFloat(e.target.value) || 0)
                }
                style={{
                  ...fieldStyle,
                  width: "52%",
                  fontFamily: "var(--font-mono-stack)",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <div>
              <label htmlFor={`${uid}-wastage`} style={labelStyle}>
                Wastage (%):
              </label>
              <input
                id={`${uid}-wastage`}
                type="number"
                min="0"
                step="0.5"
                value={wastagePercent}
                onChange={(e) =>
                  setWastagePercent(parseFloat(e.target.value) || 0)
                }
                style={{
                  ...fieldStyle,
                  fontFamily: "var(--font-mono-stack)",
                }}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-markup`} style={labelStyle}>
                Markup (%):
              </label>
              <input
                id={`${uid}-markup`}
                type="number"
                min="0"
                step="1"
                value={markupPercent}
                onChange={(e) =>
                  setMarkupPercent(parseFloat(e.target.value) || 0)
                }
                style={{
                  ...fieldStyle,
                  fontFamily: "var(--font-mono-stack)",
                }}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-tax`} style={labelStyle}>
                Tax / GST (%):
              </label>
              <input
                id={`${uid}-tax`}
                type="number"
                min="0"
                step="0.5"
                value={taxPercent}
                onChange={(e) => setTaxPercent(parseFloat(e.target.value) || 0)}
                style={{
                  ...fieldStyle,
                  fontFamily: "var(--font-mono-stack)",
                }}
              />
            </div>
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--muted, #999999)" }}>
            Tip: Use Tax / GST = <code>3</code> for Indian gold &amp; silver
            jewellery, or switch currency to INR / GBP / EUR / AED above.
          </div>
        </div>

        {/* Real-time Calculation Breakdown Column */}
        <div
          style={{
            background: "var(--coal-2, #1a1a1a)",
            border: "1px solid var(--line, rgba(255, 255, 255, 0.12))",
            borderRadius: "12px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                borderBottom: "1px solid var(--line, rgba(255, 255, 255, 0.12))",
                paddingBottom: "12px",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted, #999999)",
                    fontWeight: 500,
                  }}
                >
                  {usingCustomGramRate
                    ? `Custom ${selectedMetal} Rate:`
                    : `Live ${selectedMetal} Rate:`}
                </span>
                <strong
                  style={{
                    fontSize: "1.05rem",
                    color: "var(--gold, #e8b54a)",
                    fontFamily: "var(--font-mono-stack)",
                  }}
                >
                  {formatMoney(spotPerOzt, currency)}/ozt
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.78rem",
                  color: "var(--silver, #c9cdd3)",
                  fontFamily: "var(--font-mono-stack)",
                }}
              >
                <span>Fine 24K / gram: {formatMoney(spotPerGram, currency)}</span>
                <span>Per 10g: {formatMoney(spotPer10Grams, currency)}</span>
              </div>
            </div>

            <div style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Total Weight (Grams):
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  {totalWeightInGrams.toFixed(2)} g
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Fine Metal Content:
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  {fineWeightGrams.toFixed(2)} g ({(purityFactor * 100).toFixed(1)}%)
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Raw Metal Value:
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  {formatMoney(rawMetalCost, currency)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Wastage ({wastagePercent}%):
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  {formatMoney(wastageCost, currency)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Making Charges:
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  {formatMoney(makingCost, currency)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                  paddingTop: "8px",
                  borderTop: "1px dashed var(--line, rgba(255, 255, 255, 0.16))",
                  fontWeight: 600,
                }}
              >
                <span style={{ color: "var(--text, #ede9df)" }}>
                  Production Subtotal:
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  {formatMoney(baseProductionCost, currency)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Retail Markup ({markupPercent}%):
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--gold, #e8b54a)",
                  }}
                >
                  +{formatMoney(markupAmount, currency)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "4px",
                }}
              >
                <span style={{ color: "var(--muted, #999999)" }}>
                  Tax / GST ({taxPercent}%):
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono-stack)",
                    color: "var(--text, #ede9df)",
                  }}
                >
                  +{formatMoney(taxAmount, currency)}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: "20px",
              padding: "18px",
              background:
                "linear-gradient(135deg, rgba(232, 181, 74, 0.14) 0%, rgba(18, 18, 18, 0.95) 100%)",
              border: "1px solid rgba(232, 181, 74, 0.35)",
              color: "#fff",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
            }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--gold, #e8b54a)",
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              Calculated Retail Price ({currency.code})
            </div>
            <div
              style={{
                fontSize: "2.1rem",
                fontWeight: 700,
                color: "var(--gold, #e8b54a)",
                fontFamily: "var(--font-mono-stack)",
                margin: "4px 0",
              }}
            >
              {formatMoney(finalPrice, currency)}
            </div>
            <div
              style={{
                fontSize: "0.78rem",
                color: "var(--silver, #c9cdd3)",
                opacity: 0.85,
              }}
            >
              [(Metal + Wastage + Making) &times; (1 + Markup%)] &times; (1 + Tax%)
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "26px",
          padding: "18px 22px",
          background: "rgba(232, 181, 74, 0.06)",
          border: "1px solid rgba(232, 181, 74, 0.22)",
          borderRadius: "10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "14px",
        }}
      >
        <div style={{ flex: "1 1 320px" }}>
          <strong
            style={{
              display: "block",
              color: "var(--gold, #e8b54a)",
              fontSize: "0.95rem",
              marginBottom: "4px",
            }}
          >
            Automate this formula across your entire Shopify catalog
          </strong>
          <span
            style={{ fontSize: "0.85rem", color: "var(--silver, #c9cdd3)" }}
          >
            MetalRate Sync runs this exact formula across all tracked variants
            and shows every price delta in a dry-run preview before applying.
          </span>
        </div>
        <a
          href="https://apps.shopify.com/metalrate-sync"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "var(--gold, #e8b54a)",
            color: "var(--ink, #0a0a0a)",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "0.85rem",
            whiteSpace: "nowrap",
            boxShadow: "0 2px 10px rgba(232, 181, 74, 0.25)",
            transition: "all 0.15s ease",
          }}
        >
          Start 14-Day Free Trial &rarr;
        </a>
      </div>
    </div>
  );
}
