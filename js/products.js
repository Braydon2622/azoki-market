/* The Azoki Market catalogue. Edit this file to change what the shop sells.

   WHAT IS FOR SALE
   - Two things: the vinyl figure, and the Coded Lens ASCII posters (No. 001 to 009).
   - Payment is Stripe Payment Links. `buy` lists one link per size, in the same order as
     options.Size (a product with one size has one link). The site sends buyers straight to the
     link and adds ?client_reference_id=<product>__<size> so each Stripe payment says which
     design and size was bought. Poster orders are then placed in Printify by hand.
   - A product with no links shows "coming soon".
   - Poster prices were costed on 2026-11-24 from Printify (Sensaria matte posters, US shipping
     included in the price). The figure is $9.99 plus flat US shipping, charged by Stripe.
   - signupTo is where newsletter sign-ups are emailed (through formsubmit.co).
*/
window.MARKET = {
  open: true,
  signupTo: 'hello@azokistudios.com',
  currency: '$',
  /* Stripe Payment Links: one for the figure, one per poster size (small, medium, large) */
  links: {
    figure: 'https://buy.stripe.com/bJecMZ8NS6BlaICftE4sE00',
    posterS: 'https://buy.stripe.com/28E00d8NS9NxbMG6X84sE01',
    posterM: 'https://buy.stripe.com/aFa5kx2pu4td8Au95g4sE02',
    posterL: 'https://buy.stripe.com/dRm6oBfcg6Bl8AugxI4sE03'
  },
  studios: 'https://azokistudios.com',
  codedLens: 'https://codedlens.com',
  categories: [
    { id: 'figures', name: 'Vinyl figure', note: 'Limited to 500, final stock' },
    { id: 'prints', name: 'ASCII posters', note: 'Old masters, retyped' }
  ],
  products: [
    {
      id: 'tangerine-figure', no: '000', name: 'The Tangerine Figure', cat: 'figures', type: 'figure', limited: true,
      photo: 'assets/fig-render.jpg', art: 'assets/fig-render.jpg', spin: 'assets/spin/', wall: '#efe9dd', price: 9.99, ship: 5.99,
      photos: [
        ['assets/fig-render.jpg', 'Studio'], ['assets/fig-front.jpg', 'Front'], ['assets/fig-three-quarter.jpg', 'Side'],
        ['assets/fig-back.jpg', 'Back'], ['assets/fig-fern.jpg', 'At home'], ['assets/fig-flowers.jpg', 'On a shelf']
      ],
      blurb: 'Green buzzcut, blond tee, wide jeans, chunky sneakers and a tangerine in his hand. A limited vinyl figure: only 500 were ever made, and these boxed ones are the last of them.',
      options: {},
      details: ['Vinyl figure, boxed', 'Limited edition: only 500 were ever made', 'Final stock', '$9.99 plus $5.99 shipping in the US']
    },
    {
      id: 'starry-print', no: '001', name: "Starry Night.exe", cat: 'prints', type: 'print', lens: true, land: true,
      art: 'assets/cl-starry.jpg', zoom: 'assets/cl-starry-zoom.jpg', wall: '#c9cfd8', price: 34, prices: [34, 44, 69],
      blurb: "Van Gogh's night sky, rebuilt one character at a time. From across the room it is the painting. Up close it is all letters.",
      options: { Size: ['16 x 12 in', '24 x 18 in', '32 x 24 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Van Gogh, 1889 (public domain)","Made with Coded Lens, in the Code Sea look"]
    },
    {
      id: 'scream-print', no: '002', name: "The Scream, Thermal", cat: 'prints', type: 'print', lens: true,
      art: 'assets/cl-scream.jpg', zoom: 'assets/cl-scream-zoom.jpg', wall: '#ddd0c2', price: 34, prices: [34, 44, 69],
      blurb: "The Scream as a heat camera would see it, every swirl of the sky typed out in symbols.",
      options: { Size: ['12 x 16 in', '18 x 24 in', '24 x 32 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Munch, 1893 (public domain)","Made with Coded Lens, in the Thermal look"]
    },
    {
      id: 'wave-print', no: '003', name: "The Great Wave, Blueprint", cat: 'prints', type: 'print', lens: true, land: true,
      art: 'assets/cl-wave.jpg', zoom: 'assets/cl-wave-zoom.jpg', wall: '#d3d9df', price: 34, prices: [34, 44, 69],
      blurb: "Hokusai's wave drawn like an engineering plan: white characters on blueprint blue.",
      options: { Size: ['16 x 12 in', '24 x 18 in', '32 x 24 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Hokusai, about 1831 (public domain)","Made with Coded Lens, in the Blueprint look"]
    },
    {
      id: 'shipwreck-print', no: '004', name: "The Shipwreck", cat: 'prints', type: 'print', lens: true, land: true,
      art: 'assets/cl-shipwreck.jpg', zoom: 'assets/cl-shipwreck-zoom.jpg', wall: '#d9cdc4', price: 34, prices: [34, 44, 69],
      blurb: "Turner's storm in thermal colours. The sea is hot, the sky is cold, and all of it is text.",
      options: { Size: ['16 x 12 in', '24 x 18 in', '32 x 24 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Turner, early 1800s (public domain)","Made with Coded Lens, in the Thermal look"]
    },
    {
      id: 'hat-print', no: '005', name: "Woman with a Hat, Vapor", cat: 'prints', type: 'print', lens: true,
      art: 'assets/cl-hat.jpg', zoom: 'assets/cl-hat-zoom.jpg', wall: '#dccfe0', price: 34, prices: [34, 44, 69],
      blurb: "Matisse's loudest portrait in pinks and teals, spelled out in characters.",
      options: { Size: ['12 x 16 in', '18 x 24 in', '24 x 32 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Matisse, 1905 (public domain)","Made with Coded Lens, in the Vaporwave look"]
    },
    {
      id: 'udnie-print', no: '006', name: "Udnie", cat: 'prints', type: 'print', lens: true,
      art: 'assets/cl-udnie.jpg', zoom: 'assets/cl-udnie-zoom.jpg', wall: '#cdd6d4', price: 34, prices: [34, 44, 69],
      blurb: "Picabia's abstract dance, broken into planes of glowing letters.",
      options: { Size: ['12 x 16 in', '18 x 24 in', '24 x 32 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Picabia, 1913 (public domain)","Made with Coded Lens, in the Code Sea look"]
    },
    {
      id: 'launch-print', no: '007', name: "Launch Day", cat: 'prints', type: 'print', lens: true,
      art: 'assets/cl-launch.jpg', zoom: 'assets/cl-launch-zoom.jpg', wall: '#d6cfc6', price: 34, prices: [34, 44, 69],
      blurb: "A rocket leaving the pad, the exhaust plume written in the hottest characters on the page.",
      options: { Size: ['12 x 16 in', '18 x 24 in', '24 x 32 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After SpaceX launch photo (public domain)","Made with Coded Lens, in the Thermal look"]
    },
    {
      id: 'deepfield-print', no: '008', name: "Deep Field", cat: 'prints', type: 'print', lens: true, land: true,
      art: 'assets/cl-deepfield.jpg', zoom: 'assets/cl-deepfield-zoom.jpg', wall: '#c8ccd9', price: 34, prices: [34, 44, 69],
      blurb: "Thousands of galaxies from the Hubble Deep Field, each one a few characters of light.",
      options: { Size: ['16 x 12 in', '24 x 18 in', '32 x 24 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","After Hubble, NASA (public domain)","Made with Coded Lens, in the Code Sea look"]
    },
    {
      id: 'jelly-print', no: '009', name: "Code Sea Jellyfish", cat: 'prints', type: 'print', lens: true,
      art: 'assets/cl-jelly.jpg', zoom: 'assets/cl-jelly-zoom.jpg', wall: '#c5cfd6', price: 34, prices: [34, 44, 69],
      blurb: "Jellyfish rising through dark water, drawn entirely in text. Original Azoki art from the world of Code Sea.",
      options: { Size: ['12 x 16 in', '18 x 24 in', '24 x 32 in'] },
      details: ["Art print on museum-grade matte paper","Frame not included","Free shipping in the US","Every mark in the picture is a letter, number or symbol","Original Azoki art","Made with Coded Lens, in the Sea Night look"]
    }
  ]
};
