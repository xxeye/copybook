// English names for the data buttons (same order as presets in works.js; the first one is always the original data).
window.PRESETS_EN = {
  wind: ['Snapshot', 'Fan at full speed, hot day', 'Quiet and cold'],
  weave: ['Snapshot', 'Full fan, no to-dos', 'Quota running low'],
  reroute: ['Snapshot', 'Memory tight', 'Too many to-dos'],
  trace: ['Snapshot', 'Overheating', 'Cool'],
  culture: ['Snapshot', 'Both tanks full', 'Left full, right empty'],
  growth: ['Snapshot', 'Little sleep, long walk', 'Well slept'],
  frost: ['Snapshot', 'Too many errors', 'Too many to-dos'],
  roots: ['Snapshot', 'Too many to-dos', 'Nearly cleared'],
  waves: ['Snapshot', 'Plenty of quota', 'Almost used up'],
  caustics: ['Snapshot', 'Hot and loud', 'Cool and quiet'],
  territory: ['Snapshot', 'Too many to-dos', 'Little of everything'],
  seeds: ['Snapshot', 'Few steps, good sleep', 'Many steps, poor sleep'],
  sediment: ['Snapshot', 'An uneven week'],
  fold: ['Snapshot', 'Short sleep, out two hours later'],
  breadth: ['Snapshot', 'An uneven week'],
  saddle: ['Snapshot', 'Cold day, hot machine', 'Nearly equal'],
  spine: ['One week', 'Busy and idle days in turn', 'Every day the same'],
  lead: ['Snapshot', 'Cold day, hot machine', 'Nearly equal'],
  cut: ['Snapshot', 'Inbox read', 'A tall pile', 'Only a few'],
  stroke: ['Snapshot', 'Short sleep, home all day', 'Well slept, out all day'],
  cast: ['Snapshot', 'Walked all day', 'Hardly went out'],
  cancel: ['Snapshot', 'Few to-dos, many reminders', 'No to-dos'],
  tide: ['Snapshot', 'Sleep swings', 'Temperature swings'],
  blocks: ['Snapshot', 'Mail everywhere', 'Hardly any mail'],
  type: ['Snapshot', 'More than the stick holds', 'Empty stick'],
  press: ['Snapshot', 'Hot, inbox overflowing', 'Freezing, all read'],
  dispatch: ['Snapshot', 'Inbox overflowing', 'All read'],
  salt: ['Series A', 'Same total, another order', 'Even strikes'],
  sandpile: ['Snapshot', 'About half the sand', 'Gap further away'],
  facets: ['Snapshot', 'Reversed', 'Small to large'],
  links: ['Snapshot', 'Reversed', 'Small to large'],
  arm: ['Snapshot', 'Less every day', 'More steps every day'],
  seam: ['Snapshot', 'Small to large', 'Large and small in turn'],
};
// English process notes. Works without an entry still show the Chinese notes.
window.NOTES_EN = {
  spine: {
    tried: 'Signed distance shapes build each bone: body, arch, spine and side processes. The square root of the depth, blurred, gives a height map lit from the upper left. The shading is cross-hatched like a copperplate, and the lines bend with the surface.',
    seen: 'Engraving only along the edges looked like a cut-out. The distance field of a boxy vertebra folds into an X along its diagonals, and the blurred height map smoothed that out. A solid arch turned into a lump, and one with too small a hole looked like a bird’s eye.',
    src: 'Remade from GPT 22, “Digital Specimen Slices”. Claude version, stopped at the limit of nine. The artist chose v8, where the day with most steps leads and one thin line threads the seven bones.'
  },
  saddle: {
    tried: 'Two Gaussian heat sources stand as two mountains. They are drawn in banded hachures after Eduard Imhof: each stroke runs downhill from one isotherm to the next, and light from the upper left makes the shaded side denser.',
    seen: 'Isotherms alone were a physics diagram, and scattered short strokes looked like noise. One stroke per band, with the thin isotherms hidden, finally gave it the feel of an engraved map.',
    src: 'Remade from GPT 04, “Place Names of Heat”. Claude version, final v9.'
  },
  lead: {
    tried: 'Two blocks turn about their vertical axes in perspective. The angle between each face and the light sets how dense its lines are, and the faces turned away are solid black. The mirrored numerals are fitted onto the tops.',
    seen: 'Side by side, the two blocks were a 3D bar chart. Staggering them, looking down from above and filling the dark faces made them a still life. The subject itself still leans towards a diagram, and the blind score never rose far.',
    src: 'Remade from GPT 24, “Lead Blocks of Heat”. Claude made five versions; v3 is final.'
  },
  cut: {
    tried: 'The cuts are spread over the whole sheet by best-candidate sampling, so none of them cross, and their size depends on how many letters there are. Time runs from lower left to upper right. An open cut is black, with a lip curling back on its right side, a soft shadow and a faint dip in the paper around it.',
    seen: 'White cuts on black paper looked like stickers; black cuts in mid-grey paper looked cut. Set in a grid, they became a table. The sheet needs one cut in the lead with space around it, and the cuts close to it have to be thinner.',
    src: 'Remade from GPT 01, “The Unread Cut”, with Lucio Fontana’s slashed canvases in mind. Claude version, final v9.'
  },
  stroke: {
    tried: 'Eighty bristles each follow their own noise, with ink in six strengths. Every bristle changes strength at a slightly different place, so the changes never line up into vertical bars. Some of the dry-brush gaps break bristle by bristle, others break a whole bundle at once. The end of the stroke lifts and splits into fine threads.',
    seen: 'When the changes lined up, the stroke showed vertical faults, and an even grey tail did not look like a dry brush. A start that swelled too evenly looked made by a machine.',
    src: 'Remade from GPT 06, “Voices Giving Way”. Claude version, final v7.'
  },
  cast: {
    tried: 'Walking is three random walks that keep circling back; the ride scatters its points along a slanted arc. Only short distances are joined. Any group of three points or more is cast as a solid block with rounded corners, and a white groove marks where two groups first met. Blocks and loose points share one distance field, with every fifth contour drawn heavier.',
    seen: 'Black blocks alone left the page too empty. When each block had its own rings, the rings ran over one another; a shared distance field melted them into one terrain. Fine texture inside the blocks blurs on e-paper.',
    src: 'Remade from GPT 20, “Weights That Never Closed In”, with Rachel Whiteread’s casts and Kruskal’s shortest edges in mind. Claude version, final v9.'
  },
  cancel: {
    tried: 'Both layers follow Rule 90, where a cell is filled when its two upper neighbours differ, and each grows from a single point into a Sierpinski triangle. Height is the square root of the count. The reminders start two cells away from a corner of the large triangle, so the layers overlap only in part. The lower edge fades out.',
    seen: 'Many seeds grew into even noise with no subject. When the two layers matched exactly, the pale one disappeared, and so did the cancelling.',
    src: 'Remade from GPT 17, “Inside the Cancellation”. Claude version, final v9.'
  },
  tide: {
    tried: 'A Fourier transform of each set of seven numbers, kept to the third harmonic, gives a smooth repeating curve. The curve itself is not drawn. It pushes the spacing of the lines instead, in a way that never lets them cross, and lines that are squeezed together are drawn thicker, like cuts in a woodblock. The pattern runs past the frame and fades at the top and bottom.',
    seen: 'Simply moving lines up and down gave too little contrast in density. White seams, no frame and wave crests all read as exercises or creases to the blind judge, so it went back to the plainest field of lines, edge to edge.',
    src: 'Remade from GPT 14, “Seven Days of White Seams”, with Vija Celmins’s woodcut seas in mind. Claude version, final v8.'
  },
  blocks: {
    tried: 'A jittered grid becomes a Voronoi map, and each lot shrinks a little so the gaps read as lanes. Two slanted avenues cut the lots clean, with smaller lots packed along them. Mail fills the lots nearest the avenues, using only whole ones. Unread lots slide halfway into the nearest avenue, never far enough to hit the other side.',
    seen: 'Filling mail outward from the middle made one lump, and nobody could tell which lots had moved. Grey lots and grey empty land did not help either. The plain black and white version stayed.',
    src: 'Remade from GPT 19, “Addresses Lent to Events”. Claude version, final v4.'
  },
  type: {
    tried: 'Reminders take their two slots first, then to-dos fill the rest from left to right. Past 48, the caption simply says that only 48 fit. The stick is seen from above at an angle, so each sort shows its top and its side, and one white nick runs across the whole line.',
    seen: 'Seen straight on, equal black bars always looked like a barcode, and uneven widths looked even more like one. Tilting the view to show the tops finally made them read as metal type. A thicker stick and a different face on every sort both made it worse.',
    src: 'Remade from GPT 02, “Type That Gives Way”. Claude version, final v9.'
  },
  press: {
    tried: 'The headline is as long as the temperature divided by 40, as a share of the page width; a thin rule runs from its end to the margin. Three columns of text are word blocks of mixed lengths, with short last lines and a blank line after each paragraph. Black bridges in one column stay at least four lines apart.',
    seen: 'Cutting the headline into letters, breaking it over two lines or spacing it out made it look more like a newspaper but weaker as a picture. One solid bar stayed.',
    src: 'Remade from GPT 23, “Banqiao Morning Edition”. Claude version, final v3.'
  },
  dispatch: {
    tried: 'Each letter is one line. All of them enter evenly spaced through the same gate on the left and part in the middle: unread ones rise as heavy black lines, read ones sink as thin grey lines, and the two groups pass through each other. They leave in batches whose sizes differ by one at most, with a small gap between batches.',
    seen: 'Splitting a letter into eight fine strands produced moiré. Arriving in batches, or leaving in fours with stray lines left over, was weaker. Even batches at the exit held best.',
    src: 'Remade from GPT 18, “Mail in Warp and Weft”. Claude version, final v6.'
  },
  salt: {
    tried: 'Every strike updates the weights of four vibration modes, using the memory rule from the GPT version, and the order of the strikes decides how far each mode is turned. Salt settles where the plate hardly moves: thin lines where the motion changes fast, wide drifts where it changes slowly. Earlier strikes leave faint traces. Eight marks outside the rim show the angle and force of each strike, in the same order as the list on the left.',
    seen: 'A square plate always looked like a physics demonstration. A round one, turned by the order of the strikes, gave the picture a subject. The marks and numbers needed a cleared white ground, or the salt thrown off the plate buried them.',
    src: 'Remade from GPT web-salt, “Where It Stops, a Pattern”. Claude version, final v5.'
  },
  sandpile: {
    tried: 'A sandpile model: 150,000 grains fall in the middle, and any cell holding four gives one to each neighbour. The slanted gap at the upper right takes grains and returns none. Only the solid areas of three and the outer cells of two are drawn; the rest stays white. The web version pours in batches, so you can watch the pile grow and lose a bite to the gap. The batches do not change the result: it ends exactly as the e-paper version does. Tap to pour again.',
    seen: 'The scattered dots in the centre were the hard part. Coarser, print-like blocks wiped out the crisp outer ridges, so it went back to cell by cell, with only the stray inner dots removed.',
    src: 'Remade from GPT web-sandpile-sink, “The Remainder Falls into the Gap”. Claude version, final v9.'
  },
  facets: {
    tried: 'Each reading casts a box against the same corner, just large enough to add that reading to the volume. The total volume therefore equals the sum, whatever the order; which way each box grows depends on the running total. The e-paper version uses only three kinds of face, white, vertical lines and solid black, with sparse horizontal lines for shadow. On the web the boxes are cast one by one while the sun moves slowly. Tap to cast them in another order.',
    seen: 'Readings printed on the tops turned the e-paper version back into a chart; without them it looks like a building. Shadows on the walls broke up the engraved lines, so they went too. The web version has colour to keep things apart, so it keeps both.',
    src: 'Remade from GPT web-lozenges, “Equal Amount, Another Face”. Claude version, final v4.'
  },
  links: {
    tried: 'Every point on a sphere matches a circle in space, and two different points give two circles that link but never meet (the Hopf fibration). The eight readings share the equator of that sphere, each taking a disc whose size sets the thickness of its ring. The e-paper version is engraved with lines across each ring; where a ring thickens, a new line grows between two others. On the web the rings drift slowly past one another. Tap, and they thin out, change places and grow back.',
    seen: 'With the same engraving front and back, the middle turned into a black tangle. Finer, denser lines turned the rings behind into an even mid-grey, and the bold lines in front stood out.',
    src: 'Remade from GPT web-hopf-sheets, “The Lines Never Crossed”. Claude version, final v6.'
  },
  arm: {
    tried: 'Four bars are joined in a ring. The shortest can turn all the way round, and it carries another bar with it. The seven pens are clamped to that second bar: sleep sets how far along it, steps set how far out from it. Where an odd number of loops overlap the paper is black, and where an even number overlap it turns white again. Those white cells stay dark grey inside the loop of the day with most steps, and light grey inside the loop of the day with least sleep. The web version shows the arm turning all the time. Tap, and the seven pens close into one and spread again.',
    seen: 'With the wrong bar lengths the seven loops were nearly the same, like one loop traced seven times. The present lengths were picked from dozens of random thumbnails. The big circle used to be cut off at the corner; letting it leave only through the top edge, with its left side in line with the large number, settled the page.',
    src: 'Remade from GPT web-linkage-hinge, “Hinged, Not Yet a Body”. Claude version, final v5.'
  },
  seam: {
    tried: 'The plate has a fixed length, and every reading gets an equal stretch of it. The bottom edge bends in the given order and the top edge in reverse, so the two do not line up and the wall twists. The whole plate keeps bending until its two ends are one doorway apart; the order decides the angle at which that happens. In the e-paper version every engraved line follows the wall and is perfectly straight. Tap the web version and the plate relaxes into an even arc, then bends again in a new order.',
    seen: 'At first the total bend was fixed, and about one order in ten made the ends collide, which contradicted the title. Stopping just before they touch leaves a doorway for every order, and the final angle becomes something you can read.',
    src: 'Remade from GPT web-bending-seam, “The Seam Still Keeps Its Distance”. Claude version, final v3.'
  },
};
