// Initial Seed Data for MIZT Portal (Persisted in localStorage)

const INITIAL_SPECIES = [
  {
    id: "sp-1",
    commonName: "Asiatic Lion",
    scientificName: "Panthera leo persica",
    kingdom: "Animalia",
    subkingdom: "Eumetazoa",
    phylum: "Chordata",
    className: "Mammalia",
    order: "Carnivora",
    family: "Felidae",
    genus: "Panthera",
    species: "Panthera leo",
    subspecies: "Panthera leo persica",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Slightly smaller than African lions with a noticeable fold of skin running along its belly.",
      "Males have a sparser mane on top of the head so their ears remain visible.",
      "Found exclusively in the Gir Forest and surrounding protected areas of Gujarat, India.",
      "Lives in smaller social prides compared to African savannah lions."
    ],
    recordedBy: "MIZT Taxonomy Team"
  },
  {
    id: "sp-2",
    commonName: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    kingdom: "Animalia",
    subkingdom: "Eumetazoa",
    phylum: "Chordata",
    className: "Reptilia",
    order: "Testudines",
    family: "Cheloniidae",
    genus: "Chelonia",
    species: "Chelonia mydas",
    subspecies: "Chelonia mydas mydas",
    image: "https://images.unsplash.com/photo-1591025207163-942350e47db2?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Named for the greenish color of its body fat caused by a seagrass and algae diet.",
      "Cannot pull its head inside its shell like land tortoises.",
      "Migrates hundreds of kilometers between feeding grounds and nesting beaches.",
      "Keeps coastal seagrass beds healthy by grazing on older grass blades."
    ],
    recordedBy: "Marine Biology Wing"
  },
  {
    id: "sp-3",
    commonName: "Barn Owl",
    scientificName: "Tyto alba",
    kingdom: "Animalia",
    subkingdom: "Eumetazoa",
    phylum: "Chordata",
    className: "Aves",
    order: "Strigiformes",
    family: "Tytonidae",
    genus: "Tyto",
    species: "Tyto alba",
    subspecies: "Tyto alba stertens",
    image: "https://images.unsplash.com/photo-1503656142023-618e7d1f435a?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Recognizable by its pale, heart-shaped facial disc that funnels sound directly to its ears.",
      "Flies almost silently thanks to specialized fringed wing feathers.",
      "Hunts rodents in complete darkness using asymmetric ear placement for pinpoint accuracy.",
      "Produces a long, raspy screech rather than a typical owl hoot."
    ],
    recordedBy: "Avian Survey Group"
  },
  {
    id: "sp-4",
    commonName: "Malabar Tree Frog",
    scientificName: "Rhacophorus malabaricus",
    kingdom: "Animalia",
    subkingdom: "Eumetazoa",
    phylum: "Chordata",
    className: "Amphibia",
    order: "Anura",
    family: "Rhacophoridae",
    genus: "Rhacophorus",
    species: "Rhacophorus malabaricus",
    subspecies: "Endemic to Western Ghats",
    image: "https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Bright green gliding frog endemic to the rainforests of the Western Ghats.",
      "Uses large webbed toes like parachutes to glide between high tree branches.",
      "Builds foam nests on leaves overhanging water so tadpoles drop safely when hatched."
    ],
    recordedBy: "Herpetology Cell"
  },
  {
    id: "sp-5",
    commonName: "Bioluminescent Mycena",
    scientificName: "Mycena chlorophos",
    kingdom: "Fungi",
    subkingdom: "Dikarya",
    phylum: "Basidiomycota",
    className: "Agaricomycetes",
    order: "Agaricales",
    family: "Mycenaceae",
    genus: "Mycena",
    species: "Mycena chlorophos",
    subspecies: "N/A",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Emits a natural pale green glow at night through a chemical reaction (luciferin-luciferase).",
      "Grows on damp fallen twigs and bark during monsoon nights.",
      "Its glow attracts nocturnal insects that help disperse mushroom spores."
    ],
    recordedBy: "Mycology & Botany Circle"
  },
  {
    id: "sp-6",
    commonName: "Neelakurinji",
    scientificName: "Strobilanthes kunthiana",
    kingdom: "Plantae",
    subkingdom: "Tracheobionta",
    phylum: "Magnoliophyta",
    className: "Magnoliopsida",
    order: "Lamiales",
    family: "Acanthaceae",
    genus: "Strobilanthes",
    species: "Strobilanthes kunthiana",
    subspecies: "Endemic Shola Shrub",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Famous shrub of the Western Ghats that blooms only once every 12 years.",
      "Turns entire mountain slopes purplish-blue during mass flowering.",
      "After blooming and setting seeds, the parent plants naturally die off."
    ],
    recordedBy: "Flora Documentation Unit"
  },
  {
    id: "sp-7",
    commonName: "Giant Kelp / Brown Alga",
    scientificName: "Macrocystis pyrifera",
    kingdom: "Protista",
    subkingdom: "Chromista",
    phylum: "Ochrophyta",
    className: "Phaeophyceae",
    order: "Laminariales",
    family: "Laminariaceae",
    genus: "Macrocystis",
    species: "Macrocystis pyrifera",
    subspecies: "N/A",
    image: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "One of the fastest-growing organisms on Earth, growing up to 60 cm per day.",
      "Uses gas-filled bladders (pneumatocysts) to stay upright toward sunlight.",
      "Forms dense underwater forests sheltering hundreds of marine species."
    ],
    recordedBy: "Marine Biology Wing"
  },
  {
    id: "sp-8",
    commonName: "Spirulina Cyanobacterium",
    scientificName: "Arthrospira platensis",
    kingdom: "Monera",
    subkingdom: "Eubacteria",
    phylum: "Cyanobacteria",
    className: "Cyanophyceae",
    order: "Oscillatoriales",
    family: "Microcoleaceae",
    genus: "Arthrospira",
    species: "Arthrospira platensis",
    subspecies: "N/A",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=700&q=80",
    bullets: [
      "Microscopic spiral-shaped blue-green bacterium that performs photosynthesis.",
      "Thrives in alkaline, mineral-rich lakes.",
      "Rich in protein and vitamins, studied globally for sustainable nutrition."
    ],
    recordedBy: "Microbiology Lab"
  }
];

