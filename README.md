# Bay Area, winter break

Five day trips around the Bay for the family. The home page shows a card per trip; tap one to open it as a slide with the itinerary, times, choices and a little map, then flip to the next (buttons, arrow keys or swipe). Each trip has its own link, e.g. `/#c`.

Plain HTML, CSS and JavaScript. No build step.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Edit the plans

Everything (times, places, notes, choices, photos) lives in `js/data.js`. Illustrations are in `js/art.js`.

## Add the Fontanella photo

Drop a photo at `images/fontanella.jpg` and it shows up on the Napa slide. To add photos to other trips, add a `photos: [{ src, caption }]` list to that trip in `js/data.js`. Missing photos are simply hidden.

## Deploy on Vercel

1. Import this repo at vercel.com/new.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy.

## Credits

Map: [Leaflet](https://leafletjs.com) (vendored in `vendor/leaflet`, BSD-2), map tiles © OpenStreetMap contributors (free, no API key).
