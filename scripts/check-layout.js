// Evaluate this read-only expression in the example's browser context.
(async () => {
  await document.fonts.ready;
  const rows = [];
  for (const svg of document.querySelectorAll("svg")) {
    const edge = svg.getBoundingClientRect();
    for (const node of svg.querySelectorAll("text")) {
      if (!node.getClientRects().length) continue;
      const box = node.getBoundingClientRect();
      const css = getComputedStyle(node);
      const family = css.fontFamily.split(",")[0].replace(/["']/g,"").trim();
      const loaded = Array.from(document.fonts).some(face =>
        face.family.replace(/["']/g,"") === family &&
        face.status === "loaded" && face.weight === css.fontWeight);
      rows.push({text:node.textContent, family, loaded,
        outside:box.left < edge.left-1 || box.right > edge.right+1 ||
          box.top < edge.top-1 || box.bottom > edge.bottom+1});
    }
  }
  return {checked:rows.length, review:rows.filter(row=>row.outside || !row.loaded)};
})()
