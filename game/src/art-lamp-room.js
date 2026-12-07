// Paints the lamp room at the tower top. One job: everything static in the lamp room.
// This is the new third scene: the great lens, the round sea window, the speaking tube.
function drawLampRoom(ctx) {
  const t = game.time / 1000;
  const set = game.flags.lensSet;
  const turned = game.flags.lensTurned;
  // Curved tower walls, darker than the inn below.
  ctx.fillStyle = '#232838';
  ctx.fillRect(0, 0, W, FLOOR_Y);
  ctx.fillStyle = '#1b2030';
  for (let x = 0; x < W; x += 200) ctx.fillRect(x, 0, 5, FLOOR_Y);
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.fillStyle = '#2c2114';
  for (let y = FLOOR_Y + 28; y < H; y += 56) ctx.fillRect(0, y, W, 3);
  // Round sea window, right side, rain-streaked.
  ctx.fillStyle = PALETTE.brassDark;
  circle(ctx, 1020, 280, 108);
  ctx.fill();
  ctx.fillStyle = PALETTE.sea;
  circle(ctx, 1020, 280, 96);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  circle(ctx, 1020, 280, 96);
  ctx.stroke();
  line(ctx, 924, 280, 1116, 280);
  ctx.stroke();
  line(ctx, 1020, 184, 1020, 376);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.rain;
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const rx = 950 + i * 18 + ((t * 30 + i * 53) % 12);
    line(ctx, rx, 200 + (i % 3) * 24, rx - 8, 240 + (i % 3) * 24);
    ctx.stroke();
  }
  // The ferry, once the beam finds it: small lights and Jory's silhouette at the window.
  if (turned || game.flags.won) {
    ctx.fillStyle = '#0a1420';
    poly(ctx, [[960, 340], [1080, 340], [1064, 322], [976, 322]]);
    ctx.fill();
    ctx.fillStyle = PALETTE.amberBright;
    circle(ctx, 990, 332, 4);
    ctx.fill();
    circle(ctx, 1010, 330, 3);
    ctx.fill();
    circle(ctx, 1040, 334, 4);
    ctx.fill();
    // Jory, a small dark figure with a yellow oilskin hood, at the window's edge.
    ctx.fillStyle = '#20242e';
    circle(ctx, 1085, 300, 12);
    ctx.fill();
    ctx.fillStyle = '#d8b23a';
    poly(ctx, [[1073, 300], [1097, 300], [1092, 316], [1078, 316]]);
    ctx.fill();
  }
  // Storm shutters, dogged shut, left wall.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(120, 200, 110, 150);
  ctx.strokeStyle = PALETTE.woodLight;
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    line(ctx, 128, 220 + i * 34, 222, 220 + i * 34);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.brass;
  circle(ctx, 222, 272, 6);
  ctx.fill();
  // Speaking tube, brass mouth on the right wall.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(1080, 300, 40, 120);
  ctx.fillStyle = PALETTE.brass;
  circle(ctx, 1100, 300, 22);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  circle(ctx, 1100, 300, 12);
  ctx.fill();
  // Stairs down, left.
  ctx.fillStyle = '#17120c';
  poly(ctx, [[80, 400], [200, 400], [200, 560], [80, 560]]);
  ctx.fill();
  ctx.fillStyle = 'rgba(242,182,79,0.3)';
  poly(ctx, [[96, 520], [184, 520], [184, 560], [96, 560]]);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodLight;
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    line(ctx, 84, 430 + i * 40, 196, 430 + i * 40);
    ctx.stroke();
  }
  // The great lens on its cradle, centre of the room.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(600, 500, 80, 26);
  ctx.fillStyle = PALETTE.brass;
  circle(ctx, 640, 380, 96);
  ctx.fill();
  ctx.fillStyle = set ? 'rgba(200,230,255,0.85)' : '#9aa5b5';
  circle(ctx, 640, 380, 82);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, 640 + Math.cos(a) * 82, 380 + Math.sin(a) * 82, 640 + Math.cos(a) * 96, 380 + Math.sin(a) * 96);
    ctx.stroke();
  }
  // The empty cradle, or the tideglass seated in it.
  if (set) {
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(628, 344, 24, 72);
    ctx.fillStyle = PALETTE.amberBright;
    poly(ctx, [[631, 348], [649, 348], [640, 362]]);
    ctx.fill();
    poly(ctx, [[631, 412], [649, 412], [640, 398]]);
    ctx.fill();
  } else {
    ctx.fillStyle = PALETTE.ink;
    circle(ctx, 640, 380, 16);
    ctx.fill();
    ctx.fillStyle = PALETTE.stoneLight;
    text(ctx, 'EMPTY', 640, 384, 'bold 9px Georgia, serif', PALETTE.stoneLight, 'center');
  }
  // Salt crust on the gears when the lens is jammed.
  if (!set) {
    ctx.fillStyle = 'rgba(220,225,230,0.5)';
    circle(ctx, 580, 470, 10);
    ctx.fill();
    circle(ctx, 700, 468, 8);
    ctx.fill();
    circle(ctx, 640, 486, 7);
    ctx.fill();
  }
  // The lens wheel, right of the lens.
  ctx.fillStyle = PALETTE.brassDark;
  circle(ctx, 780, 440, 40);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  circle(ctx, 780, 440, 30);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  circle(ctx, 780, 440, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + (turned ? 0.5 : 0);
    line(ctx, 780, 440, 780 + Math.cos(a) * 38, 440 + Math.sin(a) * 38);
    ctx.stroke();
  }
  // The beam, once the lens turns: a wide cone out through the window to the sea.
  if (turned || game.flags.won) {
    const sweep = Math.sin(t * 0.45) * 0.22;
    ctx.fillStyle = 'rgba(255,217,122,0.14)';
    ctx.beginPath();
    ctx.moveTo(640, 380);
    ctx.lineTo(1020 + Math.sin(sweep) * 40, 200);
    ctx.lineTo(1020 + Math.sin(sweep) * 40, 360);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,217,122,0.10)';
    circle(ctx, 640, 380, 150 + 10 * Math.sin(t * 2));
    ctx.fill();
  }
}
