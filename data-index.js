// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  tool: { n: "Woodworking tools", count: 87, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] },
  saw: { n: "Saws", count: 57, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] },
  wood: { n: "Woods and timber", count: 91, min: 3, person: 0, f: ["From the tree", "Used for"] },
  joint: { n: "Woodworking joints", count: 23, min: 1, person: 0, f: ["Invented by", "Made from", "Used for"] },
  craft: { n: "Woodworking crafts and techniques", count: 29, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] }
};
