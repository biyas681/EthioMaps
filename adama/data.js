const campusData = {
  name: "Adama Science and Technology University",
  center: [8.560325900881569, 39.28930021581076], // Centered on ASTU Campus
  zoom: 16,
  buildings: [
    {
      id: "astu_meeting_hall",
      name: "ASTU Meeting Hall",
      type: "admin",
      coords: [
        [8.559498, 39.291091],
        [8.558548, 39.29108],
        [8.558564, 39.291858],
        [8.559524, 39.291837],
      ],
      details:
        "<b>Multi-Purpose Hall</b><br>Main venue for graduations, orientations, and large events.",
    },

    {
      id: "371",
      name: "Male Dormitory",
      type: "dorm",
      coords: [
        [8.567653, 39.294668],
        [8.567653, 39.295011],
        [8.567404, 39.295011],
        [8.567404, 39.294646],
      ],
      details: "<b>Student Housing</b><br>Male student residential block.",
    },
    {
      id: "astu_male_dorm_372",
      name: "Male Dormitory (Block 372)",
      type: "dorm",
      coords: [
        [8.567883, 39.294094],
        [8.567867, 39.294502],
        [8.567628, 39.294486],
        [8.567639, 39.294094],
      ],
      details:
        "<b>Student Housing</b><br>Residential Block 372 for male students.",
    },
    {
      id: "astu_male_dorm_374",
      name: "Male Dormitory (Block 374)",
      type: "dorm",
      coords: [
        [8.56828, 39.294105],
        [8.568259, 39.294507],
        [8.568047, 39.294513],
        [8.568047, 39.29411],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Housing for First-Year Pre-Engineering students.",
    },
    {
      id: "astu_male_dorm_375",
      name: "Male Dormitory (Block 375)",
      type: "dorm",
      coords: [
        [8.568466, 39.294652],
        [8.56845, 39.295076],
        [8.568227, 39.29506],
        [8.568227, 39.294668],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Dormitory for First-Year Pre-Engineering students.",
    },
    {
      id: "astu_male_dorm_376",
      name: "Male Dormitory (Block 376)",
      type: "dorm",
      coords: [
        [8.568683, 39.29411],
        [8.568667, 39.294524],
        [8.568445, 39.294497],
        [8.56845, 39.294127],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Dormitory housing for first-year students.",
    },
    {
      id: "astu_male_dorm_377",
      name: "Male Dormitory (Block 377)",
      type: "dorm",
      coords: [
        [8.568869, 39.294652],
        [8.568858, 39.295082],
        [8.568625, 39.295071],
        [8.568636, 39.294658],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Housing for First-Year Applied Natural Science students.",
    },
    {
      id: "astu_block_520",
      name: "Block 520 (Freshman Dev)",
      type: "class",
      coords: [
        [8.561825, 39.28638],
        [8.561634, 39.28638],
        [8.561634, 39.285989],
        [8.56183, 39.285989],
      ],
      details:
        "<b>Academic Building</b><br>Freshman Program classrooms and lecture hall.",
    },
    {
      id: "astu_block_521",
      name: "Block 521 (Freshman Dev)",
      type: "class",
      coords: [
        [8.562122, 39.286139],
        [8.561915, 39.286139],
        [8.561931, 39.285747],
        [8.562122, 39.285752],
      ],
      details:
        "<b>Academic Building</b><br>Classrooms for Freshman courses and examination hall.",
    },
    {
      id: "astu_block_522",
      name: "Block 522 (Freshman Dev)",
      type: "class",
      coords: [
        [8.562092, 39.286648],
        [8.561911, 39.286642],
        [8.561922, 39.28625],
        [8.562107, 39.286256],
      ],
      details:
        "<b>Academic Building</b><br>Primary classroom block for Freshman Program students.",
    },
    {
      id: "astu_block_519",
      name: "Block 519 (Freshman Dev)",
      type: "class",
      coords: [
        [8.56148, 39.285838],
        [8.561682, 39.285838],
        [8.561687, 39.285431],
        [8.561485, 39.285436],
      ],
      details:
        "<b>Academic Building</b><br>Classrooms for Freshman Program and Applied Sciences.",
    },
    {
      id: "astu_block_518",
      name: "Block 518 (Freshman Dev)",
      type: "class",
      coords: [
        [8.561194, 39.286096],
        [8.561379, 39.286096],
        [8.561401, 39.285704],
        [8.561199, 39.285699],
      ],
      details: "<b>Academic Building</b><br>Classrooms and tutorial rooms.",
    },
    {
      id: "astu_block_517",
      name: "Block 517 (Freshman Dev)",
      type: "class",
      coords: [
        [8.561178, 39.286187],
        [8.561379, 39.286193],
        [8.561374, 39.286584],
        [8.561162, 39.286595],
      ],
      details: "<b>Academic Building</b><br>Freshman Program classrooms.",
    },
    {
      id: "astu_block_516",
      name: "Block 516 (Freshman Dev)",
      type: "class",
      coords: [
        [8.561151, 39.287094],
        [8.561363, 39.287105],
        [8.561363, 39.286686],
        [8.561167, 39.286702],
      ],
      details:
        "<b>Academic Building</b><br>Freshman Program classrooms and office space.",
    },
    {
      id: "astu_block_510_ict",
      name: "Block 510 (Python Lab / ICT)",
      type: "lab",
      coords: [
        [8.564248, 39.289143],
        [8.563988, 39.289219],
        [8.563893, 39.28895],
        [8.564142, 39.28887],
      ],
      details:
        "<b>ICT Center & Labs</b><br>Home to the Python Programming labs and computer science facilities.",
    },
    {
      id: "astu_block_511",
      name: "Block 511 (Applied Sciences)",
      type: "class",
      coords: [
        [8.563665, 39.288494],
        [8.563395, 39.288505],
        [8.563395, 39.288199],
        [8.563665, 39.288199],
      ],
      details:
        "<b>Academic Building</b><br>Department offices and seminar rooms for Applied Sciences.",
    },
    {
      id: "astu_block_514",
      name: "Block 514 (SoANS)",
      type: "class",
      coords: [
        [8.563411, 39.287845],
        [8.563416, 39.288011],
        [8.563172, 39.287995],
        [8.563172, 39.287855],
      ],
      details:
        "<b>Academic Building</b><br>Classrooms and offices for the School of Applied Natural Science.",
    },

    {
      id: "astu_block_515",
      name: "Block 515 (SoANS Office)",
      type: "class",
      coords: [
        [8.563156, 39.287668],
        [8.563156, 39.287517],
        [8.562902, 39.287517],
        [8.562902, 39.287668],
      ],
      details:
        "<b>Academic Building</b><br>Faculty offices and seminar rooms for Applied Sciences.",
    },

    {
      id: "astu_block_513",
      name: "Block 513 (Academic)",
      type: "class",
      coords: [
        [8.562854, 39.287839],
        [8.562854, 39.287995],
        [8.56261, 39.28799],
        [8.562615, 39.287845],
      ],
      details:
        "<b>Academic Building</b><br>Classrooms and offices for the School of Applied Natural Science.",
    },

    {
      id: "astu_male_dorm_370",
      name: "Male Dormitory (Block 370)",
      type: "dorm",
      coords: [
        [8.5661, 39.286262],
        [8.566094, 39.286686],
        [8.565871, 39.286675],
        [8.565871, 39.286262],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Located near the western edge of the freshman dorm cluster.",
    },

    {
      id: "astu_male_dorm_369",
      name: "Male Dormitory (Block 369)",
      type: "dorm",
      coords: [
        [8.565899, 39.286809],
        [8.565888, 39.287233],
        [8.56566, 39.287223],
        [8.565665, 39.286809],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Located in the western cluster of the male dormitories.",
    },

    {
      id: "astu_male_dorm_368",
      name: "Male Dormitory (Block 368)",
      type: "dorm",
      coords: [
        [8.565724, 39.28653],
        [8.565729, 39.286101],
        [8.56549, 39.286107],
        [8.565485, 39.286514],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Commonly houses Pre-Engineering students. Near the South-West dorm perimeter.",
    },

    {
      id: "astu_male_dorm_367",
      name: "Male Dormitory (Block 367)",
      type: "dorm",
      coords: [
        [8.565533, 39.286659],
        [8.565533, 39.287078],
        [8.565294, 39.287067],
        [8.565289, 39.286654],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Houses first-year Pre-Engineering students. Part of the western dorm row.",
    },

    {
      id: "astu_male_dorm_366",
      name: "Male Dormitory (Block 366)",
      type: "dorm",
      coords: [
        [8.565352, 39.286364],
        [8.565352, 39.285956],
        [8.565124, 39.285956],
        [8.565114, 39.286353],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Dormitory housing for first-year students, situated at the southern end of the western dorm row.",
    },

    {
      id: "astu_male_dorm_365",
      name: "Male Dormitory (Block 365)",
      type: "dorm",
      coords: [
        [8.565161, 39.286504],
        [8.565146, 39.286933],
        [8.564923, 39.286911],
        [8.564928, 39.286514],
      ],
      details:
        "<b>Freshman Residential Block</b><br>Houses first-year students. Close to the southern walkway leading to academic blocks.",
    },

    {
      id: "astu_male_dorm_364",
      name: "Male Dormitory (Block 364)",
      type: "dorm",
      coords: [
        [8.564986, 39.285795],
        [8.564976, 39.286209],
        [8.564737, 39.286198],
        [8.564748, 39.285801],
      ],
      details:
        "<b>Freshman Residential Block</b><br>The southernmost dorm in the western-most row. Closest to the main campus gate path.",
    },

    {
      id: "astu_male_dorm_360",
      name: "Male Dormitory (Block 360)",
      type: "dorm",
      coords: [
        [8.564371, 39.286311],
        [8.564143, 39.286311],
        [8.564127, 39.286697],
        [8.564355, 39.286708],
      ],
      details:
        "<b>Male Dormitory</b><br>Located in the southern residential cluster near the central academic path.",
    },

    {
      id: "373",
      name: "Male Dormitory",
      type: "dorm",
      coords: [
        [8.568058, 39.294642],
        [8.568052, 39.295055],
        [8.567814, 39.29506],
        [8.567829, 39.294642],
      ],
      details: "<b>Student Housing</b><br>Male student residential block.",
    },
    {
      id: "astu_stadium",
      name: "ASTU Stadium",
      type: "admin",
      coords: [
        [8.566312, 39.294379],
        [8.56636, 39.294626],
        [8.566339, 39.294845],
        [8.566238, 39.295017],
        [8.566132, 39.295141],
        [8.565978, 39.295194],
        [8.56583, 39.295232],
        [8.565342, 39.295232],
        [8.565029, 39.295232],
        [8.564875, 39.295205],
        [8.564748, 39.295167],
        [8.564636, 39.295082],
        [8.564525, 39.294937],
        [8.564445, 39.294679],
        [8.564461, 39.294438],
        [8.564647, 39.294196],
        [8.564806, 39.294105],
        [8.565002, 39.294051],
        [8.565374, 39.294057],
        [8.565787, 39.294078],
        [8.566021, 39.294127],
        [8.566196, 39.294245],
        [8.566196, 39.294245],
      ],
      details: "<b>ASTU Stadium</b><br>Main sports facility and stadium.",
    },
    {
      id: "astu_basketball_court",
      name: "Basketball Court",
      type: "admin",
      coords: [
        [8.565331, 39.292995],
        [8.565336, 39.293681],
        [8.565055, 39.293756],
        [8.564785, 39.293708],
        [8.564774, 39.293],
        [8.565039, 39.292973],
        [8.565034, 39.292973],
      ],
      details: "<b>Basketball Court</b><br>Outdoor sports facility.",
    },
    {
      id: "astu_detailed_perimeter",
      name: "ASTU Campus Boundary",
      type: "boundary",
      coords: [
        [8.567121, 39.286498],
        [8.567164, 39.289245],
        [8.568797, 39.290179],
        [8.568988, 39.291176],
        [8.569062, 39.292121],
        [8.569582, 39.292282],
        [8.571438, 39.292546],
        [8.570253, 39.295399],
        [8.567208, 39.295429],
        [8.562417, 39.29558],
        [8.558395, 39.295653],
        [8.558243, 39.295385],
        [8.556238, 39.294849],
        [8.555897, 39.294173],
        [8.555494, 39.293829],
        [8.556478, 39.291251],
        [8.557373, 39.289043],
        [8.559467, 39.28385],
        [8.559511, 39.283837],
        [8.559511, 39.283837],
        [8.559511, 39.283837],
      ],
      details:
        "<b>ASTU Campus Boundary</b><br>Official Adama Science and Technology University Perimeter.",
    },
  ],
};
