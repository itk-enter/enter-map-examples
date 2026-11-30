/* Contributions for bidrag.html: the places of faciliteter.html — Enter's
 * merged handicap parking and merged toilets, and the benches — with
 * "Tilføj eller ret oplysninger" on each. `type` is the data model, which
 * "Tilføj et nyt sted" matches against place-types.js. "Andre steder" has no
 * snapshot: it holds the approved new places of the other types. */

window.ENTER_MAP = {
  showSource: true,
  plugins: [window.CONTRIBUTE.plugin],
  sources: [
    {
      kind: "merged-handicap-parking-spots",
      label: "Handicapparkering",
      url: "./data/merged-handicap-parking-spots.geojson",
      type: "ParkingSpot",
      colour: "#3661d8",
      glyph: window.PARKING_SPOT.glyph,
      describe: window.PARKING_SPOT.describe,
    },
    {
      kind: "merged-public-toilets",
      label: "Offentlige toiletter",
      url: "./data/merged-public-toilets.geojson",
      type: "PublicToilet",
      colour: "#6b3fa0",
      glyph: window.PUBLIC_TOILET.glyph,
      describe: window.PUBLIC_TOILET.describer(window.PUBLIC_TOILET.mergedFrom),
    },
    {
      kind: "osm-bench",
      label: "Bænke",
      url: "./data/osm-bench.geojson",
      type: "Bench",
      colour: "#7a4a1e",
      glyph: window.BENCH.glyph,
      describe: window.BENCH.describe,
    },
    {
      kind: "citizen-points-of-interest",
      label: "Andre steder",
      type: "PointOfInterest",
      colour: "#4a5a64",
      glyph: window.POINT_OF_INTEREST.glyph,
      describe: window.POINT_OF_INTEREST.describe,
    },
  ],
};
