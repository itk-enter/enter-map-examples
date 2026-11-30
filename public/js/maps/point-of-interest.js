/* Row and detail text for the PointOfInterest data model: places citizens add
 * that are not parking, toilets or benches, with their type in `category`
 * (see place-types.js). There is no source of them in Enter, so every one is
 * a citizen contribution. Load after place-types.js. */

window.POINT_OF_INTEREST = (function () {
  "use strict";

  const GLYPH = '<circle cx="12" cy="12" r="5"/>';

  function describe(props) {
    const type = window.PLACE_TYPES.labelFor("PointOfInterest", props);

    return {
      title: props.name || type,
      address: "",
      city: "",
      fact: type,
      facts: [
        { label: "Beskrivelse", value: props.description || "", attribute: "description" },
        { label: "Kilde", value: "Borgerbidrag", attribute: "seeAlso" },
      ],
      attributes: { title: "name", fact: "category" },
    };
  }

  /* What a citizen can add or correct. `attribute` is the property in the
   * PointOfInterest model. */
  const FIELDS = [
    { attribute: "name", label: "Navn", type: "text", hint: "Hvis stedet har et navn, fx Legepladsen i Mølleparken." },
    {
      attribute: "description",
      label: "Beskrivelse",
      type: "text",
      multiline: true,
      hint: "Fx hvor det er, og hvordan man kommer til det.",
    },
  ];

  return { glyph: GLYPH, describe: describe, fields: FIELDS };
})();
