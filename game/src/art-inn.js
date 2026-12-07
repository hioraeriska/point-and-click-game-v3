// Paints the inn common room. One job: everything static in the inn scene.
// Hotspot rects live in hotspots.js; this file only draws what the eye sees.
function drawInn(ctx) {
  const t = game.time / 1000;
  const lit = game.flags.lampLit;
  // Wall and floor.
  ctx.fillStyle = PALETTE.wall;
  ctx.fillRect(0, 0, W, FLOOR_Y);
  ctx.fillStyle = PALETTE.wallDark;
  for (let x = 0; x < W; x += 160) ctx.fillRect(x, 0, 4, FLOOR_Y);
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.fillStyle = PALETTE.floorDark;
  for (let y = FLOOR_Y + 28; y < H; y += 56) ctx.fillRect(0, y, W, 3);
  // Round storm window, right wall.
  ctx.fillStyle = PALETTE.brassDark;
  circle(ctx, 1050, 300, 118);
  ctx.fill();
  ctx.fillStyle = PALETTE.sea;
  circle(ctx, 1050, 300, 104);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 6;
  circle(ctx, 1050, 300, 104);
  ctx.stroke();
  line(ctx, 946, 300, 1154, 300);
  ctx.stroke();
  line(ctx, 1050, 196, 1050, 404);
  ctx.stroke();
  // Rain streaks on the glass.
  ctx.strokeStyle = PALETTE.rain;
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const rx = 970 + i * 18 + ((t * 30 + i * 47) % 12);
    line(ctx, rx, 210 + (i % 3) * 20, rx - 8, 250 + (i % 3) * 20);
    ctx.stroke();
  }
  // Ferry lights in the window once the lens is turned.
  if (game.flags.lensTurned || game.flags.won) {
    ctx.fillStyle = PALETTE.amberBright;
    circle(ctx, 1010, 330, 5);
    ctx.fill();
    circle(ctx, 1030, 342, 4);
    ctx.fill();
    circle(ctx, 1090, 322, 4);
    ctx.fill();
  }
  // Hearth, left wall, with a banked peat fire.
  ctx.fillStyle = PALETTE.stone;
  ctx.fillRect(56, 380, 150, 180);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(76, 430, 110, 110);
  const flick = 0.75 + 0.25 * Math.sin(t * 7) * Math.sin(t * 3.1);
  ctx.fillStyle = PALETTE.ember;
  poly(ctx, [[92, 540], [118, 470], [140, 540]]);
  ctx.fill();
  ctx.fillStyle = PALETTE.flame;
  poly(ctx, [[106, 540], [128, 484 + 8 * (1 - flick)], [150, 540]]);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,154,61,0.12)';
  circle(ctx, 131, 480, 70 + 10 * flick);
  ctx.fill();
  // Mantel shelf above the hearth.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(70, 360, 130, 14);
  // The tideglass appears on the mantel once the lamp is lit.
  if (lit && !game.flags.tideTaken) {
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(122, 322, 26, 34);
    ctx.fillStyle = PALETTE.amberBright;
    poly(ctx, [[126, 326], [144, 326], [135, 339]]);
    ctx.fill();
    poly(ctx, [[126, 352], [144, 352], [135, 339]]);
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(120, 318, 30, 5);
    ctx.fillRect(120, 355, 30, 5);
  }
  // Bar counter and Bram behind it.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(340, 480, 190, 60);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(340, 480, 190, 10);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(360, 540, 150, 12);
  // Tide clock on the wall.
  ctx.fillStyle = PALETTE.cream;
  circle(ctx, 920, 230, 46);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 5;
  circle(ctx, 920, 230, 46);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  line(ctx, 920, 230, 920, 198);
  ctx.stroke();
  line(ctx, 920, 230, 946, 238);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  circle(ctx, 920, 230, 4);
  ctx.fill();
  text(ctx, 'III', 908, 278, 'bold 16px Georgia, serif', PALETTE.ink, 'center');
  // Cellar hatch in the floor.
  if (game.flags.hatchOpen) {
    ctx.fillStyle = PALETTE.ink;
    poly(ctx, [[700, 600], [820, 600], [800, 660], [720, 660]]);
    ctx.fill();
    ctx.fillStyle = 'rgba(242,182,79,0.25)';
    poly(ctx, [[716, 612], [804, 612], [792, 648], [728, 648]]);
    ctx.fill();
    ctx.fillStyle = PALETTE.woodLight;
    poly(ctx, [[700, 600], [820, 600], [836, 566], [716, 566]]);
    ctx.fill();
  } else {
    ctx.fillStyle = PALETTE.woodLight;
    poly(ctx, [[700, 600], [820, 600], [800, 660], [720, 660]]);
    ctx.fill();
    ctx.strokeStyle = PALETTE.woodDark;
    ctx.lineWidth = 3;
    line(ctx, 740, 604, 732, 656);
    ctx.stroke();
    line(ctx, 780, 604, 772, 656);
    ctx.stroke();
    ctx.fillStyle = PALETTE.brass;
    circle(ctx, 760, 630, 8);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    circle(ctx, 760, 630, 3);
    ctx.fill();
  }
  // Brass key on the floor after Moss is fed.
  if (game.flags.fed && !game.flags.keyTaken) {
    ctx.fillStyle = PALETTE.gold;
    circle(ctx, 330, 615, 7);
    ctx.fill();
    ctx.fillRect(330, 611, 18, 5);
    ctx.fillRect(344, 611, 4, 10);
  }
  // Rope bell, right wall.
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 4;
  line(ctx, 1150, 200, 1150, 300);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  poly(ctx, [[1136, 300], [1164, 300], [1150, 336]]);
  ctx.fill();
  // Tower stair door, far right.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1150, 400, 92, 140);
  ctx.fillStyle = lit ? PALETTE.wood : PALETTE.ink;
  ctx.fillRect(1158, 408, 76, 132);
  ctx.fillStyle = PALETTE.brass;
  circle(ctx, 1224, 478, 5);
  ctx.fill();
  // Hanging storm lamp, centre, hung low enough to clear the dialogue box.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  line(ctx, 640, 0, 640, 170);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassDark;
  circle(ctx, 640, 200, 34);
  ctx.fill();
  ctx.fillStyle = lit ? PALETTE.amberBright : '#3a3f4a';
  circle(ctx, 640, 200, 24);
  ctx.fill();
  if (lit) {
    ctx.fillStyle = PALETTE.flame;
    poly(ctx, [[632, 212], [640, 188], [648, 212]]);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,217,122,0.16)';
    circle(ctx, 640, 200, 110 + 14 * flick);
    ctx.fill();
    // Beam cone sweeping the room wall and the sea in the window.
    const sweep = Math.sin(t * 0.5) * 0.35;
    ctx.fillStyle = 'rgba(255,217,122,0.10)';
    ctx.beginPath();
    ctx.moveTo(640, 200);
    ctx.lineTo(1050 + Math.sin(sweep) * 60, 210);
    ctx.lineTo(1050 + Math.sin(sweep) * 60, 390);
    ctx.closePath();
    ctx.fill();
  }
  // Hearth rug under Moss.
  ctx.fillStyle = '#7a3b2e';
  rr(ctx, 150, 560, 180, 70, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  rr(ctx, 160, 568, 160, 54, 8);
  ctx.stroke();
}
