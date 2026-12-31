// Read-only check for 1080x1350 card news. Evaluate this expression in the page's browser context.
// It measures what references/card-news.md asks for. It cannot judge facts, sources or taste.
(async () => {
  await document.fonts.ready;
  const issues = [];
  const luminance = color => {
    const [r, g, b] = color.match(/[\d.]+/g).slice(0, 3).map(v => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const cards = [...document.querySelectorAll('svg[viewBox="0 0 1080 1350"]')];
  let page;
  cards.forEach((card, index) => {
    const add = (rule, text) => issues.push({ card: index + 1, rule, text });
    const paper = luminance(getComputedStyle(card.querySelector("rect")).fill);
    const titles = [];
    for (const node of card.querySelectorAll("text")) {
      const size = parseFloat(getComputedStyle(node).fontSize);
      const text = node.textContent.trim();
      const box = node.getBBox();
      const role = node.dataset.role;
      if (role === "title") titles.push(text);
      if (size < 26) add("글자 26px 이상", text);
      // Type carries a little side bearing, so allow 12px on the 80px margin.
      if (box.x < 68 || box.x + box.width > 1012 || box.y + box.height > 1302) add("여백 80px", text);
      if (!role && [...text].length > 24) add("본문 한 줄 24자 이내", text);
      const ink = luminance(getComputedStyle(node).fill);
      const ratio = (Math.max(ink, paper) + 0.05) / (Math.min(ink, paper) + 0.05);
      if (ratio < (role === "title" ? 3 : 4.5)) add("명도 대비", text + " " + ratio.toFixed(1) + ":1");
      if (role === "page") {
        const at = node.getAttribute("x") + "," + node.getAttribute("y");
        page ??= at;
        if (at !== page) add("쪽 번호 같은 위치", at);
      }
    }
    if (!titles.length) add("장마다 제목", "없음");
    if (index === 0 && titles.join("").replace(/\s/g, "").length > 12) add("표지 제목 12자 이내", titles.join(" "));
    if (cards.length > 1 && !card.querySelector('[data-role="page"]')) add("쪽 번호", "없음");
  });
  return { cards: cards.length, passed: cards.length > 0 && !issues.length, issues };
})()
