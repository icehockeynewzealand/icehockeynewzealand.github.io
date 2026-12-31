# icehockeynewzealand.github.io

Ice Hockey New Zealand's public site. Static files, with no build step. GitHub Pages publishes the `main` branch.

| Address | What it is |
|---|---|
| `/` | The front page, with a link to each part |
| `/broadcast/` | The broadcast assets portal for the NZIHL and NZWIHL |
| `/pw27/` | The 2027 Player Warehouse |

Every club, league and graphic has a real folder. Its address is a name, with no question mark.

## Clubs

| Club | Club page | Player Warehouse |
|---|---|---|
| Pure NZ Admirals | `/broadcast/admirals/` | `/pw27/admirals/` |
| Botany Swarm | `/broadcast/swarm/` | `/pw27/swarm/` |
| Canterbury Red Devils | `/broadcast/red-devils/` | `/pw27/red-devils/` |
| Dunedin Thunder | `/broadcast/thunder/` | `/pw27/thunder/` |
| Auckland Mako | `/broadcast/mako/` | `/pw27/mako/` |
| SkyCity Stampede | `/broadcast/stampede/` | `/pw27/stampede/` |
| Auckland Steel | `/broadcast/steel/` | `/pw27/steel/` |
| Canterbury Inferno | `/broadcast/inferno/` | `/pw27/inferno/` |
| Dunedin Thunder Women | `/broadcast/thunder-women/` | `/pw27/thunder-women/` |
| Wakatipu Wild | `/broadcast/wild/` | `/pw27/wild/` |

Each club also has a roster sheet to print, such as `/broadcast/red-devils/roster/`.

### When a club changes its name

Old addresses must keep working, so add the new name and keep the old one.

1. In `broadcast/assets/site.js`, change the club's name, colours and `slug`. Put the old slug in `was`, for example `slug:'new-name',was:['wild']`.
2. Copy the club's folders in `broadcast/` and `pw27/` to the new name. Do the same in `broadcast/graphics/team-leaders/` if the club has one, and for each of its game rosters in `broadcast/rosters/`. Change the `<title>` and the sharing text in each copy.
3. Put the new crest in `broadcast/assets/crests/` and `broadcast/assets/crests/full/`, and the new crest loops in `broadcast/packs/crest-loops/`, with the new name.
4. Leave every old folder and file where it is.

## Other pages in the portal

| Address | What it is |
|---|---|
| `/broadcast/nzihl/`, `/broadcast/nzwihl/` | One league: its graphics, next games, clubs and 2026 playoffs |
| `/broadcast/style-guide/` | The 2027 Broadcast Style Guide. This is the approved standard for every graphic |
| `/broadcast/style-guide/graphics-kit.zip` | The graphics kit for an AI agent. `/broadcast/style-guide/graphics-kit/AGENTS.md` is its instructions. After a change in the folder `graphics-kit/`, make the zip again |
| `/broadcast/schedule/` | The 2027 schedule |
| `/broadcast/games/` | Every 2026 game |
| `/broadcast/stats/` | Every player with a stat line, to sort. Add `?club=red-devils`, `?show=goalies` or `?part=playoffs` |
| `/broadcast/ops/` | Checks, graphic links, data files |
| `/broadcast/game/?id=2026-nzihl-47` | One box score |
| `/broadcast/rosters/` | The Rosters page for commentators: find the game, open its roster, or download the PDF |
| `/broadcast/rosters/stampede-v-admirals-1/` | The roster for one game, home club first. `-1` is the first of their games at that home rink in the season, `-2` the second, and so on. The PDF is `/broadcast/rosters/stampede-v-admirals-1.pdf` |
| `/broadcast/rosters/stampede-v-admirals/` | The roster for the next of those games. The PDF is `/broadcast/rosters/stampede-v-admirals.pdf` |
| `/broadcast/rosters/red-devils.pdf` | The PDF for one club |
| `/broadcast/rosters/live/#2027-nzihl-05` | The live roster, for everybody: choose a game and both rosters are there. On the day they fill with the goals, assists and penalties. The part after `#` is the `id` of the game in `fixtures.json`. A rink name (`#christchurch`) also works: it shows whatever is on there. It only reads the score bug, and it has no link to Game Desk or the stream |
| `/broadcast/roster/` | A roster sheet for any one or two clubs |

## Graphics

Each graphic has a live page and two PNG files. The names never change, so a switcher can keep the same link all season.

| Graphic | Live page | PNG, in `/broadcast/graphics/png/` |
|---|---|---|
| Standings | `/broadcast/graphics/standings/nzihl/` | `standings-nzihl-1920.png` |
| Scoring leaders | `/broadcast/graphics/scoring-leaders/nzihl/` | `scoring-leaders-nzihl-1920.png` |
| Scoring leaders, top 7 | `/broadcast/graphics/scoring-leaders-7/nzihl/` | `scoring-leaders-7-nzihl-1920.png` |
| Goaltenders | `/broadcast/graphics/goaltenders/nzihl/` | `goaltenders-nzihl-1920.png` |
| Team leaders | `/broadcast/graphics/team-leaders/red-devils/` | `team-leaders-red-devils-1920.png` |

