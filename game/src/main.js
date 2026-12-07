// Boot and game loop. One job: start the canvas, run frames, move Wren.
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let lastTs = 0;
function update(dt) {
  if (!game.frozen) game.time += dt;
  const w = game.wren;
  const dx = w.tx - w.x;
  const dy = w.ty - w.y;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d > 2) {
    const step = (WALK_SPEED * dt) / 1000;
    const move = Math.min(step, d);
    w.x += (dx / d) * move;
    w.y += (dy / d) * move;
    w.dir = dx >= 0 ? 1 : -1;
    w.bob = true;
    if (Math.abs(w.tx - w.x) < 3 && Math.abs(w.ty - w.y) < 3) {
      w.x = w.tx;
      w.y = w.ty;
      w.bob = false;
      arrive();
    }
  } else {
    w.bob = false;
    // Already standing on the target: act at once instead of waiting for a walk.
    if (game.pending) arrive();
  }
}
function arrive() {
  if (game.pending && game.pending.run) {
    const run = game.pending.run;
    game.pending = null;
    run();
  } else {
    game.pending = null;
  }
}
function frame(ts) {
  const dt = lastTs === 0 ? 16 : Math.min(100, ts - lastTs);
  lastTs = ts;
  update(dt);
  render(ctx);
  requestAnimationFrame(frame);
}
bindInput(canvas);
const shot = shotFromQuery();
if (shot >= 1 && shot <= 4) applyShot(shot);
window.__game = game;
requestAnimationFrame(frame);
