// Hotspots. One job: every clickable thing, where it is, what it is called,
// and which action it runs. Actions live in actions.js; this file only names them.
const HOTSPOTS = [
  { id: 'moss', scene: 'inn', x: 180, y: 540, w: 120, h: 70, walk: [240, 600], use: 'moss', with: { fish: 'feedMoss' }, label: function () { return hasItem('fish') ? 'Feed Moss the dried fish' : (game.flags.fed ? 'Moss, asleep by the fire' : 'Moss, the inn cat'); } },
  { id: 'key', scene: 'inn', x: 320, y: 600, w: 40, h: 30, walk: [330, 600], use: 'takeKey', with: {}, show: function () { return game.flags.fed && !game.flags.keyTaken; }, label: function () { return 'Take the brass key'; } },
  { id: 'hatch', scene: 'inn', x: 700, y: 600, w: 120, h: 60, walk: [760, 650], use: 'hatch', with: { key: 'unlockHatch' }, label: function () { return game.flags.hatchOpen ? 'Climb down to the cellar' : 'Unlock the cellar hatch'; } },
  { id: 'lamp', scene: 'inn', x: 590, y: 170, w: 100, h: 140, walk: [640, 620], use: 'lamp', with: { oil: 'oilLamp', striker: 'strikeLamp' }, label: function () { if (game.flags.lampLit) return 'The storm lamp, burning'; if (game.flags.lampOiled) return 'Strike the lamp alight'; return 'Oil the storm lamp'; } },
  { id: 'bram', scene: 'inn', x: 380, y: 380, w: 90, h: 180, walk: [425, 600], use: 'bram', with: { fish: 'fishBram' }, label: function () { return 'Talk to Bram'; } },
  { id: 'clock', scene: 'inn', x: 880, y: 180, w: 80, h: 100, walk: [920, 600], use: 'examineClock', with: {}, label: function () { return 'The tide clock'; } },
  { id: 'window', scene: 'inn', x: 946, y: 196, w: 208, h: 208, walk: [1050, 600], use: 'examineWindow', with: {}, label: function () { return 'The storm window'; } },
  { id: 'hearth', scene: 'inn', x: 60, y: 380, w: 140, h: 180, walk: [180, 620], use: 'examineHearth', with: {}, label: function () { return 'The hearth'; } },
  { id: 'bell', scene: 'inn', x: 1120, y: 200, w: 60, h: 140, walk: [1120, 600], use: 'bell', with: {}, label: function () { return game.flags.lensTurned ? 'Ring the rope bell' : 'The rope bell'; } },
  { id: 'tideglass', scene: 'inn', x: 110, y: 315, w: 50, h: 45, walk: [140, 600], use: 'takeTideglass', with: {}, show: function () { return game.flags.lampLit && !game.flags.tideTaken; }, label: function () { return 'Take the tideglass'; } },
  { id: 'stair', scene: 'inn', x: 1150, y: 400, w: 92, h: 160, walk: [1190, 600], use: 'stair', with: {}, label: function () { return game.flags.lampLit ? 'Climb to the lamp room' : 'The tower stair (dark)'; } },
  { id: 'kit', scene: 'cellar', x: 200, y: 480, w: 130, h: 90, walk: [260, 640], use: 'kit', with: {}, label: function () { return "Open the keeper's kit"; } },
  { id: 'shelf', scene: 'cellar', x: 700, y: 300, w: 170, h: 120, walk: [780, 640], use: 'examineShelf', with: {}, label: function () { return 'The oil shelf'; } },
  { id: 'lantern', scene: 'cellar', x: 950, y: 420, w: 80, h: 70, walk: [990, 640], use: 'examineLantern', with: {}, label: function () { return 'The cellar lantern'; } },
  { id: 'stairsUp', scene: 'cellar', x: 80, y: 300, w: 140, h: 260, walk: [150, 600], use: 'stairsUp', with: {}, label: function () { return 'Climb back up'; } },
  { id: 'lens', scene: 'lamp', x: 544, y: 284, w: 192, h: 192, walk: [640, 620], use: 'lens', with: { tideglass: 'setLens' }, label: function () { return 'The great lens'; } },
  { id: 'wheel', scene: 'lamp', x: 740, y: 400, w: 80, h: 80, walk: [780, 620], use: 'wheel', with: { tideglass: 'glassWheel' }, label: function () { return 'The lens wheel'; } },
  { id: 'shutters', scene: 'lamp', x: 120, y: 200, w: 110, h: 150, walk: [200, 600], use: 'examineShutters', with: {}, label: function () { return 'The storm shutters'; } },
  { id: 'tube', scene: 'lamp', x: 1060, y: 280, w: 60, h: 140, walk: [1080, 600], use: 'tube', with: { letter: 'showLetter' }, label: function () { return 'The speaking tube'; } },
  { id: 'stairsDown', scene: 'lamp', x: 80, y: 400, w: 120, h: 160, walk: [150, 600], use: 'stairsDown', with: {}, label: function () { return 'Climb back down'; } },
];
function visibleHotspots() {
  return HOTSPOTS.filter(function (h) {
    return h.scene === game.scene && (!h.show || h.show());
  });
}
function hotspotAt(x, y) {
  const list = visibleHotspots();
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
function hotspotLabel(h) {
  return h.label();
}
