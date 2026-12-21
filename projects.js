/* Each row of artwork has a layout, followed by file names and descriptive captions.
   Images exported directly from Togrul Aliyev’s portfolio, 2020–2025. */
const logos = ['Starex','Mintree','Project X','Baku Dance Event','Süz’məli','BEAT Music','Mamo','Jiguli','Atelier 22','Döngə','Myaso BBQ & Beer','Goryachka & Co.'];
const series = (name, prefix, total, credit = '', style = 'social-grid') => ({
  heading: name, credit, style,
  items: Array.from({length:total}, (_,i) => [prefix+'-'+(i+1), name+' · '+(i+1)+' / '+total])
});
const projects = [
  {
    id:'mintree', name:'Mintree', type:'Brand identity', year:'2024', art:'mintree',
    alt:'A model wearing a white shirt with the green Mintree wordmark',
    intro:'A branching tree for an online plant shop, drawn to stay legible even at the size of an app icon.',
    story:'Mintree brings plant and seed sellers across Azerbaijan into one online shop. I paired a bright green tree with the heavy curves of Bricolage Grotesque, then carried the branches into a repeating pattern for print.',
    credits:[['Client','Mintree'],['Scope','Logo, typography, brand identity']],
    gallery:[
      {style:'wide',items:[['mintree-mark','Mintree wordmark and tree symbol']]},
      {style:'pair portrait',items:[['mintree-bag','The Mintree tote against a clipped hedge'],['mintree-fabric','Printed fabric bag on grass']]},
      {style:'wide',items:[['mintree-card','A folded card printed with the Mintree branch pattern']]},
      {style:'wide board',items:[['mintree-system','Typography, icon construction, palette and online shop']]},
      {style:'wide',items:[['mintree-web','The mobile shop and its plant categories']]}
    ]
  },
  {
    id:'goryachka', name:'Goryachka & Co.', type:'Brand identity', year:'2025', art:'goryachka',
    alt:'A black Goryachka wordmark bent into an oval on red',
    intro:'A flame takes the place of the letter O. The same sharp curves turn up on the gift cards, clothing and bags.',
    story:'The wordmark comes in two shapes. A condensed line of capitals sits on narrow surfaces. On larger pieces, the letters swell into a curve around the flame. Red, black and warm white tie the two together.',
    credits:[['Client','Goryachka & Co.'],['Scope','Logo, brand identity, merchandise']],
    gallery:[
      {style:'pair portrait',items:[['goryachka-chair','Printed stationery on a red chair'],['goryachka-shirt','Goryachka & Co. shirt with a graphic chair on the back']]},
      {style:'wide',items:[['goryachka-main','The horizontal wordmark with a flame in place of the O']]},
      {style:'pair pattern',items:[['goryachka-print','Repeated red pattern on warm white'],['goryachka-tote','Printed black tote with the restaurant slogan']]},
      {style:'wide board',items:[['goryachka-system','Gift cards, punctuation and the pattern system']]},
      {style:'wide',items:[['goryachka-tagline','Eat, drink and enjoy.']]}
    ]
  },
  {
    id:'baku-dance-event', name:'Baku Dance Event', type:'Brand identity', year:'2024', art:'bde',
    alt:'Baku Dance Event in an illuminated blue sign',
    intro:'An electric blue identity for Baku’s electronic music scene, from the smallest staff pass to the illuminated sign.',
    story:'I joined the rounded shapes of the b, d and e into a single mark. Electric blue, black and white carry through to the posters and staff passes, where DM Sans sits alongside illustrations by Solmaz Safarova.',
    credits:[['Client','Baku Dance Event'],['Agency','Artmood'],['Illustration','Solmaz Safarova']],
    gallery:[
      {style:'wide',items:[['bde-mark','The linked BDE initials and full wordmark']]},
      {style:'pair',items:[['bde-poster','The Jan Blomqvist event poster'],['bde-pass','Staff pass with illustrated symbols']]},
      {style:'wide',items:[['bde-pattern','Illustrations by Solmaz Safarova in blue, white and black']]},
      {style:'pair',items:[['bde-laptop','Baku Dance Event website on a laptop'],['bde-shirt','The BDE identity on a black T-shirt']]},
      {style:'wide',items:[['bde-mobile','The mobile website on a rock plinth']]},
      {style:'pair',items:[['bde-badge','BDE lanyard and event badge'],['bde-box','The linked initials on a white lightbox']]}
    ]
  },
  {
    id:'starex', name:'Starex', type:'Rebranding', year:'2021', art:'starex',
    alt:'A blue Starex delivery billboard with 3D trucks',
    intro:'A blue and orange star becomes a family of delivery icons for a parcel service in Azerbaijan.',
    story:'I kept the blue and orange of the original Starex logo and redrew the star with eight rounded strokes. Those strokes become arrows, a clock and other symbols that follow the parcel from order to delivery.',
    credits:[['Client','Starex.az'],['Agency','BEAT Group'],['3D illustrations','@deadpixels']],
    gallery:[
      {style:'wide',items:[['starex-compare','Starex before and after the redesign']]},
      {style:'pair',items:[['starex-tape','Rolls of printed packing tape'],['starex-box','Starex tape sealing a parcel']]},
      {style:'wide board',items:[['starex-system','Starex colours, icons and packaging']]},
      {style:'wide',items:[['starex-mark','The Starex wordmark in white, blue and orange']]},
      {style:'triplet',items:[['starex-truck','3D delivery truck'],['starex-map','Delivery destinations'],['starex-route','The parcel route']]},
      {style:'wide board',items:[['starex-type','Neometric type specimens and campaign artwork']]},
      {style:'wide',items:[['starex-facade','Wayfinding and storefront graphics']]}
    ]
  },
  {
    id:'baku-cafe', name:'Baku Café', type:'Print design', year:'2021', art:'baku-cafe',
    alt:'A green Baku Café menu in the sunlight on a wooden table',
    intro:'A printed menu in pale green, with a small visual key that works across three languages.',
    story:'I organised the breakfast menu and main courses into narrow columns with clear prices. A set of colour-coded symbols identifies vegan dishes, spicy food and alcohol in Azerbaijani, English and Russian.',
    credits:[['Client','BEAT Restaurants'],['Agency','BEAT Group'],['Scope','Menu design']],
    gallery:[
      {style:'wide',items:[['cafe-cover','Menu cover and binding']]},
      {style:'wide board',items:[['cafe-inside','Breakfast, soups, salads and snacks in the English menu']]},
      {style:'wide',items:[['cafe-menu','The open Baku Café menu']]}
    ]
  },
  {
    id:'burger-bros', name:'Burger Bros.', type:'Environmental graphics', year:'2021', art:'burger-bros',
    alt:'A red and a blue Burger Bros. arcade cabinet under neon light',
    intro:'Two arcade cabinets, one red and one blue, designed as a pair for Burger Bros.',
    story:'I brought the Burger Bros. lettering, fries and burger illustrations onto two arcade cabinets. The graphics wrap around the side panels and frame the screens, so the pair reads together from across the room.',
    credits:[['Client','BEAT Restaurants'],['Agency','BEAT Group'],['Scope','Arcade cabinet graphics']],
    gallery:[
      {style:'pair cabinets',items:[['burger-red','Red Burger Bros. arcade cabinet'],['burger-blue','Blue Burger Bros. arcade cabinet']]},
      {style:'wide',items:[['burger-neon','The neon Fight! sign above the arcade']]}
    ]
  },
  {
    id:'aghdam', name:'Aghdam', type:'Packaging concept', year:'2023', art:'aghdam',
    alt:'The proposed Aghdam White Portwein label on a dark bottle',
    intro:'A new label for Aghdam White Portwein, with redrawn lettering and a quieter version of the original landscape.',
    story:'I gave the Aghdam name more room by simplifying the border and redrawing the lettering. Solmaz Safarova’s new illustration keeps the vineyard and the building from the original label.',
    credits:[['Project','Independent concept'],['Scope','Label redesign'],['Illustration','Solmaz Safarova']],
    gallery:[
      {style:'wide',items:[['aghdam-labels','The original Aghdam label and the proposed redesign']]},
      {style:'pair bottles',items:[['aghdam-type','Aghdam lettering and grapes emblem'],['aghdam-lineup','The new label on three bottles']]}
    ]
  },
  {
    id:'social-media', name:'Social media', type:'Campaign design', year:'', art:'social',
    alt:'Colourful mobile campaign artwork for Appar!',
    intro:'Five social campaigns, from the bright characters of Appar! to the quieter colours of Baku Café’s DJ nights.',
    story:'For Appar!, I paired a cast of colourful characters with bold 3D lettering. For Baku Café, I used soft gradients and a fixed layout for the date and line-up, changing the photograph for each DJ night.',
    credits:[['Format','Posts and stories'],['Series','Appar!, BEAT Group, Baku Café, Paxlava Taxi, Yolüstü']],
    gallery:[
      series('Appar!','appar',8,'3D visuals by Orxan Babayev'),
      series('BEAT Group','beat',7,'Photography by Aydan Aliyeva'),
      series('Baku Café','baku',4,'','social-grid stories'),
      series('Paxlava Taxi','paxlava',8),
      series('Yolüstü','yolustu',8)
    ]
  },
  {
    id:'logotypes', name:'Logotypes', type:'Logo collection', year:'2020–2025', art:'logotypes',
    alt:'A sheet of logotypes printed in black on white paper',
    intro:'Twelve marks in black and white, followed by the same identities on clothing, signs, stationery and screens.',
    story:'The collection ranges from a hand-drawn glass for Jiguli to a monogram for BEAT Music. I’ve grouped the marks in black and white to show how the lettering and symbols work together.',
    credits:[['Scope','Symbols and wordmarks'],['Collection','12 identities']],
    gallery:[
      {style:'logo-grid',items:logos.map((name,i)=>['logo-'+(i+1),name])},
      {heading:'In use',style:'wide board',items:[['marks-1',logos.slice(0,4).join(', ')]]},
      {style:'wide board',items:[['marks-2',logos.slice(4,8).join(', ')]]},
      {style:'wide board',items:[['marks-3',logos.slice(8,12).join(', ')]]}
    ]
  }
];