- `1920` is 1920 × 1080, for the whole screen. `1840` is 1840 × 1000 with round corners, to sit over game video.
- Live pages are 1840 × 1000. Add `?size=1920` for the other size.
- Team leaders shows seven skaters and two goalies. Scoring leaders shows ten skaters, or seven on its own page. More goals breaks a tie in points, and nothing else does. If a tie does not fit in the last places, those players share one row.
- Live pages move, and the PNG files are still. The league graphics have slow bars behind them, all the same. On Team leaders the club watermark drifts along the slash. Add `?still=1` to stop the motion.
- On Standings, the rows drop in and stack up when the page opens, last place first. Then the crests land on them, and the colour of each club runs along its row. This takes about three seconds. A page that holds the graphic in a frame can send it the message `play` to do it again.
- Add `?crest=patch` to Standings for the raised NZIHL crests.
- A player with no photo in the Player Warehouse shows the jersey number.

## Roster PDFs

Each game has its own page and its own PDF, because the players change from one day to the next. A game keeps its address if the date moves. The number is in `sheet`, in the fixtures file.

A PDF is a picture of the page on the day that it was made. Make the PDFs again after the rosters or figures change. Make only the games that are next, because each full set adds about 9 MB to the repository.

## Pictures for shared links

When somebody pastes a link in a message, the picture comes from `broadcast/assets/share/`. There is one for the portal, one for each league and one for each club, 1200 × 630.

## When a script, style or data file changes

The links to these files end with a version, such as `site.js?v=2d7c4d15`: the first eight characters of the MD5 of the file. Change it in every page when the file changes, or people see the old file for up to 10 minutes.

## Files

| Path | What it is |
|---|---|
| `pw27/players.json`, `pw27/players.js` | People, clubs, numbers, positions, ages, pronunciations and photo links |
| `pw27/roster.csv` | The roster list, one row for each player |
| `pw27/photos-2027/` | Player photos |
| `broadcast/assets/site.js` | Settings, the club list and colours, the top bar. Every page uses this one copy |
| `broadcast/assets/graphics.js` | The four graphics |
| `broadcast/assets/pages/` | One script for each kind of page |
| `broadcast/data/2027/` | The 2027 schedule |
| `broadcast/data/2026/` | Results, box scores and figures from 2026, as stand-ins |
| `broadcast/assets/crests/full/` | Large crests and league marks. The league marks are the letters alone, at the same letter height in both leagues. `nzihl-full-name.png` is the NZIHL mark with its full name under it. No page uses it |
| `broadcast/assets/share/` | The pictures for shared links |
| `broadcast/packs/crest-loops/` | Crest loop videos, one zip for each club |
| `404.html` | The "page not found" page. GitHub Pages reads it only from the root |

Each `.js` data file holds the same data as the `.json` file beside it. Change both together.

## When 2027 starts

1. Keep the schedule right. It is in `broadcast/data/2027/fixtures.json` and `fixtures.js`, as the leagues had it on 22 December 2026. Almost every time is still to come. Put the time in as `"time": "7:30 pm"`, and change `checked` to the date you looked. For the playoffs, fill in `away` and `home` with the club codes when they are known.
2. Add `stats`, `games` and `boxscores` files to `broadcast/data/2027/`, in the same form as 2026.
3. Point the pages at them: change `data/2026/` to `data/2027/` in the `index.html` files. The stand-in labels then go away.
4. Draw the PNG files again.

## Photo links are permanent

- Photos: `/pw27/photos-2027/first-last-26.jpg`. The number is the season of the photo, so a photo for 2027 is `first-last-27.jpg`. A second photo from the same season is `first-last-27-2.jpg`. These are the files as they came.
- Cut-outs: `first-last-banner.png` (272 × 168) and `first-last-l3.png` (440 × 280), with a clear background. The first goes in the goal banner, the second in the lower third and on Team leaders. In the player data, `top` is where the head starts in that second file, in px.
- Headshots: `/pw27/photos-2027/first-last-headshot.jpg`. One for each player with a photo: 3 wide by 4 high, face in the middle, not enlarged.
- Lowercase, with hyphens and no macrons or accents. A second person with the same name gets `-2` after the name.
- Never move, rename or remove a published photo. After a name change, add a new link and keep the old one.
- Next season gets its own folder, `/pw28/`. This one stays.

## Everything here is public

Names, clubs, numbers, positions, ages, how to say a name, photos and game figures only. No birth dates, hometowns or internal IDs. Ages are correct on the `age_on` date in the players file. The age is `*` for anyone under 18.
