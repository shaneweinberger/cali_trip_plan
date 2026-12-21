# Bay Area, winter break

Five day trip ideas from Shane & Emma, built for phones like a story: an intro screen, then one screen per idea (pitch, choices that re-time the day, itinerary, little map) that you swipe or tap through, then a wrap-up. Each idea has its own link, e.g. `/#idea-c`.

Plain HTML, CSS and JavaScript. No build step.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Edit the plans

Everything (times, places, notes, choices, photos) lives in `js/data.js`. Illustrations are in `js/art.js`.

## Add your photos

Photos live in `images/` as `<stop>-1.jpg`, `<stop>-2.jpg`, … and the count for each stop is set in `photos` at the top of `js/data.js`. A stop with more than one photo becomes a swipeable gallery; a stop with none simply shows no photo. Stop names: `fontanella`, `sf_stop`, `calistoga`, `vinetrail`, `landsend`, `ggp`, `fillmore`, `teagarden`, `baker`, `parade`, `dalida`, `chestnut`, `marina-dinner`, `marinabar`, `sf-lunch`, `alta`, `sausalito`, `sausalito-dinner`, `tv`, `millvalley`. Keep each under ~500 KB so it loads fast on phones.

## Deploy on Vercel

1. Import this repo at vercel.com/new.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy.

## Credits

Map: [Leaflet](https://leafletjs.com) (vendored in `vendor/leaflet`, BSD-2), map tiles © OpenStreetMap contributors (free, no API key).
