// Input. One job: mouse and keyboard, turning clicks into walk-then-act.
// A click on a hotspot makes Wren walk there first and act on arrival.
function canvasPos(e) {
  const r = e.target.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}
function walkThenAct(x, y, run) {
  game.pending = { x: x, y: y, run: run };
  game.wren.tx = x;
  game.wren.ty = y;
}
function handleClick(x, y) {
  game.clicked++;
  // Inventory slots first.
  for (let i = 0; i < game.inv.length; i++) {
    const sx = 90 + i * 120;
    if (x >= sx && x <= sx + 108 && y >= 672 && y <= 712) {
      const id = game.inv[i];
      game.selected = game.selected === id ? null : id;
      soundClick();
      return;
    }
  }
  const hs = hotspotAt(x, y);
  if (hs) {
    const item = game.selected;
    game.selected = null;
    walkThenAct(hs.walk[0], hs.walk[1], function () { doUse(hs, item); });
    return;
  }
  // Empty floor: just walk there.
  if (y > FLOOR_Y + 10 && y < 664) {
    walkThenAct(clamp(x, 40, W - 40), clamp(y, FLOOR_Y + 20, 660), null);
  }
}
function handleMove(x, y) {
  game.mouse = { x: x, y: y };
  const hs = hotspotAt(x, y);
  game.hover = hs ? hs.id : null;
}
function cycleFocus(dir) {
  const list = visibleHotspots();
  if (list.length === 0) return;
  game.focusIndex = (game.focusIndex + dir + list.length) % list.length;
  game.hover = list[game.focusIndex].id;
}
function bindInput(canvas) {
  canvas.addEventListener('mousemove', function (e) {
    const p = canvasPos(e);
    handleMove(p.x, p.y);
  });
  canvas.addEventListener('click', function (e) {
    const p = canvasPos(e);
    ensureAudio();
    handleClick(p.x, p.y);
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      cycleFocus(e.shiftKey ? -1 : 1);
    } else if (e.key === 'Enter') {
      const list = visibleHotspots();
      if (game.focusIndex >= 0 && list[game.focusIndex]) {
        const hs = list[game.focusIndex];
        const item = game.selected;
        game.selected = null;
        walkThenAct(hs.walk[0], hs.walk[1], function () { doUse(hs, item); });
      }
    } else if (e.key === 'h' || e.key === 'H') {
      game.help = !game.help;
    } else if (e.key === 'm' || e.key === 'M') {
      game.muted = !game.muted;
    } else if (e.key === 'Escape') {
      game.selected = null;
      game.help = false;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const step = 40;
      let nx = game.wren.tx;
      let ny = game.wren.ty;
      if (e.key === 'ArrowLeft') nx -= step;
      if (e.key === 'ArrowRight') nx += step;
      if (e.key === 'ArrowUp') ny -= step;
      if (e.key === 'ArrowDown') ny += step;
      game.pending = null;
      game.wren.tx = clamp(nx, 40, W - 40);
      game.wren.ty = clamp(ny, FLOOR_Y + 20, 660);
    }
  });
}
