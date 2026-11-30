/* The types of place a citizen can add with "Tilføj et nyt sted". A type with
 * a `model` has a source and a data model of its own; the rest are
 * PointOfInterest, with the key as `category`. `osm` is the OpenStreetMap tag
 * the type matches, for when Enter takes the places in.
 *
 * shortcut: `popular` is chosen by hand; base it on how often each type is
 * added once there is data to count. */

window.PLACE_TYPES = (function () {
  "use strict";

  /* A type in the citizen's own words. */
  const OTHER = "other";

  const TYPES = [
    { key: "handicap_parking", label: "Handicapparkering", popular: true, model: "ParkingSpot", osm: "parking_space=disabled" },
    { key: "toilets", label: "Offentligt toilet", popular: true, model: "PublicToilet", osm: "amenity=toilets" },
    { key: "bench", label: "Bænk", popular: true, model: "Bench", osm: "amenity=bench" },
    { key: "drinking_water", label: "Drikkevand", osm: "amenity=drinking_water" },
    { key: "defibrillator", label: "Hjertestarter", osm: "emergency=defibrillator" },
    { key: "ramp", label: "Rampe", osm: "ramp=yes" },
    { key: "elevator", label: "Elevator", osm: "highway=elevator" },
    { key: "charging_station", label: "Ladestander", osm: "amenity=charging_station" },
    { key: "bicycle_parking", label: "Cykelparkering", osm: "amenity=bicycle_parking" },
    { key: "waste_basket", label: "Skraldespand", osm: "amenity=waste_basket" },
    { key: "playground", label: "Legeplads", osm: "leisure=playground" },
    { key: "dog_park", label: "Hundeskov", osm: "leisure=dog_park" },
    { key: "shelter", label: "Læskur", osm: "amenity=shelter" },
    { key: "hearing_loop", label: "Teleslynge", osm: "hearing_loop=yes" },
  ];

  function find(key) {
    return TYPES.find(function (type) {
      return type.key === key;
    });
  }

  /* What a place of this model is, in words: "Bænk", "Drikkevand", or
   * "Andet: Badebro" for a type in the citizen's own words. */
  function labelFor(model, properties) {
    if (model !== "PointOfInterest") {
      const type = TYPES.find(function (candidate) {
        return candidate.model === model;
      });

      return type ? type.label : model;
    }

    const key = [].concat(properties.category || [])[0];

    if (key === OTHER) {
      return "Andet: " + ((properties.additionalInformation || {}).otherType || "ikke beskrevet");
    }

    const type = find(key);

    return type ? type.label : key || "Andet";
  }

  return { types: TYPES, OTHER: OTHER, find: find, labelFor: labelFor };
})();