const SPECIAL_WILDLIFE_DAYS = {
  "03-03": "World Wildlife Day",
  "03-21": "International Day of Forests",
  "04-22": "Earth Day",
  "05-22": "International Day for Biological Diversity",
  "06-05": "World Environment Day",
  "06-08": "World Oceans Day",
  "07-29": "Global Tiger Day",
  "08-12": "World Elephant Day",
  "10-04": "World Animal Day",
  "12-16": "MIZT Annual Field Chronicle Day"
};

const INITIAL_SCRAPBOOK = {
  "2026-12-16": [
    {
      type: "polaroid",
      caption: "Batch 2026 Field Microscopy & Canopy Survey at Bethany Hills",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
      author: "Sem 3 Zoology Batch"
    },
    {
      type: "essay",
      title: "Morning Bird & Herpetofauna Walk",
      body: "Our team documented 14 avian species and 3 endemic amphibians around the campus grove before 8:30 AM. Students sketched feather structures and logged micro-habitat humidity levels.",
      author: "MIZT Field Team"
    }
  ],
  "2026-07-29": [
    {
      type: "polaroid",
      caption: "Global Tiger Day Awareness Exhibition & Poster Walk",
      image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=80",
      author: "PG 1st Year"
    }
  ]
};

const INITIAL_GALLERY = [
  {
    title: "Western Ghats Tree Frog",
    location: "Ponmudi, Kerala",
    author: "Arjun K (Sem 5)",
    image: "https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Pelagic Green Turtle",
    location: "Vizhinjam Coast",
    author: "Meera S (PG 2nd Year)",
    image: "https://images.unsplash.com/photo-1591025207163-942350e47db2?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Monarch Wing Macro",
    location: "Mar Ivanios Campus",
    author: "Rahul V (Sem 3)",
    image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Nocturnal Barn Owl",
    location: "Bethany Hills",
    author: "Sneha M (Alumni 2024)",
    image: "https://images.unsplash.com/photo-1503656142023-618e7d1f435a?auto=format&fit=crop&w=600&q=80"
  }
];

const INITIAL_RESEARCH = [
  {
    title: "Amphibian Microhabitat Preferences in Southern Western Ghats",
    author: "Meera S & Dr. Thomas K",
    domain: "Herpetology & Ecology",
    date: "November 2026",
    abstract: "An empirical assessment of canopy cover, leaf-litter moisture, and stream proximity influencing Rhacophorid frog distribution across elevation gradients."
  },
  {
    title: "Avian Diversity & Urban Green Corridors in Thiruvananthapuram",
    author: "Arjun K, Rahul V",
    domain: "Ornithology",
    date: "September 2026",
    abstract: "Year-long point-count survey comparing resident and migratory bird species richness inside Mar Ivanios campus hills versus adjacent urban zones."
  }
];

const INITIAL_MAGAZINES = [
  {
    id: "mag-2026",
    title: "BIO-CHRONICLE 2026",
    subtitle: "Wilderness, Taxonomy & Student Field Notes",
    pages: [
      {
        heading: "BIO-CHRONICLE — ISSUE 01",
        body: "Welcome to the official digital flipbook magazine of MIZT (Mar Ivanios Zoology Team). Inside these pages are field expeditions, conservation essays, and student discoveries from 2026.",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=80"
      },
      {
        heading: "Guardians of the Canopy",
        body: "The Western Ghats harbor over 300 endemic vertebrate species. Our student teams conducted seasonal transect walks to map arboreal frogs, pit vipers, and understory butterflies.",
        image: "https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=600&q=80"
      },
      {
        heading: "Beneath the Arabian Sea",
        body: "Marine biology students studied coastal tide pools and sea turtle nesting corridors along the Kerala coast, highlighting the urgent need to curb marine microplastics.",
        image: "https://images.unsplash.com/photo-1591025207163-942350e47db2?auto=format&fit=crop&w=600&q=80"
      },
      {
        heading: "Looking Ahead — MIZT Vision",
        body: "Science for a kinder planet. Join our upcoming taxonomy workshops, contribute to the 5 Kingdoms archive, and preserve every field memory.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80"
      }
    ]
  }
];
