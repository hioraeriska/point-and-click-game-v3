// Paints the cellar. One job: everything static in the cellar scene.
function drawCellar(ctx) {
  const t = game.time / 1000;
  // Stone walls, irregular courses.
  ctx.fillStyle = PALETTE.stone;
  ctx.fillRect(0, 0, W, FLOOR_Y);
  ctx.strokeStyle = PALETTE.stoneLight;
  ctx.lineWidth = 2;
  const rows = [0, 90, 175, 268, 360, 448, 520];
  for (let r = 0; r < rows.length - 1; r++) {
    line(ctx, 0, rows[r], W, rows[r]);
    ctx.stroke();
    const off = (r % 2) * 90;
    for (let x = off; x < W; x += 180) {
      line(ctx, x, rows[r], x + 24, rows[r + 1]);
      ctx.stroke();
    }
  }
  ctx.fillStyle = PALETTE.floorDark;
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.fillStyle = '#3a2817';
  for (let y = FLOOR_Y + 30; y < H; y += 60) ctx.fillRect(0, y, W, 3);
  // Stairs up, warm light falling from the common room.
  ctx.fillStyle = '#2a2118';
  poly(ctx, [[80, 300], [220, 300], [220, 560], [80, 560]]);
  ctx.fill();
  ctx.fillStyle = 'rgba(242,182,79,0.35)';
  poly(ctx, [[96, 300], [204, 300], [204, 340], [96, 340]]);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodLight;
  ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    line(ctx, 84, 340 + i * 44, 216, 340 + i * 44);
    ctx.stroke();
  }
  // Barrels.
  ctx.fillStyle = PALETTE.wood;
  circle(ctx, 420, 500, 52);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  circle(ctx, 420, 500, 40);
  ctx.fill();
  ctx.fillStyle = PALETTE.wood;
  circle(ctx, 540, 510, 44);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  circle(ctx, 540, 510, 33);
  ctx.fill();
  // Oil shelf with cans.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(700, 380, 170, 12);
  ctx.fillRect(700, 300, 170, 12);
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = PALETTE.green;
    rr(ctx, 716 + i * 52, 336, 34, 44, 4);
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(726 + i * 52, 326, 14, 10);
  }
  // The keeper's kit, open on the floor.
  ctx.fillStyle = PALETTE.woodLight;
  rr(ctx, 200, 480, 130, 90, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  rr(ctx, 210, 490, 110, 70, 6);
  ctx.fill();
  if (!game.flags.striker) {
    ctx.fillStyle = '#b8bcc4';
    rr(ctx, 232, 512, 34, 12, 3);
    ctx.fill();
    ctx.fillRect(262, 508, 8, 20);
  }
  if (!game.flags.oil) {
    ctx.fillStyle = PALETTE.green;
    rr(ctx, 282, 506, 26, 34, 4);
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(290, 498, 10, 8);
  }
  // Cellar lantern, cold, cracked glass.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  line(ctx, 990, 400, 990, 420);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  rr(ctx, 968, 420, 44, 60, 6);
  ctx.fill();
  ctx.fillStyle = '#20242e';
  rr(ctx, 974, 428, 32, 44, 4);
  ctx.fill();
  ctx.strokeStyle = '#8fa3b8';
  ctx.lineWidth = 1;
  line(ctx, 978, 428, 1000, 472);
  ctx.stroke();
  // Drips from the ceiling, slow and cold.
  ctx.fillStyle = 'rgba(143,163,184,0.5)';
  for (let i = 0; i < 4; i++) {
    const dy = (t * 24 + i * 90) % 300;
    circle(ctx, 620 + i * 130, 120 + dy, 2);
    ctx.fill();
  }
  // Wren's own lamp-light pool on the floor.
  ctx.fillStyle = 'rgba(242,182,79,0.08)';
  circle(ctx, game.wren.x, 640, 130);
  ctx.fill();
}
