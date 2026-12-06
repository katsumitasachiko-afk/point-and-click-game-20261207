export function createSoundscape() {
  let context, master, ambience, muted = false, resting = false;
  function wake() {
    if (!context) {
      context = new AudioContext(); master = context.createGain(); master.gain.value = muted ? 0 : 0.22; master.connect(context.destination);
      ambience = context.createGain(); ambience.gain.value = resting ? 0 : 0.055; ambience.connect(master);
      for (const frequency of [73.416, 110, 146.832]) {
        const voice = context.createOscillator(); voice.type = 'sine'; voice.frequency.value = frequency; voice.connect(ambience); voice.start();
      }
    }
    if (context.state === 'suspended') context.resume();
  }
  function tone(frequency, delay, duration, volume = 0.3, type = 'sine') {
    if (!context || muted) return;
    const oscillator = context.createOscillator(), gain = context.createGain(), at = context.currentTime + delay;
    oscillator.type = type; oscillator.frequency.value = frequency; gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + 0.012); gain.gain.exponentialRampToValueAtTime(0.001, at + duration);
    oscillator.connect(gain); gain.connect(master); oscillator.start(at); oscillator.stop(at + duration + 0.02);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  }
  function play(event) {
    if (event === 'pickup') { tone(523.25, 0, 0.18); tone(783.99, 0.07, 0.24); }
    else if (event === 'success') [261.63, 329.63, 392, 523.25].forEach((note, i) => tone(note, i * 0.08, 0.6, 0.22));
    else tone(330, 0, 0.07, 0.06, 'triangle');
  }
  function mute(value) { muted = value; if (master) master.gain.setTargetAtTime(muted ? 0 : 0.22, context.currentTime, 0.03); }
  function pause(value) { resting = value; if (ambience) ambience.gain.setTargetAtTime(value ? 0 : 0.055, context.currentTime, 0.1); }
  return { wake, play, mute, pause, get active() { return !!context; }, get muted() { return muted; } };
}