// Reserve the correct layout before full-resolution artwork arrives.
const artworkSize = {
  "mintree-mark":[1921,1081],
  "mintree-bag":[875,1217],
  "mintree-fabric":[983,1229],
  "mintree-card":[2240,1261],
  "mintree-system":[2201,1159],
  "mintree-web":[2240,1202],
  "goryachka-chair":[888,1241],
  "goryachka-shirt":[938,1149],
  "goryachka-main":[1921,1081],
  "goryachka-print":[961,1620],
  "goryachka-tote":[2212,1475],
  "goryachka-system":[2201,1158],
  "goryachka-tagline":[1401,671],
  "bde-mark":[1921,1081],
  "bde-poster":[2000,1900],
  "bde-pass":[1138,1275],
  "bde-pattern":[1301,802],
  "bde-laptop":[1113,1113],
  "bde-shirt":[1477,2216],
  "bde-mobile":[2240,1515],
  "bde-badge":[983,912],
  "bde-box":[1066,909],
  "starex-compare":[1911,880],
  "starex-tape":[855,1050],
  "starex-box":[992,909],
  "starex-system":[2201,1159],
  "starex-mark":[1301,732],
  "starex-truck":[684,684],
  "starex-map":[809,809],
  "starex-route":[988,988],
  "starex-type":[2201,1159],
  "starex-facade":[2201,1004],
  "cafe-cover":[1781,1079],
  "cafe-inside":[2540,1556],
  "cafe-menu":[2052,1906],
  "burger-red":[2240,1419],
  "burger-blue":[2240,1419],
  "burger-neon":[1920,1080],
  "aghdam-labels":[2065,1043],
  "aghdam-type":[1600,901],
  "aghdam-lineup":[1581,1581],
  "appar-1":[729,911],
  "appar-2":[729,911],
  "appar-3":[729,911],
  "appar-4":[729,911],
  "appar-5":[729,911],
  "appar-6":[729,911],
  "appar-7":[729,911],
  "appar-8":[729,911],
  "beat-1":[875,911],
  "beat-2":[729,912],
  "beat-3":[729,911],
  "beat-4":[729,911],
  "beat-5":[729,1052],
  "beat-6":[729,729],
  "beat-7":[720,1039],
  "baku-1":[875,1556],
  "baku-2":[875,1556],
  "baku-3":[875,1556],
  "baku-4":[875,1556],
  "paxlava-1":[729,911],
  "paxlava-2":[729,911],
  "paxlava-3":[729,911],
  "paxlava-4":[729,911],
  "paxlava-5":[729,911],
  "paxlava-6":[729,911],
  "paxlava-7":[729,911],
  "paxlava-8":[729,911],
  "yolustu-1":[729,911],
  "yolustu-2":[729,911],
  "yolustu-3":[729,911],
  "yolustu-4":[729,911],
  "yolustu-5":[729,911],
  "yolustu-6":[729,911],
  "yolustu-7":[729,911],
  "yolustu-8":[729,911],
  "logo-1":[1000,556],
  "logo-2":[1000,556],
  "logo-3":[1000,556],
  "logo-4":[1000,556],
  "logo-5":[1000,556],
  "logo-6":[1000,556],
  "logo-7":[1000,556],
  "logo-8":[1000,556],
  "logo-9":[1000,556],
  "logo-10":[1000,556],
  "logo-11":[1000,556],
  "logo-12":[1000,556],
  "marks-1":[2240,1116],
  "marks-2":[2240,1116],
  "marks-3":[2240,1116]
};
