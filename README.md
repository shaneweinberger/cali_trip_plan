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

Every numbered stop gets a photo slot on its stop-by-stop card. Drop a JPEG at `images/<place>.jpg` and it shows up; until then a "photo coming soon" placeholder shows. Names: `fontanella`, `sf_stop`, `calistoga`, `vinetrail`, `landsend`, `ggp`, `fillmore`, `teagarden`, `deyoung`, `baker`, `parade`, `dalida`, `chestnut`, `marinabar`, `tv`, `blacksand`, `millvalley`, `hayes`, `mission`, `alta`, `sausalito`, `sausalito-dinner`, `marina-dinner` (e.g. `images/baker.jpg`). Keep each under ~500 KB so it loads fast on phones.

## Deploy on Vercel

1. Import this repo at vercel.com/new.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy.

## Credits

Map: [Leaflet](https://leafletjs.com) (vendored in `vendor/leaflet`, BSD-2), map tiles © OpenStreetMap contributors (free, no API key).
