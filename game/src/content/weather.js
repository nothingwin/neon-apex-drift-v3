// NEON APEX DRIFT v3 — content/weather.js
// Weather themes: what falls from the sky, how thick the air looks, and
// what the renderer tints. Each circuit names one theme; the weather sim
// spawns the particles and the renderers read the same table so fog, rain,
// embers, sand and snow all behave the same way in race and in screenshots.

export const WEATHER = {
  clear: {
    label: 'CLEAR', icon: '☾',
    fall: null, fallCount: 0,
    fogAlpha: 0, tint: null,
    desc: 'Clear night air. Full grip, full visibility.',
  },
  rain: {
    label: 'RAIN', icon: '☂',
    fall: 'rain', fallCount: 130,
    fogAlpha: 0.06, tint: '#3fa9ff',
    desc: 'Rain-slick asphalt. Grip down, spray up, braking points move.',
  },
  embers: {
    label: 'EMBERS', icon: '✦',
    fall: 'ember', fallCount: 70,
    fogAlpha: 0.08, tint: '#ff7a2a',
    desc: 'Burning ash drifts off the volcano. The air itself glows.',
  },
  fog: {
    label: 'FOG', icon: '≈',
    fall: 'fog', fallCount: 26,
    fogAlpha: 0.22, tint: '#7fe8d4',
    desc: 'Thick dock fog. Rivals appear out of nowhere — so do corners.',
  },
  sand: {
    label: 'SAND STORM', icon: '≋',
    fall: 'sand', fallCount: 90,
    fogAlpha: 0.12, tint: '#ffb347',
    desc: 'Sand scours the racing line. Visibility drops, grip follows.',
  },
  snow: {
    label: 'SNOW', icon: '❄',
    fall: 'snow', fallCount: 110,
    fogAlpha: 0.1, tint: '#8affd8',
    desc: 'Snow over black ice. The fastest circuit is also the coldest.',
  },
};

export function weatherById(id) {
  return WEATHER[id] || WEATHER.clear;
}
