// Game state. One job: the single state object, inventory and flag helpers.
const ITEMS = {
  letter: { name: 'Sealed letter', color: '#efe0b8', seal: '#c23b2e' },
  fish: { name: 'Dried fish', color: '#9a9a8a', seal: null },
  key: { name: 'Brass key', color: '#e8c15a', seal: null },
  striker: { name: 'Lamp striker', color: '#b8bcc4', seal: null },
  oil: { name: 'Oil can', color: '#4a7a4a', seal: null },
  tideglass: { name: 'Tideglass', color: '#c9973f', seal: null },
};
function freshState() {
  return {
    scene: SCENES.INN,
    time: 0,
    frozen: false,
    wren: { x: 640, y: 640, tx: 640, ty: 640, dir: 1, bob: 0 },
    pending: null,
    flags: {
      fed: false,
      keyTaken: false,
      hatchOpen: false,
      striker: false,
      oil: false,
      lampOiled: false,
      lampLit: false,
      tideTaken: false,
      lensSet: false,
      lensTurned: false,
      joryMet: false,
      letterShown: false,
      bellRung: false,
      won: false,
    },
    inv: ['letter', 'fish'],
    selected: null,
    dialogue: { who: 'Bram', text: "Storm's got the shore, courier. Light the lamp, or no ferry tonight." },
    hover: null,
    focusIndex: -1,
    muted: false,
    help: false,
    shot: 0,
    clicked: 0,
  };
}
const game = freshState();
function hasItem(id) {
  return game.inv.indexOf(id) >= 0;
}
function giveItem(id) {
  if (!hasItem(id)) game.inv.push(id);
}
function takeItem(id) {
  const i = game.inv.indexOf(id);
  if (i >= 0) game.inv.splice(i, 1);
  if (game.selected === id) game.selected = null;
}
function setDialogue(who, text) {
  game.dialogue = { who: who, text: text };
}
function furthestStep() {
  const f = game.flags;
  if (f.won) return 9;
  if (f.lensTurned) return 8;
  if (f.lensSet) return 7;
  if (f.tideTaken) return 6;
  if (f.lampLit) return 5;
  if (f.lampOiled) return 4;
  if (f.striker && f.oil) return 3;
  if (f.hatchOpen) return 2;
  if (f.keyTaken) return 1;
  if (f.fed) return 0;
  return -1;
}
