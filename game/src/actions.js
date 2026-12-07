// Actions. One job: what happens when Wren uses something on something.
// The chain: feed Moss → key → hatch → cellar kit → oil + strike the lamp →
// tideglass → lamp room → lens → beam → bell → the ferry comes in.
function sayWrong(text) {
  setDialogue('Wren', text);
  soundWrong();
}
function wrongUseFor(item, hs) {
  if (item === 'oil' && hs.id === 'lamp' && game.flags.lampLit) return sayWrong(WRONG_USE.oilLit);
  if (item === 'key' && hs.id === 'lamp') return sayWrong(WRONG_USE.keyLamp);
  if (item === 'letter' && hs.id === 'moss') return sayWrong(WRONG_USE.letterMoss);
  if (item === 'fish' && hs.id === 'bram') return sayWrong(WRONG_USE.fishBram);
  return sayWrong(WRONG_USE.generic);
}
function doUse(hs, item) {
  if (item) {
    const key = hs.with && hs.with[item];
    if (key && DO[key]) {
      DO[key](hs);
      return;
    }
    wrongUseFor(item, hs);
    return;
  }
  if (DO[hs.use]) DO[hs.use](hs);
}
const DO = {
  moss: function () {
    setDialogue('Wren', game.flags.fed ? 'Moss, asleep at last. The rug is hers again.' : EXAMINE.moss);
  },
  feedMoss: function () {
    game.flags.fed = true;
    takeItem('fish');
    setDialogue('Bram', BRAM_LINES[1]);
    soundPickup();
  },
  takeKey: function () {
    game.flags.keyTaken = true;
    giveItem('key');
    setDialogue('Bram', BRAM_LINES[2]);
    soundPickup();
  },
  hatch: function () {
    if (!game.flags.hatchOpen) {
      setDialogue('Wren', EXAMINE.hatch);
      return;
    }
    game.scene = SCENES.CELLAR;
    game.wren.x = 150;
    game.wren.y = 600;
    game.wren.tx = 150;
    game.wren.ty = 600;
    setDialogue('Wren', WREN_THOUGHTS.cellar);
    soundClick();
  },
  unlockHatch: function () {
    game.flags.hatchOpen = true;
    takeItem('key');
    setDialogue('Bram', BRAM_LINES[3]);
    soundChime();
  },
  lamp: function () {
    if (game.flags.lampLit) setDialogue('Wren', EXAMINE.lampLit);
    else if (game.flags.lampOiled) setDialogue('Wren', EXAMINE.lampOiled);
    else setDialogue('Wren', EXAMINE.lamp);
  },
  oilLamp: function () {
    game.flags.lampOiled = true;
    takeItem('oil');
    setDialogue('Bram', BRAM_LINES[5]);
    soundChime();
  },
  strikeLamp: function () {
    if (!game.flags.lampOiled) {
      sayWrong(WRONG_USE.strikerDry);
      return;
    }
    game.flags.lampLit = true;
    setDialogue('Bram', BRAM_LINES[6]);
    soundChime();
  },
  bram: function () {
    setDialogue('Bram', bramLine());
  },
  fishBram: function () {
    sayWrong(WRONG_USE.fishBram);
  },
  examineClock: function () {
    setDialogue('Wren', EXAMINE.clock);
  },
  examineWindow: function () {
    setDialogue('Wren', EXAMINE.window);
  },
  examineHearth: function () {
    setDialogue('Wren', EXAMINE.hearth);
  },
  bell: function () {
    if (!game.flags.lensTurned) {
      setDialogue('Bram', WRONG_USE.bellEarly);
      soundWrong();
      return;
    }
    game.flags.bellRung = true;
    game.flags.won = true;
    setDialogue('Jory', JORY_LINES[3]);
    soundWin();
  },
  takeTideglass: function () {
    game.flags.tideTaken = true;
    giveItem('tideglass');
    setDialogue('Bram', BRAM_LINES[7]);
    soundPickup();
  },
  stair: function () {
    if (!game.flags.lampLit) {
      setDialogue('Wren', EXAMINE.stairDark);
      soundWrong();
      return;
    }
    game.scene = SCENES.LAMP;
    game.wren.x = 150;
    game.wren.y = 600;
    game.wren.tx = 150;
    game.wren.ty = 600;
    setDialogue('Wren', WREN_THOUGHTS.lampRoom);
    soundClick();
  },
  kit: function () {
    if (!game.flags.striker) {
      game.flags.striker = true;
      giveItem('striker');
    }
    if (!game.flags.oil) {
      game.flags.oil = true;
      giveItem('oil');
    }
    if (game.flags.striker && game.flags.oil && game.flags.lampOiled) {
      setDialogue('Wren', EXAMINE.kit);
    } else {
      setDialogue('Bram', BRAM_LINES[4]);
    }
    soundPickup();
  },
  examineShelf: function () {
    setDialogue('Wren', EXAMINE.shelf);
  },
  examineLantern: function () {
    setDialogue('Wren', EXAMINE.lantern);
  },
  stairsUp: function () {
    game.scene = SCENES.INN;
    game.wren.x = 760;
    game.wren.y = 640;
    game.wren.tx = 760;
    game.wren.ty = 640;
    setDialogue('Bram', bramLine());
    soundClick();
  },
  lens: function () {
    setDialogue('Wren', game.flags.lensSet ? EXAMINE.lensSet : EXAMINE.lens);
  },
  setLens: function () {
    game.flags.lensSet = true;
    takeItem('tideglass');
    setDialogue('Wren', WREN_THOUGHTS.tideTaken);
    soundChime();
  },
  wheel: function () {
    if (!game.flags.lensSet) {
      sayWrong(WRONG_USE.wheelNoGlass);
      return;
    }
    game.flags.lensTurned = true;
    setDialogue('Jory', JORY_LINES[2]);
    soundChime();
  },
  glassWheel: function () {
    sayWrong(WRONG_USE.glassWheel);
  },
  examineShutters: function () {
    setDialogue('Wren', EXAMINE.shutters);
  },
  tube: function () {
    if (!game.flags.joryMet) {
      game.flags.joryMet = true;
      setDialogue('Jory', JORY_LINES[0]);
    } else {
      setDialogue('Jory', joryLine());
    }
    soundClick();
  },
  showLetter: function () {
    game.flags.letterShown = true;
    setDialogue('Jory', JORY_LINES[1]);
    soundChime();
  },
  stairsDown: function () {
    game.scene = SCENES.INN;
    game.wren.x = 1190;
    game.wren.y = 600;
    game.wren.tx = 1190;
    game.wren.ty = 600;
    setDialogue('Bram', bramLine());
    soundClick();
  },
};
