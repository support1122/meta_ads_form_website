// The offer shown in the top bar. Prices are each region's cheapest plan on the main site.
// endsAt is a real deadline: the countdown is the same for every visitor and the
// price and timer disappear once it passes. Set a new date only for a new offer.
export const OFFER = {
  endsAt: '2026-12-31T23:59:59Z',
  plans: {
    us: { price: '$99', oldPrice: '$159' },
    'en-ca': { price: 'CA$239', oldPrice: 'CA$389' },
    'en-gb': { price: '£82', oldPrice: '£129' },
  },
}
