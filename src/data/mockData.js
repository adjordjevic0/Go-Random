export const demoUser = {
  id: 'USR-1001',
  name: 'Maddie MacKenzie',
  email: 'maddie@example.com',
  password: 'Travel123',
};

export const destinations = {
  Rome: {
    country: 'Italy',
    dailyBudget: 95,
    highlights: ['Trastevere food walk', 'Colosseum early entrance', 'Villa Borghese picnic'],
    traps: ['Restaurants with photo menus near major monuments', 'Unlicensed taxi offers'],
  },
  Barcelona: {
    country: 'Spain',
    dailyBudget: 90,
    highlights: ['Gracia neighborhood walk', 'Park Güell morning visit', 'Local tapas market'],
    traps: ['Overpriced Las Ramblas restaurants', 'Peak-hour Sagrada Família queues'],
  },
  Belgrade: {
    country: 'Serbia',
    dailyBudget: 55,
    highlights: ['Kalemegdan sunset', 'Zemun riverside lunch', 'Skadarlija evening walk'],
    traps: ['Unclear taxi pricing from transit hubs', 'Tour-only restaurants with high markups'],
  },
  Lisbon: {
    country: 'Portugal',
    dailyBudget: 80,
    highlights: ['Alfama viewpoint walk', 'LX Factory afternoon', 'Belém pastry stop'],
    traps: ['Tourist tram queues at midday', 'Commission-driven souvenir shops'],
  },
};

export const bookingOptions = [
  { id: 'hotel-basic', type: 'Hotel', title: 'Comfort City Hotel', price: 210, note: '3 nights, central location' },
  { id: 'flight-economy', type: 'Flight', title: 'Economy Round Trip', price: 180, note: 'Flexible cabin bag included' },
  { id: 'transport-pass', type: 'Transport', title: 'Local Transit Pass', price: 28, note: '72-hour metro and bus access' },
];

export const preferences = ['Food', 'Culture', 'Nature', 'Nightlife', 'Museums', 'Family friendly', 'Low budget'];
