// Screenshot staging. One job: put the game into a fixed state for each shot.
// Shots are real renders of the game's own code, with time frozen so they are deterministic.
function applyShot(n) {
  game.shot = n;
  game.frozen = true;
  if (n === 1) {
    game.time = 1000;
    game.scene = SCENES.INN;
    game.wren.x = 640;
    game.wren.y = 640;
    game.wren.tx = 640;
    game.wren.ty = 640;
    setDialogue('Bram', BRAM_LINES[0]);
  } else if (n === 2) {
    game.time = 2000;
    game.flags.fed = true;
    game.flags.keyTaken = true;
    game.inv = ['letter', 'key'];
    game.scene = SCENES.INN;
    game.wren.x = 700;
    game.wren.y = 630;
    game.wren.tx = 700;
    game.wren.ty = 630;
    setDialogue('Bram', BRAM_LINES[2]);
  } else if (n === 3) {
    game.time = 3000;
    game.flags.fed = true;
    game.flags.keyTaken = true;
    game.flags.hatchOpen = true;
    game.flags.striker = true;
    game.flags.oil = true;
    game.flags.lampOiled = true;
    game.flags.lampLit = true;
    game.flags.tideTaken = true;
    game.inv = ['letter', 'striker', 'tideglass'];
    game.scene = SCENES.LAMP;
    game.wren.x = 560;
    game.wren.y = 620;
    game.wren.tx = 560;
    game.wren.ty = 620;
    setDialogue('Wren', WREN_THOUGHTS.lampRoom);
  } else if (n === 4) {
    game.time = 4000;
    game.flags.fed = true;
    game.flags.keyTaken = true;
    game.flags.hatchOpen = true;
    game.flags.striker = true;
    game.flags.oil = true;
    game.flags.lampOiled = true;
    game.flags.lampLit = true;
    game.flags.tideTaken = true;
    game.flags.lensSet = true;
    game.flags.lensTurned = true;
    game.flags.joryMet = true;
    game.flags.letterShown = true;
    game.flags.bellRung = true;
    game.flags.won = true;
    game.inv = ['letter', 'striker'];
    game.scene = SCENES.INN;
    game.wren.x = 1000;
    game.wren.y = 620;
    game.wren.tx = 1000;
    game.wren.ty = 620;
    setDialogue('Jory', JORY_LINES[3]);
  }
}
function shotFromQuery() {
  const m = /[?&]shot=(\d)/.exec(window.location.search || '');
  return m ? parseInt(m[1], 10) : 0;
}
