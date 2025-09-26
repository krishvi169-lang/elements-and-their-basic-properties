// script.js — full dataset for 118 elements + UI logic

const elements = [
  { number: 1,  symbol: "H",  name: "Hydrogen",        mass: "1.008",    group: 1,  period: 1,  category: "nonmetal",        config: "1s1",                melting: -259.16, boiling: -252.879, density: 0.00008988 },
  { number: 2,  symbol: "He", name: "Helium",          mass: "4.0026",   group: 18, period: 1,  category: "noble-gas",       config: "1s2",                melting: -272.2,  boiling: -268.928, density: 0.0001785 },
  { number: 3,  symbol: "Li", name: "Lithium",         mass: "6.94",     group: 1,  period: 2,  category: "alkali",          config: "[He] 2s1",           melting: 180.5,   boiling: 1342,     density: 0.534 },
  { number: 4,  symbol: "Be", name: "Beryllium",       mass: "9.0122",   group: 2,  period: 2,  category: "alkaline-earth",  config: "[He] 2s2",           melting: 1287,    boiling: 2470,     density: 1.85 },
  { number: 5,  symbol: "B",  name: "Boron",           mass: "10.81",    group: 13, period: 2,  category: "metalloid",       config: "[He] 2s2 2p1",       melting: 2075,    boiling: 4000,     density: 2.34 },
  { number: 6,  symbol: "C",  name: "Carbon",          mass: "12.011",   group: 14, period: 2,  category: "nonmetal",        config: "[He] 2s2 2p2",       melting: null,     boiling: null,      density: 2.267 }, // carbon allotropes vary
  { number: 7,  symbol: "N",  name: "Nitrogen",        mass: "14.007",   group: 15, period: 2,  category: "nonmetal",        config: "[He] 2s2 2p3",       melting: -210.0,  boiling: -195.79,  density: 0.0012506 },
  { number: 8,  symbol: "O",  name: "Oxygen",          mass: "15.999",   group: 16, period: 2,  category: "nonmetal",        config: "[He] 2s2 2p4",       melting: -218.79, boiling: -182.962, density: 0.001429 },
  { number: 9,  symbol: "F",  name: "Fluorine",        mass: "18.998",   group: 17, period: 2,  category: "halogen",         config: "[He] 2s2 2p5",       melting: -219.62, boiling: -188.11,  density: 0.001696 },
  { number: 10, symbol: "Ne", name: "Neon",            mass: "20.180",   group: 18, period: 2,  category: "noble-gas",       config: "[He] 2s2 2p6",       melting: -248.59, boiling: -246.046, density: 0.0008999 },

  { number: 11, symbol: "Na", name: "Sodium",          mass: "22.990",   group: 1,  period: 3,  category: "alkali",          config: "[Ne] 3s1",           melting: 97.72,    boiling: 883,      density: 0.968 },
  { number: 12, symbol: "Mg", name: "Magnesium",       mass: "24.305",   group: 2,  period: 3,  category: "alkaline-earth",  config: "[Ne] 3s2",           melting: 650,      boiling: 1090,     density: 1.738 },
  { number: 13, symbol: "Al", name: "Aluminium",       mass: "26.982",   group: 13, period: 3,  category: "post-transition", config: "[Ne] 3s2 3p1",       melting: 660.32,   boiling: 2519,     density: 2.70 },
  { number: 14, symbol: "Si", name: "Silicon",         mass: "28.085",   group: 14, period: 3,  category: "metalloid",       config: "[Ne] 3s2 3p2",       melting: 1414,     boiling: 2900,     density: 2.33 },
  { number: 15, symbol: "P",  name: "Phosphorus",      mass: "30.974",   group: 15, period: 3,  category: "nonmetal",        config: "[Ne] 3s2 3p3",       melting: 44.15,    boiling: 280.5,    density: 1.82 },
  { number: 16, symbol: "S",  name: "Sulfur",          mass: "32.06",    group: 16, period: 3,  category: "nonmetal",        config: "[Ne] 3s2 3p4",       melting: 115.21,   boiling: 444.6,    density: 2.07 },
  { number: 17, symbol: "Cl", name: "Chlorine",        mass: "35.45",    group: 17, period: 3,  category: "halogen",         config: "[Ne] 3s2 3p5",       melting: -101.5,   boiling: -34.04,  density: 0.003214 },
  { number: 18, symbol: "Ar", name: "Argon",           mass: "39.948",   group: 18, period: 3,  category: "noble-gas",       config: "[Ne] 3s2 3p6",       melting: -189.34,  boiling: -185.848, density: 0.0017837 },

  { number: 19, symbol: "K",  name: "Potassium",       mass: "39.098",   group: 1,  period: 4,  category: "alkali",          config: "[Ar] 4s1",           melting: 63.5,     boiling: 759,      density: 0.862 },
  { number: 20, symbol: "Ca", name: "Calcium",         mass: "40.078",   group: 2,  period: 4,  category: "alkaline-earth",  config: "[Ar] 4s2",           melting: 842,      boiling: 1484,     density: 1.55 },

  { number: 21, symbol: "Sc", name: "Scandium",        mass: "44.956",   group: 3,  period: 4,  category: "transition",      config: "[Ar] 3d1 4s2",       melting: 1541,     boiling: 2830,     density: 2.985 },
  { number: 22, symbol: "Ti", name: "Titanium",        mass: "47.867",   group: 4,  period: 4,  category: "transition",      config: "[Ar] 3d2 4s2",       melting: 1668,     boiling: 3287,     density: 4.506 },
  { number: 23, symbol: "V",  name: "Vanadium",        mass: "50.942",   group: 5,  period: 4,  category: "transition",      config: "[Ar] 3d3 4s2",       melting: 1910,     boiling: 3407,     density: 6.11 },
  { number: 24, symbol: "Cr", name: "Chromium",        mass: "51.996",   group: 6,  period: 4,  category: "transition",      config: "[Ar] 3d5 4s1",       melting: 1907,     boiling: 2671,     density: 7.19 },
  { number: 25, symbol: "Mn", name: "Manganese",       mass: "54.938",   group: 7,  period: 4,  category: "transition",      config: "[Ar] 3d5 4s2",       melting: 1244,     boiling: 2095,     density: 7.21 },
  { number: 26, symbol: "Fe", name: "Iron",            mass: "55.845",   group: 8,  period: 4,  category: "transition",      config: "[Ar] 3d6 4s2",       melting: 1538,     boiling: 2862,     density: 7.874 },
  { number: 27, symbol: "Co", name: "Cobalt",          mass: "58.933",   group: 9,  period: 4,  category: "transition",      config: "[Ar] 3d7 4s2",       melting: 1495,     boiling: 2927,     density: 8.90 },
  { number: 28, symbol: "Ni", name: "Nickel",          mass: "58.693",   group: 10, period: 4,  category: "transition",      config: "[Ar] 3d8 4s2",       melting: 1455,     boiling: 2913,     density: 8.908 },
  { number: 29, symbol: "Cu", name: "Copper",          mass: "63.546",   group: 11, period: 4,  category: "transition",      config: "[Ar] 3d10 4s1",      melting: 1084.62,  boiling: 2562,     density: 8.96 },
  { number: 30, symbol: "Zn", name: "Zinc",            mass: "65.38",    group: 12, period: 4,  category: "transition",      config: "[Ar] 3d10 4s2",      melting: 419.53,   boiling: 907,      density: 7.14 },

  { number: 31, symbol: "Ga", name: "Gallium",         mass: "69.723",   group: 13, period: 4,  category: "post-transition", config: "[Ar] 3d10 4s2 4p1",  melting: 29.76,    boiling: 2403,     density: 5.91 },
  { number: 32, symbol: "Ge", name: "Germanium",       mass: "72.630",   group: 14, period: 4,  category: "metalloid",       config: "[Ar] 3d10 4s2 4p2",  melting: 937.4,    boiling: 2833,     density: 5.323 },
  { number: 33, symbol: "As", name: "Arsenic",         mass: "74.922",   group: 15, period: 4,  category: "metalloid",       config: "[Ar] 3d10 4s2 4p3",  melting: 817,      boiling: 614,      density: 5.776 }, // sublimation & allotropes
  { number: 34, symbol: "Se", name: "Selenium",        mass: "78.971",   group: 16, period: 4,  category: "nonmetal",        config: "[Ar] 3d10 4s2 4p4",  melting: 217,      boiling: 685,      density: 4.809 },
  { number: 35, symbol: "Br", name: "Bromine",         mass: "79.904",   group: 17, period: 4,  category: "halogen",         config: "[Ar] 3d10 4s2 4p5",  melting: -7.2,    boiling: 58.8,     density: 3.1028 },
  { number: 36, symbol: "Kr", name: "Krypton",         mass: "83.798",   group: 18, period: 4,  category: "noble-gas",       config: "[Kr] 4s2 4p6",       melting: -157.36, boiling: -153.415, density: 0.003733 },

  { number: 37, symbol: "Rb", name: "Rubidium",        mass: "85.468",   group: 1,  period: 5,  category: "alkali",          config: "[Kr] 5s1",           melting: 39.31,    boiling: 688,      density: 1.532 },
  { number: 38, symbol: "Sr", name: "Strontium",       mass: "87.62",    group: 2,  period: 5,  category: "alkaline-earth",  config: "[Kr] 5s2",           melting: 777,      boiling: 1382,     density: 2.64 },
  { number: 39, symbol: "Y",  name: "Yttrium",         mass: "88.906",   group: 3,  period: 5,  category: "transition",      config: "[Kr] 4d1 5s2",       melting: 1526,     boiling: 3338,     density: 4.47 },
  { number: 40, symbol: "Zr", name: "Zirconium",       mass: "91.224",   group: 4,  period: 5,  category: "transition",      config: "[Kr] 4d2 5s2",       melting: 1855,     boiling: 4409,     density: 6.52 },
  { number: 41, symbol: "Nb", name: "Niobium",         mass: "92.906",   group: 5,  period: 5,  category: "transition",      config: "[Kr] 4d4 5s1",       melting: 2477,     boiling: 4744,     density: 8.57 },
  { number: 42, symbol: "Mo", name: "Molybdenum",      mass: "95.95",    group: 6,  period: 5,  category: "transition",      config: "[Kr] 4d5 5s1",       melting: 2623,     boiling: 4639,     density: 10.28 },
  { number: 43, symbol: "Tc", name: "Technetium",      mass: "98",       group: 7,  period: 5,  category: "transition",      config: "[Kr] 4d5 5s2",       melting: 2157,     boiling: 4265,     density: 11.5 },
  { number: 44, symbol: "Ru", name: "Ruthenium",       mass: "101.07",   group: 8,  period: 5,  category: "transition",      config: "[Kr] 4d7 5s1",       melting: 2334,     boiling: 4150,     density: 12.37 },
  { number: 45, symbol: "Rh", name: "Rhodium",         mass: "102.91",   group: 9,  period: 5,  category: "transition",      config: "[Kr] 4d8 5s1",       melting: 1964,     boiling: 3695,     density: 12.41 },
  { number: 46, symbol: "Pd", name: "Palladium",       mass: "106.42",   group: 10, period: 5,  category: "transition",      config: "[Kr] 4d10",          melting: 1554.9,   boiling: 2963,     density: 12.02 },
  { number: 47, symbol: "Ag", name: "Silver",          mass: "107.87",   group: 11, period: 5,  category: "transition",      config: "[Kr] 4d10 5s1",      melting: 961.78,   boiling: 2162,     density: 10.49 },
  { number: 48, symbol: "Cd", name: "Cadmium",         mass: "112.41",   group: 12, period: 5,  category: "transition",      config: "[Kr] 4d10 5s2",      melting: 321.07,   boiling: 767,      density: 8.65 },

  { number: 49, symbol: "In", name: "Indium",          mass: "114.82",   group: 13, period: 5,  category: "post-transition", config: "[Kr] 4d10 5s2 5p1",  melting: 156.6,    boiling: 2072,     density: 7.31 },
  { number: 50, symbol: "Sn", name: "Tin",             mass: "118.71",   group: 14, period: 5,  category: "post-transition", config: "[Kr] 4d10 5s2 5p2",  melting: 231.93,   boiling: 2602,     density: 7.287 },
  { number: 51, symbol: "Sb", name: "Antimony",        mass: "121.76",   group: 15, period: 5,  category: "metalloid",       config: "[Kr] 4d10 5s2 5p3",  melting: 630.63,   boiling: 1587,     density: 6.697 },
  { number: 52, symbol: "Te", name: "Tellurium",       mass: "127.60",   group: 16, period: 5,  category: "metalloid",       config: "[Kr] 4d10 5s2 5p4",  melting: 449.51,   boiling: 988,      density: 6.24 },
  { number: 53, symbol: "I",  name: "Iodine",          mass: "126.90",   group: 17, period: 5,  category: "halogen",         config: "[Kr] 4d10 5s2 5p5",  melting: 113.7,    boiling: 184.3,    density: 4.933 },
  { number: 54, symbol: "Xe", name: "Xenon",           mass: "131.29",   group: 18, period: 5,  category: "noble-gas",       config: "[Kr] 4d10 5s2 5p6",  melting: -111.8,   boiling: -108.12,  density: 0.005887 },

  { number: 55, symbol: "Cs", name: "Caesium",         mass: "132.91",   group: 1,  period: 6,  category: "alkali",          config: "[Xe] 6s1",           melting: 28.44,    boiling: 671,      density: 1.93 },
  { number: 56, symbol: "Ba", name: "Barium",          mass: "137.33",   group: 2,  period: 6,  category: "alkaline-earth",  config: "[Xe] 6s2",           melting: 727,      boiling: 1897,     density: 3.51 },

  // Lanthanides (57-71)
  { number: 57, symbol: "La", name: "Lanthanum",       mass: "138.91",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 5d1 6s2",       melting: 920,      boiling: 3464,     density: 6.145 },
  { number: 58, symbol: "Ce", name: "Cerium",          mass: "140.12",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f1 5d1 6s2",   melting: 798,      boiling: 3426,     density: 6.770 },
  { number: 59, symbol: "Pr", name: "Praseodymium",    mass: "140.91",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f3 6s2",       melting: 931,      boiling: 3127,     density: 6.77 },
  { number: 60, symbol: "Nd", name: "Neodymium",       mass: "144.24",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f4 6s2",       melting: 1017,     boiling: 3074,     density: 7.007 },
  { number: 61, symbol: "Pm", name: "Promethium",      mass: "145",      group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f5 6s2",       melting: 1042,     boiling: null,     density: 7.26 },
  { number: 62, symbol: "Sm", name: "Samarium",        mass: "150.36",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f6 6s2",       melting: 1072,     boiling: 1794,     density: 7.52 },
  { number: 63, symbol: "Eu", name: "Europium",        mass: "151.96",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f7 6s2",       melting: 822,      boiling: 1529,     density: 5.244 },
  { number: 64, symbol: "Gd", name: "Gadolinium",      mass: "157.25",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f7 5d1 6s2",   melting: 1313,     boiling: 3273,     density: 7.90 },
  { number: 65, symbol: "Tb", name: "Terbium",         mass: "158.93",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f9 6s2",       melting: 1356,     boiling: 3230,     density: 8.23 },
  { number: 66, symbol: "Dy", name: "Dysprosium",      mass: "162.50",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f10 6s2",      melting: 1412,     boiling: 2562,     density: 8.55 },
  { number: 67, symbol: "Ho", name: "Holmium",         mass: "164.93",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f11 6s2",      melting: 1474,     boiling: 2700,     density: 8.79 },
  { number: 68, symbol: "Er", name: "Erbium",          mass: "167.26",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f12 6s2",      melting: 1529,     boiling: 2868,     density: 9.07 },
  { number: 69, symbol: "Tm", name: "Thulium",         mass: "168.93",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f13 6s2",      melting: 1545,     boiling: 1950,     density: 9.32 },
  { number: 70, symbol: "Yb", name: "Ytterbium",       mass: "173.05",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f14 6s2",      melting: 824,      boiling: 1196,     density: 6.90 },
  { number: 71, symbol: "Lu", name: "Lutetium",        mass: "174.97",   group: null, period: 6,  category: "lanthanide",      config: "[Xe] 4f14 5d1 6s2",  melting: 1663,     boiling: 3402,     density: 9.84 },

  // Transition metals continued
  { number: 72, symbol: "Hf", name: "Hafnium",         mass: "178.49",   group: 4,  period: 6,  category: "transition",      config: "[Xe] 4f14 5d2 6s2",  melting: 2233,     boiling: 4603,     density: 13.31 },
  { number: 73, symbol: "Ta", name: "Tantalum",        mass: "180.95",   group: 5,  period: 6,  category: "transition",      config: "[Xe] 4f14 5d3 6s2",  melting: 3017,     boiling: 5458,     density: 16.654 },
  { number: 74, symbol: "W",  name: "Tungsten",        mass: "183.84",   group: 6,  period: 6,  category: "transition",      config: "[Xe] 4f14 5d4 6s2",  melting: 3422,     boiling: 5555,     density: 19.25 },
  { number: 75, symbol: "Re", name: "Rhenium",         mass: "186.21",   group: 7,  period: 6,  category: "transition",      config: "[Xe] 4f14 5d5 6s2",  melting: 3186,     boiling: 5596,     density: 21.02 },
  { number: 76, symbol: "Os", name: "Osmium",          mass: "190.23",   group: 8,  period: 6,  category: "transition",      config: "[Xe] 4f14 5d6 6s2",  melting: 3033,     boiling: 5027,     density: 22.59 },
  { number: 77, symbol: "Ir", name: "Iridium",         mass: "192.22",   group: 9,  period: 6,  category: "transition",      config: "[Xe] 4f14 5d7 6s2",  melting: 2446,     boiling: 4428,     density: 22.56 },
  { number: 78, symbol: "Pt", name: "Platinum",        mass: "195.08",   group: 10, period: 6,  category: "transition",      config: "[Xe] 4f14 5d9 6s1",  melting: 1768.3,   boiling: 3825,     density: 21.45 },
  { number: 79, symbol: "Au", name: "Gold",            mass: "196.97",   group: 11, period: 6,  category: "transition",      config: "[Xe] 4f14 5d10 6s1", melting: 1064.18,  boiling: 2856,     density: 19.32 },
  { number: 80, symbol: "Hg", name: "Mercury",         mass: "200.59",   group: 12, period: 6,  category: "transition",      config: "[Xe] 4f14 5d10 6s2", melting: -38.83,   boiling: 356.73,   density: 13.534 },

  { number: 81, symbol: "Tl", name: "Thallium",        mass: "204.38",   group: 13, period: 6,  category: "post-transition", config: "[Xe] 4f14 5d10 6s2 6p1", melting: 304,      boiling: 1473,     density: 11.85 },
  { number: 82, symbol: "Pb", name: "Lead",            mass: "207.2",    group: 14, period: 6,  category: "post-transition", config: "[Xe] 4f14 5d10 6s2 6p2", melting: 327.46,   boiling: 1749,     density: 11.34 },
  { number: 83, symbol: "Bi", name: "Bismuth",         mass: "208.98",   group: 15, period: 6,  category: "post-transition", config: "[Xe] 4f14 5d10 6s2 6p3", melting: 271.4,    boiling: 1564,     density: 9.78 },
  { number: 84, symbol: "Po", name: "Polonium",        mass: "209",      group: 16, period: 6,  category: "post-transition", config: "[Xe] 4f14 5d10 6s2 6p4", melting: 254,      boiling: 962,      density: 9.32 },
  { number: 85, symbol: "At", name: "Astatine",        mass: "210",      group: 17, period: 6,  category: "halogen",         config: "[Xe] 4f14 5d10 6s2 6p5", melting: 302,      boiling: 610,      density: 7 }, // approximations
  { number: 86, symbol: "Rn", name: "Radon",           mass: "222",      group: 18, period: 6,  category: "noble-gas",       config: "[Xe] 4f14 5d10 6s2 6p6", melting: -71,     boiling: -61.7,   density: 0.00973 },

  { number: 87, symbol: "Fr", name: "Francium",        mass: "223",      group: 1,  period: 7,  category: "alkali",          config: "[Rn] 7s1",           melting: 27,       boiling: 677,      density: 2.48 },
  { number: 88, symbol: "Ra", name: "Radium",          mass: "226",      group: 2,  period: 7,  category: "alkaline-earth",  config: "[Rn] 7s2",           melting: 700,      boiling: 1737,     density: 5.5 },

  // Actinides (89-103)
  { number: 89, symbol: "Ac", name: "Actinium",        mass: "227",      group: null, period: 7,  category: "actinide",        config: "[Rn] 6d1 7s2",       melting: 1050,     boiling: 3200,     density: 10.07 },
  { number: 90, symbol: "Th", name: "Thorium",         mass: "232.04",   group: null, period: 7,  category: "actinide",        config: "[Rn] 6d2 7s2",       melting: 1750,     boiling: 4820,     density: 11.72 },
  { number: 91, symbol: "Pa", name: "Protactinium",    mass: "231.04",   group: null, period: 7,  category: "actinide",        config: "[Rn] 5f2 6d1 7s2",   melting: 1572,     boiling: 4000,     density: 15.37 },
  { number: 92, symbol: "U",  name: "Uranium",         mass: "238.03",   group: null, period: 7,  category: "actinide",        config: "[Rn] 5f3 6d1 7s2",   melting: 1132.2,   boiling: 4131,     density: 18.95 },
  { number: 93, symbol: "Np", name: "Neptunium",       mass: "237",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f4 6d1 7s2",   melting: 637,      boiling: 4000,     density: 20.45 },
  { number: 94, symbol: "Pu", name: "Plutonium",       mass: "244",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f6 7s2",       melting: 639.4,    boiling: 3235,     density: 19.84 },
  { number: 95, symbol: "Am", name: "Americium",       mass: "243",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f7 7s2",       melting: 1176,     boiling: 2607,     density: 13.67 },
  { number: 96, symbol: "Cm", name: "Curium",          mass: "247",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f7 6d1 7s2",   melting: 1340,     boiling: 3110,     density: 13.51 },
  { number: 97, symbol: "Bk", name: "Berkelium",       mass: "247",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f9 7s2",       melting: 986,      boiling: 2627,     density: 14 },
  { number: 98, symbol: "Cf", name: "Californium",     mass: "251",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f10 7s2",      melting: 900,      boiling: 1750,     density: 15.1 },
  { number: 99, symbol: "Es", name: "Einsteinium",     mass: "252",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f11 7s2",      melting: 860,      boiling: null,     density: 8.84 },
  { number: 100,symbol: "Fm", name: "Fermium",         mass: "257",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f12 7s2",      melting: null,     boiling: null,     density: null },
  { number: 101,symbol: "Md", name: "Mendelevium",     mass: "258",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f13 7s2",      melting: null,     boiling: null,     density: null },
  { number: 102,symbol: "No", name: "Nobelium",        mass: "259",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f14 7s2",      melting: null,     boiling: null,     density: null },
  { number: 103,symbol: "Lr", name: "Lawrencium",      mass: "266",      group: null, period: 7,  category: "actinide",        config: "[Rn] 5f14 7s2 7p1",  melting: null,     boiling: null,     density: null },

  // Transactinides / superheavy (104-118)
  { number: 104,symbol: "Rf", name: "Rutherfordium",   mass: "267",      group: 4,  period: 7,  category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 105,symbol: "Db", name: "Dubnium",         mass: "270",      group: 5,  period: 7,  category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 106,symbol: "Sg", name: "Seaborgium",      mass: "271",      group: 6,  period: 7,  category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 107,symbol: "Bh", name: "Bohrium",         mass: "270",      group: 7,  period: 7,  category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 108,symbol: "Hs", name: "Hassium",         mass: "269",      group: 8,  period: 7,  category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 109,symbol: "Mt", name: "Meitnerium",      mass: "278",      group: 9,  period: 7,  category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 110,symbol: "Ds", name: "Darmstadtium",    mass: "281",      group: 10, period: 7, category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 111,symbol: "Rg", name: "Roentgenium",     mass: "282",      group: 11, period: 7, category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 112,symbol: "Cn", name: "Copernicium",     mass: "285",      group: 12, period: 7, category: "transition",      config: null,                melting: null,     boiling: null,     density: null },
  { number: 113,symbol: "Nh", name: "Nihonium",        mass: "286",      group: 13, period: 7, category: "post-transition", config: null,                melting: null,     boiling: null,     density: null },
  { number: 114,symbol: "Fl", name: "Flerovium",       mass: "289",      group: 14, period: 7, category: "post-transition", config: null,                melting: null,     boiling: null,     density: null },
  { number: 115,symbol: "Mc", name: "Moscovium",       mass: "290",      group: 15, period: 7, category: "post-transition", config: null,                melting: null,     boiling: null,     density: null },
  { number: 116,symbol: "Lv", name: "Livermorium",     mass: "293",      group: 16, period: 7, category: "post-transition", config: null,                melting: null,     boiling: null,     density: null },
  { number: 117,symbol: "Ts", name: "Tennessine",      mass: "294",      group: 17, period: 7, category: "halogen",         config: null,                melting: null,     boiling: null,     density: null },
  { number: 118,symbol: "Og", name: "Oganesson",       mass: "294",      group: 18, period: 7, category: "noble-gas",       config: null,                melting: null,     boiling: null,     density: null }
];

// Utility: build a map by atomic number for quick access if needed
const byNumber = {};
elements.forEach(el => { byNumber[el.number] = el; });

// ---------- UI Rendering ----------
const table = document.getElementById("periodic-table");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("close");

// Clear table
table.innerHTML = "";

// For canonical look you'd place with specific grid-area; here we append in order 1..118
elements.forEach(el => {
  const btn = document.createElement("button");
  // Use category as class (fallback to 'other')
  const cls = (el.category || "other").toString().toLowerCase().replace(/\s+/g, '-');
  btn.className = `element-btn ${cls}`;
  // Button content: show symbol and atomic number
  btn.innerHTML = `<div class="btn-top" style="font-size:0.65em">${el.number}</div>
                   <div class="btn-symbol" style="font-size:1.05em">${el.symbol}</div>`;
  btn.title = `${el.name} (${el.symbol})`;
  btn.addEventListener("click", () => openPopup(el));
  table.appendChild(btn);
  btn.onclick = () => openPopup(el);
  table.appendChild(btn);
});

// ---------- Popup handling ----------
function openPopup(el) {
  // Fill fields
  document.getElementById("element-name").textContent = `${el.name} (${el.symbol})`;
  document.getElementById("element-symbol").textContent = el.symbol;
  document.getElementById("element-number").textContent = el.number;
  document.getElementById("element-mass").textContent = el.mass ?? "-";
  document.getElementById("element-group").textContent = (el.group !== null && el.group !== undefined) ? el.group : "-";
  document.getElementById("element-period").textContent = el.period ?? "-";
  document.getElementById("element-category").textContent = el.category ?? "-";
  document.getElementById("element-config").textContent = el.config ?? "-";
  document.getElementById("element-melting").textContent = (el.melting !== null && el.melting !== undefined) ? `${el.melting} °C` : "—";
  document.getElementById("element-boiling").textContent = (el.boiling !== null && el.boiling !== undefined) ? `${el.boiling} °C` : "—";
  document.getElementById("element-density").textContent = (el.density !== null && el.density !== undefined) ? `${el.density} g/cm³` : "—";

  // Add a category color accent to popup (optional)
  const popupContent = document.querySelector(".popup-content");
  popupContent.style.borderTop = `6px solid ${categoryColor(el.category)}`;

  // Show popup
  popup.style.display = "block";
}

closeBtn.onclick = () => { popup.style.display = "none"; };
window.onclick = (e) => { if (e.target === popup) popup.style.display = "none"; };

// ---------- Search ----------
document.getElementById("search").addEventListener("input", function() {
  const q = this.value.trim().toLowerCase();
  // Show/hide buttons based on name or symbol match
  const buttons = Array.from(document.querySelectorAll(".element-btn"));
  buttons.forEach((btn, idx) => {
    const el = elements[idx];
    const match = !q || el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q) || String(el.number) === q;
    btn.style.display = match ? "block" : "none";
  });
});

// ---------- Category color helper ----------
function categoryColor(cat){
  if (!cat) return "#888";
  const c = cat.toString().toLowerCase();
  // map categories to pleasant accent colors (used for popup top border)
  const map = {
    "alkali": "#e74c3c",
    "alkaline-earth": "#e67e22",
    "lanthanide": "#9b59b6",
    "actinide": "#8e44ad",
    "transition": "#f1c40f",
    "post-transition": "#d35400",
    "metalloid": "#16a085",
    "nonmetal": "#2ecc71",
    "halogen": "#3498db",
    "noble-gas": "#2980b9",
    "other": "#7f8c8d"
  };
  return map[c] || "#7f8c8d";
}

// ---------- Accessibility: close popup on Escape ----------
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") popup.style.display = "none";
});
