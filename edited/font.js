function buildFont(GL, O, name) {
  const U = 700, k = U / 64;
  const r = O.thick * k / 2, wd = U * O.width, sp = U * O.space, adv = wd + sp;
  const toPath = strokes => {
    const p = new opentype.Path(), X = x => r + x * wd, Y = y => (1 - y) * U, c = r * .5523;
    const dot = (cx, cy) => {
      p.moveTo(cx, cy + r); p.curveTo(cx + c, cy + r, cx + r, cy + c, cx + r, cy);
      p.curveTo(cx + r, cy - c, cx + c, cy - r, cx, cy - r); p.curveTo(cx - c, cy - r, cx - r, cy - c, cx - r, cy);
      p.curveTo(cx - r, cy + c, cx - c, cy + r, cx, cy + r); p.close();
    };
    strokes.forEach(s => {
      const q = s.map(([x, y]) => [X(x), Y(y)]);
      q.forEach(([x, y], i) => {
        dot(x, y);
        if (!i) return;
        const [ax, ay] = q[i - 1], dx = x - ax, dy = y - ay, L = Math.hypot(dx, dy);
        if (L < 1e-6) return;
        const nx = -dy / L * r, ny = dx / L * r;
        p.moveTo(ax + nx, ay + ny); p.lineTo(x + nx, y + ny); p.lineTo(x - nx, y - ny); p.lineTo(ax - nx, ay - ny); p.close();
      });
    });
    return p;
  };
  const glyphs = [
    new opentype.Glyph({ name: '.notdef', advanceWidth: 600, path: new opentype.Path() }),
    new opentype.Glyph({ name: 'space', unicode: 32, advanceWidth: Math.round(adv * .7), path: new opentype.Path() }),
  ];
  Object.keys(GL).forEach(ch => {
    const add = (n, u) => glyphs.push(new opentype.Glyph({ name: n, unicode: u, advanceWidth: Math.round(adv), path: toPath(GL[ch]) }));
    if (/[A-Z]/.test(ch)) { add(ch, ch.charCodeAt(0)); add(ch.toLowerCase(), ch.toLowerCase().charCodeAt(0)); }
    else add('uni' + ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0'), ch.charCodeAt(0));
  });
  return new opentype.Font({ familyName: name, styleName: 'Regular', unitsPerEm: 1000, ascender: 800, descender: -200, glyphs });
}