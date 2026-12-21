/*
 * Trip data. Everything on the page is built from this file.
 *
 * Times are hours on a 24h clock (13.5 = 1:30 PM).
 * A stop with `when` only shows when the trip's choices match it,
 * so the same stop can appear twice with different times.
 * `place` puts the stop on the little map (see PLACES).
 * `approx: true` shows the time with a "~".
 *
 * `leg: true` marks getting-there moments (leave, drive, home). They show as
 * small lines in the overview; every other stop is a numbered activity.
 *
 * Photos: each numbered activity shows images/<photo or place>.jpg
 * (e.g. images/fontanella.jpg, images/baker.jpg). Until the file exists a
 * "photo coming soon" placeholder shows.
 */

window.TRIP = {
  from: 'Shane & Emma',
  home: 'mv',
  // how many photos each stop has: images/<key>-1.jpg, -2.jpg, ...
  // stops not listed here show no photo
  photos: {
    fontanella: 2, vinetrail: 2, landsend: 3, baker: 2, parade: 2,
    alta: 3, sausalito: 1, 'sausalito-dinner': 1, tv: 3
  },

  places: {
    mv:         { name: 'Mountain View',            ll: [37.3861, -122.0839] },
    fontanella: { name: 'Fontanella Family Winery', ll: [38.3185, -122.3528] },
    sf_stop:    { name: 'San Francisco',            ll: [37.7955, -122.4340] },
    calistoga:  { name: 'Calistoga',                ll: [38.5788, -122.5797] },
    vinetrail:  { name: 'Vineyard trail',           ll: [38.5560, -122.5470] },
    landsend:   { name: 'Lands End',                ll: [37.7804, -122.5115] },
    ggp:        { name: 'Golden Gate Park',         ll: [37.7694, -122.4862] },
    fillmore:   { name: 'Fillmore Street',          ll: [37.7880, -122.4337] },
    teagarden:  { name: 'Japanese Tea Garden',      ll: [37.7702, -122.4703] },
    deyoung:    { name: 'de Young tower',           ll: [37.7715, -122.4686] },
    baker:      { name: 'Baker Beach',              ll: [37.7936, -122.4837] },
    parade:     { name: 'Presidio Main Parade Ground', ll: [37.8003, -122.4565] },
    dalida:     { name: 'Dalida',                   ll: [37.8012, -122.4580] },
    chestnut:   { name: 'Chestnut & Union',         ll: [37.8000, -122.4370] },
    marinabar:  { name: 'Marina bars',              ll: [37.7984, -122.4357] },
    tv:         { name: 'Tennessee Valley',         ll: [37.8606, -122.5363] },
    blacksand:  { name: 'Black Sand Beach',         ll: [37.8268, -122.5070] },
    millvalley: { name: 'Mill Valley',              ll: [37.9060, -122.5450] },
    hayes:      { name: 'Hayes Valley',             ll: [37.7765, -122.4245] },
    mission:    { name: 'The Mission',              ll: [37.7599, -122.4148] },
    alta:       { name: 'Alta Trail',               ll: [37.8655, -122.4990] },
    sausalito:  { name: 'Sausalito',                ll: [37.8591, -122.4853] },
  },

  plans: [
    {
      id: 'a',
      name: 'Napa',
      vibe: 'One of Shane and Emma’s top days',
      tags: ['Wait for Shane?'],
      color: '#9c2f6a',
      pitch: 'Wine country. Wine tasting at an amazing winery that Emma and I loved, super quaint and family run. Then on to Calistoga, a beautiful small town at the end of the valley, for lunch, and an afternoon bike ride through the vineyards. This was one of Emma and I’s favorite days.',
      options: [
        { key: 'route', label: 'On the way up', hint: 'If you don’t want to stop at Fontanella for wine tasting, you can stop in SF for lunch instead.', choices: [
          { v: 'winery', label: 'Fontanella tasting' },
          { v: 'sf', label: 'Lunch in SF instead' },
        ] },
      ],
      schedule: [
        { leg: true, t: 8.5,  what: 'Breakfast in Mountain View', text: 'Fuel up first. It’s a long, good day.' },
        { leg: true, t: 9.5,  what: 'Hit the road north', text: 'About two hours up to Napa.' },
        { t: 11.5, when: { route: 'winery' }, place: 'fontanella', what: 'Tasting at Fontanella',
          text: 'A small family winery up in the Mount Veeder hills. We went and loved it: relaxed, personal, really reasonable, and so pretty.' },
        { t: 11.5, approx: true, when: { route: 'sf' }, place: 'sf_stop', what: 'Lunch in San Francisco',
          text: 'Lots of spots to stop for lunch and walk around on a nice street, then keep heading north.' },
        { t: 13.5, when: { route: 'winery' }, place: 'calistoga', what: 'Lunch in Calistoga',
          text: 'A pretty small hot-springs town at the end of the valley. Grab lunch on the main street.' },
        { t: 13.5, when: { route: 'sf' }, place: 'calistoga', what: 'Calistoga',
          text: 'A pretty small hot-springs town at the end of the valley.' },
        { t: 14.5, key: true, place: 'vinetrail', what: 'Bike through the vineyards',
          text: 'Rent bikes at Calistoga Bike Shop and ride the bike trail that goes through the valley and the vineyards.' },
        { leg: true, t: 16.5, what: 'Bikes back as the light goes', text: 'Sunset’s around five, so we return them before dark.' },
        { leg: true, t: 19, approx: true, what: 'Home in Mountain View' },
      ],
      notes: [],
    },
    {
      id: 'b',
      name: 'Lands End & Baker Beach',
      vibe: 'Wait for Shane?',
      color: '#12708a',
      pitch: 'The most beautiful trail in the whole city, a coastal path above the cliffs over the ocean, with views of the Golden Gate. Then lunch in or near Golden Gate Park, or on Fillmore Street with some shopping, finishing the day with a sunset at Baker Beach.',
      options: [
        { key: 'lunch', label: 'Lunch', choices: [
          { v: 'picnic', label: 'Picnic in Golden Gate Park', note: 'Lots of restaurants near Golden Gate Park, so we can grab some food and walk in to eat it there.' },
          { v: 'fillmore', label: 'Fillmore Street', note: 'Great restaurants and lots of really nice stores to walk around and hang out.' },
        ] },
        { key: 'park', label: 'Afternoon in Golden Gate Park', toggle: true, default: true,
          hint: 'Skip it and we sleep in and start later.' },
      ],
      schedule: [
        { leg: true, t: 9.25,  approx: true, when: { park: true },  what: 'Leave Mountain View', text: 'About 50 minutes up to the Outer Richmond.' },
        { leg: true, t: 11.25, approx: true, when: { park: false }, what: 'Leave Mountain View', text: 'A slow morning, then about 50 minutes up to the Outer Richmond.' },
        { t: 10, when: { park: true },  key: true, place: 'landsend', what: 'Hike Lands End',
          text: 'The coastal trail hugs the cliffs past the ruins of the old Sutro Baths, with big views of the bridge and the ocean the whole way.' },
        { t: 12, when: { park: false }, key: true, place: 'landsend', what: 'Hike Lands End',
          text: 'The coastal trail hugs the cliffs past the ruins of the old Sutro Baths, with big views of the bridge and the ocean the whole way.' },
        { t: 12, when: { park: true,  lunch: 'picnic' }, place: 'ggp', what: 'Picnic in Golden Gate Park', text: 'Grab sandwiches nearby and find a sunny patch of lawn.' },
        { t: 14, when: { park: false, lunch: 'picnic' }, place: 'ggp', what: 'Late picnic in Golden Gate Park', text: 'Grab sandwiches nearby and find a sunny patch of lawn.' },
        { t: 12, when: { park: true,  lunch: 'fillmore' }, place: 'fillmore', what: 'Lunch on Fillmore Street', text: 'Lots of good spots in Pacific Heights, and great window shopping after.' },
        { t: 14, when: { park: false, lunch: 'fillmore' }, place: 'fillmore', what: 'Late lunch on Fillmore Street', text: 'Lots of good spots in Pacific Heights, and great window shopping after.' },
        { t: 13.5, approx: true, when: { park: true }, place: 'teagarden', what: 'Japanese Tea Garden',
          text: 'The oldest public Japanese garden in the country: koi ponds, a steep little drum bridge, and a pot of tea.' },
        { t: 16.5, key: true, place: 'baker', what: 'Sunset at Baker Beach',
          text: 'About 15 minutes from the park. The Golden Gate Bridge on one side, the sun dropping into the Pacific on the other.' },
        { leg: true, t: 18.25, approx: true, what: 'Home in Mountain View' },
      ],
      notes: [],
    },
    {
      id: 'c',
      name: 'Presidio & the Marina',
      vibe: 'Wait for Shane?',
      color: '#2f7d43',
      pitch: 'A big afternoon walk through the Presidio, an old army post turned into a stunning park, one of my favorite in the city. Then dinner, either in the park at Dalida, a fantastic Mediterranean restaurant, or in the Marina, which has lots of great streets and restaurants.',
      options: [
        { key: 'dinner', label: 'Dinner', choices: [
          { v: 'dalida', label: 'Dalida', note: 'One of the best restaurants in the city, fantastic Mediterranean food in the park.' },
          { v: 'marina', label: 'Chestnut / Union', note: 'Really fun streets in the Marina to walk up and down, with lots of great restaurants and bars.' },
        ] },
        { key: 'drinks', label: 'Drinks before or after dinner', toggle: true, default: false,
          hint: 'There are some really amazing bars in the area, including chill speakeasies, and an amazing jazz bar called Geelou.' },
      ],
      schedule: [
        { leg: true, t: 12.75, approx: true, what: 'Leave Mountain View', text: 'About 50 minutes up to the Presidio.' },
        { t: 13.5, key: true, place: 'parade', what: 'The big Presidio loop',
          text: 'Start and finish at the Main Parade Ground and loop out through the trees to lookouts over the bay and the bridge.',
          extra: 'About 10 km, 2.5 to 3.5 hours', link: 'https://www.alltrails.com/trail/us/california/presidio-loop-trail', linkText: 'See the trail on AllTrails' },
        { leg: true, t: 16.5, what: 'Back at the green before dark' },
        { t: 16.75, approx: true, when: { dinner: 'marina' }, place: 'chestnut', what: 'Wander Chestnut or Union', text: 'Browse the shops and cafés while the lights come on.' },
        { t: 18, when: { dinner: 'dalida' }, place: 'dalida', what: 'Dinner at Dalida',
          text: 'Eastern Mediterranean right in the Presidio, close to where we parked.' },
        { t: 18, when: { dinner: 'marina' }, place: 'chestnut', photo: 'marina-dinner', what: 'Dinner on Chestnut or Union',
          text: 'Two streets full of good restaurants. We can pick one as we go, or reserve ahead if we want.' },
        { t: 20, approx: true, when: { drinks: true }, place: 'marinabar', what: 'Drinks in the Marina',
          text: 'Geelou, Left Door Bar, or Balboa Cafe for its espresso martinis.' },
        { leg: true, t: 20.5, approx: true, when: { drinks: false }, what: 'Home in Mountain View' },
        { leg: true, t: 22.5, approx: true, when: { drinks: true },  what: 'Home in Mountain View' },
      ],
      notes: [],
    },
    {
      id: 'e',
      name: 'Sausalito',
      color: '#c8402a',
      pitch: 'A beautiful, chill hike in the mountains above Sausalito, looking down at the town and the bay. Not too hard, and we can do it one way or there and back. Then a wander around Sausalito and dinner by the water.',
      options: [],
      schedule: [
        { leg: true, t: 10.75, approx: true, what: 'Leave Mountain View', text: 'No alarm needed.' },
        { t: 11.5, place: 'sf_stop', photo: 'sf-lunch', what: 'Lunch in San Francisco', text: 'Lots of great streets and great places we can check out.' },
        { leg: true, t: 13, approx: true, what: 'Over the Golden Gate Bridge' },
        { t: 13.5, key: true, place: 'alta', what: 'Walk the Alta Trail',
          text: 'A wide, mellow path along the ridge above Sausalito, looking out over the bay and back to the city.' },
        { t: 15.5, approx: true, place: 'sausalito', what: 'Wander Sausalito', text: 'The waterfront, the little shops, and an ice cream if we want one.' },
        { t: 18, place: 'sausalito', photo: 'sausalito-dinner', what: 'Dinner by the water', text: 'Maybe Bar Bocce: pizza, a fire pit and a bocce court right on the beach.' },
        { leg: true, t: 20.25, approx: true, what: 'Home in Mountain View' },
      ],
      notes: [],
    },
    {
      id: 'd',
      name: 'Tennessee Valley hike',
      vibe: 'Hike day',
      color: '#b4570f',
      pitch: 'A hike in Marin, just across the Golden Gate. Lots of amazing options, with beautiful mountains by the coast overlooking the ocean, Mount Tam, and views of the Golden Gate and the city. No one route in mind, they’re all great, though it would be cool to end at Black Sand Beach.',
      options: [
        { key: 'mill', label: 'Food in Mill Valley after', toggle: true, default: true,
          hint: 'Mill Valley is a cute little mountain town at the base of Mount Tam, with some nice restaurants. Maybe a late lunch or early dinner after the hike.' },
      ],
      schedule: [
        { leg: true, t: 8.75, approx: true, what: 'Leave Mountain View', text: 'About an hour and a quarter, over the Golden Gate Bridge.' },
        { t: 10, key: true, place: 'tv', what: 'Hike Tennessee Valley',
          text: 'Route still to be decided. There are so many good ones, so check out AllTrails.',
          link: 'https://www.alltrails.com', linkText: 'Browse hikes on AllTrails' },
        { leg: true, t: 16, approx: true, what: 'Back at the car before dark' },
        { t: 16.5, approx: true, when: { mill: true }, place: 'millvalley', what: 'Late lunch or early dinner in Mill Valley', text: 'A cute little town at the foot of Mount Tam.' },
        { leg: true, t: 17.5, approx: true, when: { mill: false }, what: 'Home in Mountain View' },
        { leg: true, t: 19, approx: true, when: { mill: true },  what: 'Home in Mountain View' },
      ],
      notes: [],
    },
  ],

  treats: [
    { name: 'Fillmore & Pacific Heights', text: 'Shops and cafés along Fillmore, then up into the big houses of Pac Heights.' },
    { name: 'Union & Chestnut', text: 'The Marina’s two main streets. Easy to add to idea 3 before dinner.' },
  ],
};
