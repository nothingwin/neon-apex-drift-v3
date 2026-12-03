# NEON APEX DRIFT v3

[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/nothingwin/neon-apex-drift-v3/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/nothingwin/neon-apex-drift-v3/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)

An original top-down neon arcade racer for make.fun's best-racing-game bounty
(`best-racing-game-20261202-2000`) — the championship-season rebuild of NEON
APEX DRIFT v2, deeper in every system. No borrowed names, art, music or
levels — every circuit, driver, sound and line of code is original.

## The game

Eight drivers, three laps, first to the line wins. You start last (P8) on
the grid and fight forward through seven AI rivals who brake for corners,
block your line, dive-bomb the inside, make mistakes and rubber-band just
enough to keep the field close for a whole race.

- **6 original circuits** — Neon Bay Loop (clear night, fast sweepers),
  Harbor Serpent (rain-slick S-curves), Volcano Ridge (ember dusk, long
  straights, one hairpin), Crystal Docks (fog between the containers),
  Solar Dunes (sunset sand storm, drifting paradise) and Glacier Pass
  (aurora night, black ice). Each has its own shape, grip, weather,
  lighting and trackside decor.
- **8 drivers, 8 liveries** — distinct colours, spoilers, stripes and
  stats, plus AI personalities: blockers, late-brakers, rookies and
  metronomes. You drive the cyan VEX-9.
- **Drift boost** — steer hard at speed to slide; drifting fills the
  boost meter, banks score and builds a combo up to x8. Space spends it
  for a top-speed burst with flames and a speed-line vignette.
- **10 pickups on the racing line** — NITRO, TURBO, GRIP, AERO, SHIELD,
  BOOST CELL, SLIPSTREAM, PIT CREW, OVERDRIVE and BOOST SURGE. Each has
  its own timed effect, and rivals can grab them too.
- **Championship mode** — pick 3 circuits in order, race them for points
  (25-18-15-12-10-8-6-4), spend the drift points you earn in the garage
  between rounds on ENGINE, TIRES, BOOST TANK, AERO KIT, DRIFT KIT and
  NITRO FLOW upgrades, and take the trophy.
- **16 feats** — first win, hat trick, drift king, speed demon, last to
  first, clean sheet, rain master, triple crown, nitro junkie, overtake
  artist, golden lap, champion, perfect start, combo x8, photo finish,
  podium streak. Unlocked feats toast on screen and persist.
- **Real race rules** — lap counter, live positions, lap timer, best lap,
  checkpoints that stop shortcut laps, car-to-car collisions, off-track
  slowdown, slipstream drafting, wall scrapes with sparks, points table
  and a results screen with a score breakdown.
- **Feel** — countdown lights, a follow camera that pulls back with
  speed, screen shake, skid marks, drift smoke, boost flames, confetti,
  weather (rain, embers, fog, sand, snow), a synth engine hum pitched by
  speed, skid noise, a bass-and-hats groove, and big event callouts
  (GO!, OVERTAKE!, DRIFT x4, PHOTO FINISH!).

## Controls

Arrows / WASD drive · Space boost · R respawn on the racing line ·
P pause · M mute · Enter confirm · mouse for menus · touch bar on mobile.

## Screenshots

Four staged peak moments, rendered by the game itself (`?shot=1..4`):
1. Volcano Ridge, final lap — pack battle, mid-drift with boost flame.
2. Harbor Serpent in the rain — P1 overtake in the slipstream.
3. Solar Dunes at sunset — photo finish at the line, confetti.
4. The results screen — full-field table, score breakdown, feats.

## Run it

Serve `game/` with any static server and open `game/index.html`, or
`node serve.ts` from the kit. No build step, no network requests.

## What changed from v2

- Follow camera with speed zoom + shake (v2 showed the whole track flat).
- 6 circuits (was 5) and 8 drivers (was 6), with AI personalities that
  block, dive-bomb and make mistakes (v2 AI only followed the line).
- 10 pickups (was 8), 16 feats (was 12), 6 upgrade lines (was 3).
- Speed lines, boost vignette, skid marks, weather particles, start
  gantry, chevron boards, billboards and trackside decor.
- Denser HUD: position, lap, race/best/last lap times, score, combo,
  boost meter, speed, slipstream/off-track flags, live standings tower,
  minimap with pickups.
- 54 source files, modular by system (v2: 14 files, ~3,200 lines).
