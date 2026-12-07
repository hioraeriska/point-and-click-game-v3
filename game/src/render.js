// Frame rendering. One job: draw one frame — scene, actors, hotspots, UI — in order.
function render(ctx) {
  ctx.clearRect(0, 0, W, H);
  if (game.scene === SCENES.INN) drawInn(ctx);
  else if (game.scene === SCENES.CELLAR) drawCellar(ctx);
  else drawLampRoom(ctx);
  // Actors in the inn: Moss on the rug, Bram behind the bar.
  if (game.scene === SCENES.INN) {
    drawMoss(ctx, 240, 590);
    drawBram(ctx, 425, 505);
    // Bar front over Bram's legs so he reads as standing behind it.
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(340, 500, 190, 40);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(340, 500, 190, 8);
  }
  // Wren, always on top of the scene.
  drawWren(ctx, game.wren.x, game.wren.y, game.wren.dir, game.wren.bob);
  // Hotspot outlines and labels: always visible, so a still screenshot shows them.
  const list = visibleHotspots();
  for (let i = 0; i < list.length; i++) {
    const h = list[i];
    const active = game.hover === h.id || (game.focusIndex >= 0 && list[game.focusIndex] === h);
    ctx.strokeStyle = active ? PALETTE.amberBright : 'rgba(232,193,90,0.55)';
    ctx.lineWidth = active ? 3 : 2;
    rr(ctx, h.x, h.y, h.w, h.h, 8);
    ctx.stroke();
    const label = hotspotLabel(h);
    ctx.font = 'bold 13px Georgia, serif';
    const tw = ctx.measureText(label).width;
    const lx = clamp(h.x + h.w / 2 - tw / 2 - 8, 8, W - tw - 16);
    let ly = h.y + h.h + 18;
    if (ly > 660) ly = h.y - 8;
    ctx.fillStyle = active ? 'rgba(20,18,28,0.95)' : 'rgba(20,18,28,0.75)';
    rr(ctx, lx, ly - 14, tw + 16, 19, 9);
    ctx.fill();
    ctx.fillStyle = active ? PALETTE.amberBright : PALETTE.cream;
    ctx.fillText(label, lx + 8, ly);
  }
  // Title, top left.
  textOutline(ctx, 'The Saltlight Inn — Third Bell', 16, 26, 'bold 15px Georgia, serif', PALETTE.amberBright, 'rgba(10,10,16,0.9)', 'left');
  text(ctx, SCENE_TITLES[game.scene], 16, 48, '13px Georgia, serif', 'rgba(245,230,200,0.75)', 'left');
  text(ctx, game.muted ? 'M: sound off' : 'M: sound on · H: help', W - 16, 26, '13px Georgia, serif', 'rgba(245,230,200,0.75)', 'right');
  // Dialogue box, top centre under the title row.
  ctx.fillStyle = 'rgba(16,14,24,0.88)';
  rr(ctx, 240, 60, 800, 64, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  rr(ctx, 240, 60, 800, 64, 10);
  ctx.stroke();
  text(ctx, game.dialogue.who + ':', 260, 84, 'bold 15px Georgia, serif', PALETTE.amberBright, 'left');
  text(ctx, game.dialogue.text, 260, 108, '19px Georgia, serif', PALETTE.cream, 'left');
  // Inventory strip, bottom.
  ctx.fillStyle = 'rgba(16,14,24,0.9)';
  ctx.fillRect(0, 664, W, 56);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(0, 664, W, 3);
  text(ctx, 'Pack:', 24, 700, 'bold 15px Georgia, serif', PALETTE.amberBright, 'left');
  for (let i = 0; i < game.inv.length; i++) {
    const id = game.inv[i];
    const sx = 90 + i * 120;
    const sel = game.selected === id;
    ctx.fillStyle = sel ? 'rgba(242,182,79,0.25)' : 'rgba(245,230,200,0.08)';
    rr(ctx, sx, 672, 108, 40, 8);
    ctx.fill();
    ctx.strokeStyle = sel ? PALETTE.amberBright : PALETTE.brassDark;
    ctx.lineWidth = sel ? 3 : 1;
    rr(ctx, sx, 672, 108, 40, 8);
    ctx.stroke();
    drawItemIcon(ctx, id, sx + 16, 692);
    text(ctx, ITEMS[id].name, sx + 40, 697, '13px Georgia, serif', PALETTE.cream, 'left');
  }
  if (game.selected) {
    text(ctx, 'Click a hotspot to use the ' + ITEMS[game.selected].name + ' — Esc to put it away.', 560, 700, '14px Georgia, serif', PALETTE.amberBright, 'left');
  }
  // Cursor label near the mouse.
  if (game.mouse && game.hover) {
    const h = HOTSPOTS.find(function (x) { return x.id === game.hover; });
    if (h) {
      const label = game.selected ? 'Use ' + ITEMS[game.selected].name + ' on ' + hotspotLabel(h) : hotspotLabel(h);
      ctx.font = 'bold 14px Georgia, serif';
      const tw = ctx.measureText(label).width;
      const lx = clamp(game.mouse.x + 16, 8, W - tw - 16);
      const ly = clamp(game.mouse.y - 12, 70, H - 10);
      ctx.fillStyle = 'rgba(16,14,24,0.95)';
      rr(ctx, lx - 6, ly - 15, tw + 12, 20, 8);
      ctx.fill();
      ctx.fillStyle = PALETTE.amberBright;
      ctx.fillText(label, lx, ly);
    }
  }
  // Win banner.
  if (game.flags.won) {
    ctx.fillStyle = 'rgba(10,10,16,0.55)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(16,14,24,0.95)';
    rr(ctx, 240, 280, 800, 150, 14);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    rr(ctx, 240, 280, 800, 150, 14);
    ctx.stroke();
    text(ctx, 'THE FERRY HAS THE SHORE', 640, 348, 'bold 44px Georgia, serif', PALETTE.amberBright, 'center');
    text(ctx, "Jory's bell answers across the water. The letter can wait for morning.", 640, 392, '19px Georgia, serif', PALETTE.cream, 'center');
  }
  // Help overlay.
  if (game.help) {
    ctx.fillStyle = 'rgba(10,10,16,0.7)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(16,14,24,0.97)';
    rr(ctx, 390, 200, 500, 300, 12);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    rr(ctx, 390, 200, 500, 300, 12);
    ctx.stroke();
    text(ctx, 'How to play', 640, 240, 'bold 24px Georgia, serif', PALETTE.amberBright, 'center');
    const lines = [
      'Click a hotspot to walk there and use it.',
      'Click an item in your pack, then a hotspot, to use it.',
      'Tab cycles the hotspots. Enter uses the focused one.',
      'Arrow keys walk. H shows this panel. M mutes sound.',
      'Esc puts an item away.',
      '',
      'Light the storm lamp, set the tideglass in the lens,',
      'turn the beam onto the ferry — then ring the bell.',
    ];
    for (let i = 0; i < lines.length; i++) {
      text(ctx, lines[i], 640, 272 + i * 24, '16px Georgia, serif', PALETTE.cream, 'center');
    }
  }
}
function drawItemIcon(ctx, id, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'letter') {
    ctx.fillStyle = ITEMS.letter.color;
    ctx.fillRect(-9, -11, 18, 22);
    ctx.fillStyle = ITEMS.letter.seal;
    circle(ctx, 0, 0, 5);
    ctx.fill();
  } else if (id === 'fish') {
    ctx.fillStyle = ITEMS.fish.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    poly(ctx, [[-9, 0], [-15, -6], [-15, 6]]);
    ctx.fill();
  } else if (id === 'key') {
    ctx.fillStyle = ITEMS.key.color;
    circle(ctx, -4, 0, 5);
    ctx.fill();
    ctx.fillRect(0, -2, 12, 4);
    ctx.fillRect(9, -2, 3, 8);
  } else if (id === 'striker') {
    ctx.fillStyle = ITEMS.striker.color;
    ctx.fillRect(-8, -2, 14, 4);
    ctx.fillRect(4, -2, 4, 12);
  } else if (id === 'oil') {
    ctx.fillStyle = ITEMS.oil.color;
    rr(ctx, -8, -9, 16, 18, 3);
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(-2, -13, 5, 5);
  } else if (id === 'tideglass') {
    ctx.fillStyle = ITEMS.tideglass.color;
    ctx.fillRect(-7, -11, 14, 3);
    ctx.fillRect(-7, 8, 14, 3);
    ctx.fillStyle = PALETTE.amberBright;
    poly(ctx, [[-6, -8], [6, -8], [0, 0]]);
    ctx.fill();
    poly(ctx, [[-6, 8], [6, 8], [0, 0]]);
    ctx.fill();
  }
  ctx.restore();
}
