function megwinBoostedOdds(row, factor) {
  const original = Number(row.oldOdds);
  const k = Number(factor);
  if (!Number.isFinite(original) || original <= 1 || !Number.isFinite(k) || k < 0) return null;
  const market = String(row.market || "").toLowerCase();
  const outcome = String(row.outcome || row.selection || "").trim();
  const draw = /(full time result|match result|1x2|赛果|比赛结果)/i.test(market)
    && /(^|[\s—-])(draw|tie|平局|平)(?=$|[\s—-])/i.test(outcome);
  const rate = draw ? 0.0067 : 0.016;
  const cap = draw ? 10 : 21;
  return original * (1 + k * rate * Math.min(original, cap));
}

function formatMegwinOdds(value) {
  return Number(value.toFixed(3)).toString();
}
