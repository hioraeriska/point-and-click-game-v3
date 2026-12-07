// Actors. One job: drawing the people and the cat, with walk animation.
// Wren reads by silhouette: long blue coat, red scarf, satchel at her hip.
function drawWren(ctx, x, y, dir, bob) {
  const b = bob ? Math.sin(game.time / 90) * 2 : 0;
  ctx.save();
  ctx.translate(x, y + b);
  ctx.scale(dir, 1);
  // Long blue coat.
  ctx.fillStyle = PALETTE.coat;
  poly(ctx, [[-14, 0], [-11, -52], [-7, -58], [7, -58], [11, -52], [14, 0]]);
  ctx.fill();
  ctx.fillStyle = PALETTE.coatDark;
  ctx.fillRect(-14, -8, 28, 8);
  // Red scarf.
  ctx.fillStyle = PALETTE.red;
  ctx.fillRect(-9, -56, 18, 8);
  poly(ctx, [[-8, -48], [2, -48], [-2, -30]]);
  ctx.fill();
  // Head and hair.
  ctx.fillStyle = '#e8c39a';
  circle(ctx, 0, -66, 9);
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(0, -68, 9, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-9, -68, 18, 5);
  // Satchel.
  ctx.fillStyle = '#8a6544';
  rr(ctx, -20, -34, 12, 16, 3);
  ctx.fill();
  // Legs and boots, mid-stride when walking.
  ctx.fillStyle = PALETTE.ink;
  const stride = bob ? 6 : 0;
  ctx.fillRect(-9, -2, 6, 10 + stride);
  ctx.fillRect(3, -2, 6, 10 - stride);
  ctx.restore();
}
function drawMoss(ctx, x, y) {
  const t = game.time / 1000;
  const asleep = game.flags.fed;
  ctx.save();
  ctx.translate(x, y);
  // Body, curled when asleep.
  ctx.fillStyle = PALETTE.moss;
  if (asleep) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    circle(ctx, 24, -6, 10);
    ctx.fill();
    ctx.fillStyle = '#5a5a4a';
    poly(ctx, [[18, -14], [22, -22], [27, -13]]);
    ctx.fill();
    poly(ctx, [[28, -14], [32, -22], [35, -13]]);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    circle(ctx, 26, -10, 10);
    ctx.fill();
    ctx.fillStyle = '#5a5a4a';
    poly(ctx, [[20, -18], [24, -28], [29, -17]]);
    ctx.fill();
    poly(ctx, [[30, -18], [34, -28], [37, -17]]);
    ctx.fill();
    // Tail, swishing.
    ctx.strokeStyle = PALETTE.moss;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.quadraticCurveTo(-38, -6 + Math.sin(t * 2) * 6, -34, -18);
    ctx.stroke();
    // Eyes, open and judging.
    ctx.fillStyle = PALETTE.gold;
    circle(ctx, 28, -12, 2);
    ctx.fill();
    circle(ctx, 33, -12, 2);
    ctx.fill();
  }
  ctx.restore();
}
function drawBram(ctx, x, y) {
  const t = game.time / 1000;
  ctx.save();
  ctx.translate(x, y);
  // Apron over a shirt, broad shoulders, sleeves.
  ctx.fillStyle = '#7a6a55';
  poly(ctx, [[-26, 0], [-22, -58], [-14, -66], [14, -66], [22, -58], [26, 0]]);
  ctx.fill();
  ctx.fillStyle = '#e8ddc2';
  poly(ctx, [[-14, -66], [14, -66], [10, -40], [-10, -40]]);
  ctx.fill();
  // Arms, one holding a tankard.
  ctx.fillStyle = '#7a6a55';
  rr(ctx, -30, -58, 10, 34, 4);
  ctx.fill();
  rr(ctx, 20, -58, 10, 34, 4);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  rr(ctx, 18, -26, 16, 18, 3);
  ctx.fill();
  ctx.fillStyle = PALETTE.amber;
  ctx.fillRect(20, -26, 12, 5);
  // Head, beard, cap.
  ctx.fillStyle = '#e8c39a';
  circle(ctx, 0, -76, 11);
  ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  poly(ctx, [[-10, -72], [10, -72], [6, -58], [-6, -58]]);
  ctx.fill();
  ctx.fillStyle = '#4a3120';
  ctx.beginPath();
  ctx.arc(0, -78, 11, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-11, -78, 22, 4);
  ctx.restore();
}
function drawJoryWindow(ctx, x, y) {
  // Jory is drawn in the lamp-room art; this draws him at the inn window if needed.
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#20242e';
  circle(ctx, 0, 0, 12);
  ctx.fill();
  ctx.fillStyle = '#d8b23a';
  poly(ctx, [[-12, 0], [12, 0], [7, 16], [-7, 16]]);
  ctx.fill();
  ctx.restore();
}
