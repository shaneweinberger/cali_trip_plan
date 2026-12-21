/*
 * Trip data. Everything on the page is built from this file,
 * so edit times, places and notes here.
 *
 * Times are hours on a 24h clock (13.5 = 1:30 PM).
 * A schedule item with `when` only shows when the plan's options match it.
 * `place` points at an entry in PLACES and puts the stop on the map.
 */

window.TRIP = {
  title: 'Bay Area, winter break',
  sunrise: 7.37, // ~7:22 AM in late December
  sunset: 16.95, // ~4:57 PM in late December
  home: 'mv',

  places: {
    mv:         { name: 'Mountain View',            ll: [37.3861, -122.0839] },
    fontanella: { name: 'Fontanella Family Winery', ll: [38.3185, -122.3528] },
    sf_stop:    { name: 'San Francisco',            ll: [37.7955, -122.4340] },
    calistoga:  { name: 'Calistoga',                ll: [38.5788, -122.5797] },
    vinetrail:  { name: 'Vineyard trail',           ll: [38.5560, -122.5470] },
    landsend:   { name: 'Lands End trailhead',      ll: [37.7804, -122.5115] },
    ggp:        { name: 'Golden Gate Park',         ll: [37.7694, -122.4862] },
    fillmore:   { name: 'Fillmore Street',          ll: [37.7880, -122.4337] },
    teagarden:  { name: 'Japanese Tea Garden',      ll: [37.7702, -122.4703] },
    deyoung:    { name: 'de Young tower',           ll: [37.7715, -122.4686] },
    baker:      { name: 'Baker Beach',              ll: [37.7936, -122.4837] },
    parade:     { name: 'Presidio Main Parade Ground', ll: [37.8003, -122.4565] },
    dalida:     { name: 'Dalida',                   ll: [37.8012, -122.4580] },
    chestnut:   { name: 'Chestnut & Union',         ll: [37.8000, -122.4370] },
    marinabar:  { name: 'Marina bars',              ll: [37.7984, -122.4357] },
    tv:         { name: 'Tennessee Valley trailhead', ll: [37.8606, -122.5363] },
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
      name: 'Napa day',
      region: 'Napa Valley',
      pace: 'Long day',
      color: '#a23b72', tint: '#fbe9f2',
      line: 'A tasting at the winery Shane and Emma loved, lunch in Calistoga, then bikes through the vines.',
      options: [
        { key: 'route', label: 'Morning stop', choices: [
          { v: 'winery', label: 'Fontanella' },
          { v: 'sf', label: 'Skip it, stop in SF' },
        ] },
      ],
      schedule: [
        { t: 8.5,  what: 'Breakfast in Mountain View', place: 'mv' },
        { t: 9.5,  what: 'Leave Mountain View, drive north' },
        { t: 11.5, what: 'Fontanella Winery tasting', note: 'Cheap, personal and just great. Shane and Emma\u2019s favorite.', place: 'fontanella', when: { route: 'winery' } },
        { t: 11,   what: 'Quick stop in San Francisco', note: 'Fillmore Street or a walk around the Marina, then on to Calistoga.', place: 'sf_stop', when: { route: 'sf' }, approx: true },
        { t: 13.5, what: 'Calistoga, lunch on the main street', place: 'calistoga' },
        { t: 14.5, what: 'Bikes out on the vineyard trail', note: 'Rent from the bike shop in Calistoga. Riding by 2:30 at the latest.', place: 'vinetrail', key: true },
        { t: 16.5, what: 'Bikes back before dark' },
        { t: 19,   what: 'Home around 7', place: 'mv' },
      ],
      notes: [
        { kind: 'tip', text: 'Go easy on the tasting before getting on the bikes.' },
      ],
      photos: [{ src: 'images/fontanella.jpg', caption: 'Shane & Emma at Fontanella' }],
    },
    {
      id: 'b',
      name: 'Lands End',
      region: 'San Francisco, west side',
      pace: 'Active',
      color: '#1f86a0', tint: '#e2f3f7',
      line: 'The coastal trail in the morning, lunch in the city, and the sun going down at Baker Beach.',
      options: [
        { key: 'lunch', label: 'Lunch', choices: [
          { v: 'picnic', label: 'Picnic in the park' },
          { v: 'fillmore', label: 'Fillmore Street' },
        ] },
        { key: 'park', label: 'Afternoon in the park', toggle: true, default: true },
      ],
      schedule: [
        { t: 10,   what: 'Hike the Lands End trail', place: 'landsend', key: true },
        { t: 12,   what: 'Picnic lunch in Golden Gate Park', note: 'Grab food nearby and carry it in.', place: 'ggp', when: { lunch: 'picnic' } },
        { t: 12,   what: 'Lunch on Fillmore Street', place: 'fillmore', when: { lunch: 'fillmore' } },
        { t: 13.5, what: 'Japanese Tea Garden', place: 'teagarden', when: { park: true }, approx: true },
        { t: 15,   what: 'Up the de Young tower', note: 'The observation floor is free.', place: 'deyoung', when: { park: true }, approx: true },
        { t: 16.5, what: 'Baker Beach for sunset', note: 'About 15 minutes from the park.', place: 'baker', key: true },
      ],
      notes: [
        { kind: 'tip', text: 'Save the Presidio for trip C; it gets its own afternoon.' },
      ],
    },
    {
      id: 'c',
      name: 'Presidio & the Marina',
      region: 'San Francisco, north side',
      pace: 'Easy afternoon',
      color: '#3d8f4f', tint: '#e6f4e7',
      line: 'A big loop through the Presidio, a wander down Chestnut or Union, then dinner and maybe a drink.',
      options: [
        { key: 'dinner', label: 'Dinner', choices: [
          { v: 'dalida', label: 'Dalida' },
          { v: 'marina', label: 'Chestnut / Union' },
        ] },
        { key: 'drinks', label: 'Drinks after', toggle: true, default: false },
      ],
      schedule: [
        { t: 13.5, what: 'Presidio loop from the main green', note: 'Starts and ends at the Main Parade Ground.', place: 'parade', key: true },
        { t: 16.5, what: 'Back at the green before dark' },
        { t: 17,   what: 'Wander Chestnut or Union', place: 'chestnut', approx: true },
        { t: 18,   what: 'Dinner at Dalida', note: 'Right in the Presidio, so no driving after the walk.', place: 'dalida', when: { dinner: 'dalida' } },
        { t: 18,   what: 'Dinner on Chestnut or Union', note: 'Plenty of choice on both streets.', place: 'chestnut', when: { dinner: 'marina' } },
        { t: 20,   what: 'Drinks in the Marina', note: 'Geelou, Left Door Bar, or Balboa Cafe for the espresso martinis.', place: 'marinabar', when: { drinks: true }, approx: true },
      ],
      notes: [
        { kind: 'list', title: 'Bar shortlist', items: ['Geelou', 'Left Door Bar', 'Balboa Cafe'] },
      ],
    },
    {
      id: 'd',
      name: 'Tennessee Valley',
      region: 'Marin Headlands',
      pace: 'Active',
      color: '#e0862a', tint: '#fdf0df',
      line: 'Any hike out of Tennessee Valley. The route is still open; a meal in Mill Valley after if people are up for it.',
      options: [
        { key: 'mill', label: 'Meal in Mill Valley', toggle: true, default: true },
      ],
      schedule: [
        { t: 10,   what: 'Start the hike', note: 'Route to be decided.', place: 'tv', key: true, approx: true },
        { t: 13,   what: 'Black Sand Beach, if the route allows', place: 'blacksand', approx: true },
        { t: 16,   what: 'Back at the car before dark', approx: true },
        { t: 17,   what: 'Food in Mill Valley', place: 'millvalley', when: { mill: true }, approx: true },
      ],
      notes: [
        { kind: 'idea', title: 'One route that worked before', text: 'Start at the Marin end of the Golden Gate Bridge, climb the hill by the highway, cut into Tennessee Valley for a loop, and finish at Black Sand Beach.' },
      ],
    },
    {
      id: 'e',
      name: 'The relaxed one',
      region: 'SF, Alta Trail & Sausalito',
      pace: 'Relaxed',
      color: '#e2573d', tint: '#fdeae4',
      line: 'Lunch somewhere local in the city, an easy walk on the Alta Trail, then Sausalito until dinner.',
      options: [
        { key: 'lunch', label: 'Lunch', choices: [
          { v: 'hayes', label: 'Hayes Valley' },
          { v: 'mission', label: 'The Mission' },
        ] },
      ],
      schedule: [
        { t: 11.5, what: 'Lunch in Hayes Valley', place: 'hayes', when: { lunch: 'hayes' } },
        { t: 11.5, what: 'Lunch in the Mission', place: 'mission', when: { lunch: 'mission' } },
        { t: 13,   what: 'Over the Golden Gate Bridge', approx: true },
        { t: 13.5, what: 'Walk the Alta Trail', note: 'Moved earlier; the houseboats are off the list.', place: 'alta', key: true },
        { t: 15.5, what: 'Wander Sausalito', place: 'sausalito', approx: true },
        { t: 18,   what: 'Dinner in Sausalito', note: 'Maybe Bar Bocce.', place: 'sausalito' },
      ],
      notes: [],
    },
  ],

  treats: [
    { name: 'Fillmore & Pacific Heights', art: 'shops', text: 'Shops and caf\u00e9s along Fillmore, then up into the big houses of Pacific Heights.', places: ['fillmore'] },
    { name: 'Union & Chestnut', art: 'marina', text: 'The Marina\u2019s two main streets. Easy to fold into trip C before dinner.', places: ['chestnut'] },
  ],
};
