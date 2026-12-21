# Bay Area, winter break

A static trip-plan site: five day plans around the Bay, an interactive map, daylight timelines, and a "My days" picker you can share with the group.

Plain HTML, CSS and JavaScript. No build step.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Edit the plans

Everything (times, places, notes, choices) lives in `js/data.js`.

## Add the Fontanella photo

Drop a photo at `images/fontanella.jpg`. Until then the page shows a placeholder.

## Deploy on Vercel

1. Import this repo at vercel.com/new.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy.

## Credits

Map: [Leaflet](https://leafletjs.com) (vendored in `vendor/leaflet`, BSD-2), tiles © OpenStreetMap contributors © CARTO.
