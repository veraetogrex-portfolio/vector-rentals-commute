# VECTOR Rentals — Commute, transit

**28 min by car. 18 by metro.**

![VECTOR Rentals — Commute, transit preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-rentals-commute/transit](https://veraetogrex-portfolio.github.io/vector-rentals-commute/transit/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-rentals-commute/transit/mockup/vector-rentals-commute-transit.html)

A rental listing on a dark city map: switch Drive to Transit and the route redraws between the same two pins, the car route stays as a dashed trace and 28 min becomes 18; open the route for a stop ribbon, pick Museum for Exit B and the last walk, save the flat and it leads the saved list with its rent and minutes to work. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The app opens on Birch House for Mina Park, Sun, Dec 13 · 9:40: a dark city map takes two thirds of the screen with Drive selected — a steel-grey route along Birch Lane and Harbor Road, 28 min, arriving 8:58 AM for a weekday 8:30 AM start. The flat sits in the side panel: photos, $1,640/mo, facts, the monthly cost and Jonah Reyes with the next tour.
- Click Transit: the car route thins to a dashed trace, a dotted walk leads to Linden station, the metro line draws across the river to Museum and a last dotted walk reaches Market Square. 28 leaves, 18 min lands, −10 min appears and the three legs show up one by one. The two pins and the map stay where they are.
- Click Drive to bring the car route back, and Transit again — it works both ways.
- Click Open route: Route to work shows the transit atlas and a stop ribbon, 8:30 Birch House → 8:34 Linden → 8:46 Museum → 8:48 Work.
- Click Museum on the ribbon: the row and its pin on the map light up in the same mint, and Exit B · Gallery Street with the last 2 min walk opens under it. Click it again to close.
- Click Save Birch House: Saved opens with Birch House on top — its rent and 18 min to work side by side, and how much faster it is than your next pick — with the three homes you saved before below it. The Saved count goes from 3 to 4, and the flat stays saved as you move around the app.
- Click Replay demo to start over: Drive, nothing saved, nothing picked.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `transit/index.html`, or copy the three files from `transit/` into your project.

## License

MIT
