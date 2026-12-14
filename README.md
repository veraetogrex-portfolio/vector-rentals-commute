# VECTOR Rentals — Commute

**A rental search app with a commute check. Switch Drive to Transit and the route redraws: 28 min becomes 18.**

![VECTOR Rentals — Commute preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-rentals-commute](https://veraetogrex-portfolio.github.io/vector-rentals-commute/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-rentals-commute/mockup/vector-rentals-commute.html)

A rental search app on frosted daylight glass: a saved search with filters, eight rentals as a list beside a map where a hover lights each price, and a listing page whose Commute to Work card switches Drive and Transit — the route redraws between the same two points, metro stations appear and the minutes change; leaving the page closes the route preview. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The app opens on Explore for Mina Park, Sun, Dec 6 · 9:40: the saved search Linden · 1 bed · Up to $1,800 with its filters, a map of Linden with eight rentals, the three newest listings (Birch House · $1,640/mo first), rent in Linden over six months, alerts and saved homes.
- Click View 8 rentals: Results opens under Explore (breadcrumbs Explore / Results) — eight rentals as a list beside a map of prices, with a work pin at Market Square.
- Hover a row: its price lights up on the map and moves on top of its neighbours. Hover a price on the map and its row lights up.
- Click Birch House (the row, its price on the map or its listing on Explore): the flat opens with its gallery, $1,640/mo, 1 bed · 54 m², and Commute to Work on Drive — a grey route along Birch Lane and Harbor Road, 28 min, arriving 8:58 AM for a weekday 8:30 AM start.
- Click Transit: the grey route fades, a dotted walk leads to Linden station, the metro line draws across the river to Museum and a last dotted walk reaches Market Square. Both stations appear as the line reaches them, 28 turns into 18 min and the arrival into 8:48 AM. The ends of the route and the map stay where they are; Drive keeps its 28 min.
- Click Drive to bring the car route back, and Transit again — it works both ways.
- The route preview is not saved. Leaving the flat — Explore, a breadcrumb — closes it, and the next visit opens on Drive again.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `index.html`, or copy the three files into your project.

## All VECTOR Rentals screens

One app, one repo. Each folder is a working copy of the app with one of its flows: open it on its own or copy its three files.

| Feature | Live demo | Code |
|---|---|---|
| Commute on daylight glass: Explore, eight rentals on a map, a listing whose Commute to Work card switches Drive and Transit | [vector-rentals-commute](https://veraetogrex-portfolio.github.io/vector-rentals-commute/) | [repo root](./) |
| Commute, transit: a dark city map leads the listing — Drive to Transit redraws the route between the same two pins, 28 min becomes 18; a stop ribbon with Museum Exit B; Saved leads with the flat, its rent and minutes to work | [vector-rentals-commute/transit](https://veraetogrex-portfolio.github.io/vector-rentals-commute/transit/) | [`transit/`](transit/) |

## License

MIT
