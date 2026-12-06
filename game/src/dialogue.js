export function keeperMemory(state) {
  const f = state.flags;
  if (f.won) return 'All those years I kept a light for strangers. Tonight, someone kept one for me.';
  if (f.book) return 'That blue book… you found my last watch. Will you read the final page with me?';
  if (f.key) return 'A lighthouse on the key? The same mark is on my sea-chest. Your father kept our log there.';
  if (f.lit) return 'I can see the light from here. Look inside the lens: it has kept a little secret.';
  if (f.oiled) return 'The wick has a drink. Now give it a spark, Iona. The flint will do.';
  if (f.oilTaken && f.flintTaken) return 'Oil first. Then a spark. My daughter will find her way home by the light.';
  if (f.flintTaken) return 'Your father used that striker. Take the oil too; a hungry wick will not catch.';
  if (f.oilTaken) return 'Good. The little striker beside it still works. Feed the wick before you strike.';
  if (f.talked) return 'Oil and flint, on the worktable. The supply boat comes at dawn. I promised her a light.';
  return 'The lamp died at dusk. My daughter is on the dawn boat… and I promised her a light.';
}

export function say(state, speaker, text, mood = 'thought') {
  state.dialogue = { speaker, text, mood };
  state.dialogueSerial++;
}

export function rememberKeeper(state) { say(state, 'MARA · THE KEEPER', keeperMemory(state), 'keeper'); }

export function chapterHint(state) {
  const f = state.flags;
  if (f.won) return 'The boat has found the shore. Your promise is kept.';
  if (!f.oilTaken || !f.flintTaken) return 'Mara left oil and a striker on the worktable. Click each to collect it.';
  if (!f.oiled) return 'Go upstairs. Select the oil can, then click the lamp burner.';
  if (!f.lit) return 'The wick is soaked. Select flint & steel, then click the burner.';
  if (!f.key) return 'The light catches something brass in the great lens. Take a closer look.';
  if (!f.book) return 'The key and the sea-chest share a lighthouse mark. Try them together downstairs.';
  return 'Bring the last-watch log to Mara. Select the book, then click her chair.';
}

export function objective(state) {
  const f = state.flags;
  if (f.won) return 'A promise kept. A keeper brought home.';
  if (f.book) return 'Give the last-watch log to Mara';
  if (f.key) return 'Unlock Mara’s sea-chest';
  if (f.lit) return 'Find what the light has revealed';
  if (f.oiled) return 'Strike the soaked wick with flint';
  if (f.oilTaken && f.flintTaken) return 'Take oil & flint to the lantern room';
  return 'Speak to Mara · gather oil & flint';
}
