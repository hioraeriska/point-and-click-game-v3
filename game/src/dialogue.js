// All dialogue. One job: every line the game can say, chosen by game state.
// Bram remembers how far Wren has got; Jory remembers the letter and the beam.
const BRAM_LINES = [
  "Storm's got the shore, courier. Light the lamp, or no ferry tonight.",
  'Moss never shares. You must smell of fish, courier.',
  'The brass key? That opens the cellar hatch, mind the stairs.',
  "Down you go. Striker and oil are in the keeper's kit.",
  "Good. Oil the lamp first — a dry wick only sparks.",
  "Now strike it. One good spark and she'll catch.",
  "There — light on the boards. First we've had all day.",
  "That old tideglass? It sits in the lamp-room lens cradle, right where the salt's swollen the gears.",
  "The beam's turned loose; it's walking out across the water.",
  "Listen — Jory's bell, answering ours over the wind.",
];
const JORY_LINES = [
  "Who's ringing? I can't see past the rain.",
  "Harbormaster's anchor in the wax. I know it. I'll see it gets safe to shore.",
  "Beam's on me now. I can make out the rowlocks.",
  "Coming in now — bow to the pier, both hands on the rope.",
];
const WREN_THOUGHTS = {
  start: 'Sealed letter for the harbormaster. First, the lamp.',
  cellar: 'Cold down here. Oil and striker, then back up before the dark settles.',
  lampRoom: 'The lens is salt-white. The tideglass should sit in that cradle.',
  tideTaken: 'It seats with a click, I hope. Now the wheel.',
};
const EXAMINE = {
  moss: 'Moss, the inn cat. She guards the hearth rug like it pays rent.',
  hatch: 'Cellar hatch. Brass keyhole, rust at the edges.',
  hatchOpen: 'The hatch stands open. Cold air and oil-smell rise out of it.',
  lamp: 'The storm lamp. Brass, soot, and a wick dry as old bread.',
  lampOiled: 'Wick dark with oil. Ready for the striker.',
  lampLit: 'The storm lamp burns steady, throwing gold across the room.',
  bram: 'Bram, keeper of the Saltlight Inn. Apron, tankard, and forty years of storms.',
  clock: 'The tide clock says the ferry is due at third bell.',
  window: 'Rain on the round glass. Somewhere out there, the ferry.',
  hearth: 'Peat fire, low. Bram keeps it banked against the storm.',
  bell: 'The rope bell. One pull and the whole shore hears it.',
  tideglass: 'A brass tideglass, sand frozen mid-run, cap dented, fish stamped on the bottom.',
  stair: 'Narrow stairs, up to the lamp room. The dark up there is thick.',
  stairDark: 'The stair is dark as a well. The lamp below must burn first.',
  kit: "The keeper's kit: striker, rags, and a tin of lamp oil.",
  shelf: 'Oil cans, neat as soldiers. One left, half full.',
  lantern: 'The cellar lantern, cold. Its glass is cracked.',
  stairsUp: 'Stone stairs, up to the common room and the warm.',
  lens: "Big lens, salt-swollen gears, cradle waiting in the middle with its jaws open.",
  lensSet: 'The tideglass sits in the cradle, snug as a tooth. The wheel should turn now.',
  wheel: 'The lens wheel. It turns the beam — when the cradle holds its glass.',
  shutters: 'Storm shutters, dogged shut. The sea can wait outside.',
  tube: 'A speaking tube, brass-mouthed. It runs down to the jetty.',
  stairsDown: 'Narrow stairs, down to the common room.',
  lampWindow: 'Round window, sea-black and rain-streaked. The ferry is out there somewhere.',
};
const WRONG_USE = {
  strikerDry: 'The striker sparks, but the wick is dry. She needs oil first.',
  oilLit: "She's already burning bright. Save the oil.",
  fishBram: "Bram eyes the fish. 'That's the cat's wage, not mine.'",
  keyLamp: "The key doesn't fit the lamp. It fits the hatch.",
  wheelNoGlass: "The wheel won't budge. Something's missing from the cradle — it needs its glass.",
  glassWheel: "The glass doesn't turn the wheel. It belongs in the cradle.",
  letterMoss: 'Moss sniffs the letter and sneezes. Not food, not interesting.',
  bellEarly: "Bram holds up a hand. 'Bell first and the ferry comes blind. Light the lens.'",
  generic: "That won't work here.",
  nothing: 'Nothing to use that on.',
};
function bramLine() {
  const step = furthestStep();
  if (step < 0) return BRAM_LINES[0];
  if (game.flags.fed && !game.flags.keyTaken) return BRAM_LINES[1];
  if (game.flags.keyTaken && !game.flags.hatchOpen) return BRAM_LINES[2];
  if (game.flags.hatchOpen && !(game.flags.striker && game.flags.oil)) return BRAM_LINES[3];
  if (game.flags.striker && game.flags.oil && !game.flags.lampOiled) return BRAM_LINES[4];
  if (game.flags.lampOiled && !game.flags.lampLit) return BRAM_LINES[5];
  if (game.flags.lampLit && !game.flags.tideTaken) return BRAM_LINES[6];
  if (game.flags.tideTaken && !game.flags.lensTurned) return BRAM_LINES[7];
  if (game.flags.lensTurned && !game.flags.won) return BRAM_LINES[8];
  return BRAM_LINES[9];
}
function joryLine() {
  if (game.flags.won) return JORY_LINES[3];
  if (game.flags.lensTurned) return JORY_LINES[2];
  if (game.flags.letterShown) return JORY_LINES[1];
  return JORY_LINES[0];
}
