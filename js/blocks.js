// blocks.js
// Curated palette of solid, buildable Minecraft blocks with a representative
// average color for each. Colors are approximate map/average tones — good
// enough to match a photo and produce a sensible build legend.
//
// Each block: { id, name, group, rgb:[r,g,b] }
// `group` drives the palette selector in the UI.

export const BLOCKS = [
  // ---- Concrete (vivid, best all-round for photos) ----
  { id: 'white_concrete',      name: 'White Concrete',      group: 'concrete', rgb: [207, 213, 214] },
  { id: 'light_gray_concrete', name: 'Light Gray Concrete', group: 'concrete', rgb: [125, 125, 115] },
  { id: 'gray_concrete',       name: 'Gray Concrete',       group: 'concrete', rgb: [ 55,  58,  62] },
  { id: 'black_concrete',      name: 'Black Concrete',      group: 'concrete', rgb: [  8,  10,  15] },
  { id: 'red_concrete',        name: 'Red Concrete',        group: 'concrete', rgb: [142,  33,  33] },
  { id: 'orange_concrete',     name: 'Orange Concrete',     group: 'concrete', rgb: [224,  97,   0] },
  { id: 'yellow_concrete',     name: 'Yellow Concrete',     group: 'concrete', rgb: [240, 175,  21] },
  { id: 'lime_concrete',       name: 'Lime Concrete',       group: 'concrete', rgb: [ 94, 169,  24] },
  { id: 'green_concrete',      name: 'Green Concrete',      group: 'concrete', rgb: [ 73,  91,  36] },
  { id: 'cyan_concrete',       name: 'Cyan Concrete',       group: 'concrete', rgb: [ 21, 119, 136] },
  { id: 'light_blue_concrete', name: 'Light Blue Concrete', group: 'concrete', rgb: [ 36, 137, 199] },
  { id: 'blue_concrete',       name: 'Blue Concrete',       group: 'concrete', rgb: [ 45,  47, 143] },
  { id: 'purple_concrete',     name: 'Purple Concrete',     group: 'concrete', rgb: [100,  32, 156] },
  { id: 'magenta_concrete',    name: 'Magenta Concrete',    group: 'concrete', rgb: [169,  48, 159] },
  { id: 'pink_concrete',       name: 'Pink Concrete',       group: 'concrete', rgb: [214, 101, 143] },
  { id: 'brown_concrete',      name: 'Brown Concrete',      group: 'concrete', rgb: [ 96,  60,  32] },

  // ---- Wool (softer, matte tones) ----
  { id: 'white_wool',      name: 'White Wool',      group: 'wool', rgb: [234, 236, 236] },
  { id: 'light_gray_wool', name: 'Light Gray Wool', group: 'wool', rgb: [142, 142, 134] },
  { id: 'gray_wool',       name: 'Gray Wool',       group: 'wool', rgb: [ 62,  68,  71] },
  { id: 'black_wool',      name: 'Black Wool',      group: 'wool', rgb: [ 20,  21,  25] },
  { id: 'red_wool',        name: 'Red Wool',        group: 'wool', rgb: [160,  39,  34] },
  { id: 'orange_wool',     name: 'Orange Wool',     group: 'wool', rgb: [240, 118,  19] },
  { id: 'yellow_wool',     name: 'Yellow Wool',     group: 'wool', rgb: [248, 198,  39] },
  { id: 'lime_wool',       name: 'Lime Wool',       group: 'wool', rgb: [112, 185,  25] },
  { id: 'green_wool',      name: 'Green Wool',      group: 'wool', rgb: [ 84, 109,  27] },
  { id: 'cyan_wool',       name: 'Cyan Wool',       group: 'wool', rgb: [ 21, 137, 145] },
  { id: 'light_blue_wool', name: 'Light Blue Wool', group: 'wool', rgb: [ 58, 175, 217] },
  { id: 'blue_wool',       name: 'Blue Wool',       group: 'wool', rgb: [ 53,  57, 157] },
  { id: 'purple_wool',     name: 'Purple Wool',     group: 'wool', rgb: [121,  42, 172] },
  { id: 'magenta_wool',    name: 'Magenta Wool',    group: 'wool', rgb: [189,  68, 179] },
  { id: 'pink_wool',       name: 'Pink Wool',       group: 'wool', rgb: [237, 141, 172] },
  { id: 'brown_wool',      name: 'Brown Wool',      group: 'wool', rgb: [114,  71,  40] },

  // ---- Terracotta (earthy, great for skin tones & landscapes) ----
  { id: 'white_terracotta',      name: 'White Terracotta',      group: 'terracotta', rgb: [209, 178, 161] },
  { id: 'light_gray_terracotta', name: 'Light Gray Terracotta', group: 'terracotta', rgb: [135, 107,  98] },
  { id: 'gray_terracotta',       name: 'Gray Terracotta',       group: 'terracotta', rgb: [ 58,  42,  36] },
  { id: 'black_terracotta',      name: 'Black Terracotta',      group: 'terracotta', rgb: [ 37,  23,  16] },
  { id: 'red_terracotta',        name: 'Red Terracotta',        group: 'terracotta', rgb: [143,  61,  47] },
  { id: 'orange_terracotta',     name: 'Orange Terracotta',     group: 'terracotta', rgb: [162,  84,  38] },
  { id: 'yellow_terracotta',     name: 'Yellow Terracotta',     group: 'terracotta', rgb: [186, 133,  35] },
  { id: 'lime_terracotta',       name: 'Lime Terracotta',       group: 'terracotta', rgb: [104, 118,  53] },
  { id: 'green_terracotta',      name: 'Green Terracotta',      group: 'terracotta', rgb: [ 76,  83,  42] },
  { id: 'cyan_terracotta',       name: 'Cyan Terracotta',       group: 'terracotta', rgb: [ 87,  91,  91] },
  { id: 'light_blue_terracotta', name: 'Light Blue Terracotta', group: 'terracotta', rgb: [113, 109, 138] },
  { id: 'blue_terracotta',       name: 'Blue Terracotta',       group: 'terracotta', rgb: [ 76,  63,  89] },
  { id: 'purple_terracotta',     name: 'Purple Terracotta',     group: 'terracotta', rgb: [119,  71,  86] },
  { id: 'magenta_terracotta',    name: 'Magenta Terracotta',    group: 'terracotta', rgb: [150,  88, 109] },
  { id: 'pink_terracotta',       name: 'Pink Terracotta',       group: 'terracotta', rgb: [162,  79,  79] },
  { id: 'brown_terracotta',      name: 'Brown Terracotta',      group: 'terracotta', rgb: [ 77,  51,  36] },
  { id: 'terracotta',            name: 'Terracotta',            group: 'terracotta', rgb: [152,  94,  67] },

  // ---- Natural / building blocks (only used in the "Full" palette) ----
  { id: 'stone',          name: 'Stone',          group: 'natural', rgb: [125, 125, 125] },
  { id: 'cobblestone',    name: 'Cobblestone',    group: 'natural', rgb: [122, 122, 122] },
  { id: 'andesite',       name: 'Andesite',       group: 'natural', rgb: [136, 136, 137] },
  { id: 'diorite',        name: 'Diorite',        group: 'natural', rgb: [188, 188, 190] },
  { id: 'granite',        name: 'Granite',        group: 'natural', rgb: [149, 103,  85] },
  { id: 'deepslate',      name: 'Deepslate',      group: 'natural', rgb: [ 77,  77,  80] },
  { id: 'dirt',           name: 'Dirt',           group: 'natural', rgb: [134,  96,  67] },
  { id: 'coarse_dirt',    name: 'Coarse Dirt',    group: 'natural', rgb: [119,  85,  59] },
  { id: 'grass_block',    name: 'Grass Block',    group: 'natural', rgb: [ 91, 143,  60] },
  { id: 'moss_block',     name: 'Moss Block',     group: 'natural', rgb: [ 89, 109,  45] },
  { id: 'sand',           name: 'Sand',           group: 'natural', rgb: [219, 207, 163] },
  { id: 'sandstone',      name: 'Sandstone',      group: 'natural', rgb: [216, 203, 157] },
  { id: 'red_sand',       name: 'Red Sand',       group: 'natural', rgb: [190, 102,  33] },
  { id: 'oak_planks',     name: 'Oak Planks',     group: 'natural', rgb: [162, 131,  79] },
  { id: 'spruce_planks',  name: 'Spruce Planks',  group: 'natural', rgb: [114,  84,  48] },
  { id: 'birch_planks',   name: 'Birch Planks',   group: 'natural', rgb: [196, 179, 123] },
  { id: 'dark_oak_planks',name: 'Dark Oak Planks',group: 'natural', rgb: [ 66,  43,  20] },
  { id: 'bricks',         name: 'Bricks',         group: 'natural', rgb: [150,  97,  83] },
  { id: 'nether_bricks',  name: 'Nether Bricks',  group: 'natural', rgb: [ 44,  22,  26] },
  { id: 'netherrack',     name: 'Netherrack',     group: 'natural', rgb: [ 97,  38,  38] },
  { id: 'quartz_block',   name: 'Quartz Block',   group: 'natural', rgb: [235, 229, 222] },
  { id: 'snow_block',     name: 'Snow Block',     group: 'natural', rgb: [240, 244, 244] },
  { id: 'prismarine',     name: 'Prismarine',     group: 'natural', rgb: [ 99, 152, 140] },
  { id: 'gold_block',     name: 'Gold Block',     group: 'natural', rgb: [249, 236,  88] },
  { id: 'diamond_block',  name: 'Diamond Block',  group: 'natural', rgb: [111, 215, 209] },
  { id: 'emerald_block',  name: 'Emerald Block',  group: 'natural', rgb: [ 82, 215, 121] },
  { id: 'lapis_block',    name: 'Lapis Block',    group: 'natural', rgb: [ 30,  67, 140] },
  { id: 'redstone_block', name: 'Redstone Block', group: 'natural', rgb: [175,  24,   5] },
  { id: 'iron_block',     name: 'Iron Block',     group: 'natural', rgb: [220, 220, 220] },
  { id: 'coal_block',     name: 'Coal Block',     group: 'natural', rgb: [ 20,  20,  20] },
];

// The palette selector maps a choice to the set of groups it includes.
export const PALETTES = {
  concrete:    { label: 'Concrete',    groups: ['concrete'] },
  wool:        { label: 'Wool',        groups: ['wool'] },
  terracotta:  { label: 'Terracotta',  groups: ['terracotta'] },
  full:        { label: 'Full (everything)', groups: ['concrete', 'wool', 'terracotta', 'natural'] },
};

/** Return the block list for a palette key. */
export function blocksForPalette(key) {
  const groups = (PALETTES[key] || PALETTES.concrete).groups;
  return BLOCKS.filter((b) => groups.includes(b.group));
}
