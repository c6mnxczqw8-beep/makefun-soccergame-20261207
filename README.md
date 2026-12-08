[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/c6mnxczqw8-beep/makefun-soccergame-20261207/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/c6mnxczqw8-beep/makefun-soccergame-20261207/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

# HARBORLIGHT DERBY — five-a-side under the harbour lights

An original soccer game built for the make.fun bounty
"Make the best soccer game".

![HARBORLIGHT DERBY title screen](screenshots/1-title.jpg)

## The game

Your teal **Harbourlight** side plays the red **Dockyard Rovers** in a
five-a-side match on a marked grass pitch, with two goals, two keepers,
a live scoreboard and a clock that runs to 90:00 and full time.

- **A real match** — kick-off, restarts after goals, a clock, a score,
  and a win / draw / lose full-time screen
- **You shape the move** — move the highlighted player with WASD / arrows,
  pass with J to the most open team-mate, hold and release K to shoot
- **Pressing opponents** — the Rovers dribble, pass, shoot, press in
  pairs and tackle; loose balls spill for whoever gets there first
- **Stamina and keepers** — sprinting with Shift drains stamina, and both
  keepers track the ball, dive at fast incoming shots, and smother saves
- **A living match** — a half-time break at 45:00, a live events feed, shots
  that can cannon off the post, keepers who roll the ball out after a save,
  through balls and strikers bending runs into the box; press P to pause and
  see the match report (shots, on target, saves, tackles, passes)
- **Penalty shootout** — press 2 on the title screen: five kicks each, aim
  with WASD / arrows, hold and release K to shoot, sudden death if level
- WebAudio whistles, a goal horn and crowd cheers on goals (M to mute)

![Mid-match: Harbourlight keep the ball moving](screenshots/2-match.jpg)

![The striker lets fly and the keeper dives](screenshots/3-shot.jpg)

![Full time: Harbourlight win 3-1](screenshots/4-end.jpg)

## Run it

```
node serve.ts          # serves game/ at http://localhost:8080
node main.ts           # hands the entry in: copies game/ + screenshots/ to
                       # $MAKEFUN_OUTPUT_DIR (or /output) and writes dossier.json
```

The game itself is a single self-contained `game/index.html` — canvas, no
assets, no network. Node 22, standard library only.

## License

MIT — see `LICENSE`.
