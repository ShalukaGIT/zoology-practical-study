window.ZOO_DATA = [
  {
    "id": "p01",
    "code": "Prac 01",
    "shortTitle": "Microscopy",
    "title": "Microscopic Techniques & Micrometry",
    "date": "21/10/2025",
    "lecturer": "Snr. Prof. Suneetha Gunawickrama",
    "objectives": [
      "Provide practical knowledge on microscopic techniques and micrometry (measuring the size of microscopic objects)."
    ],
    "outcomes": [
      "Use microscopes for various applications and measure microscopic objects accurately."
    ],
    "concepts": [
      {
        "title": "Microscope Types & Accessories",
        "bullets": [
          "Simple microscope; Light microscopes (Advanced compound, Stereo, Multi-viewing); Electron microscopy.",
          "Accessories: Drawing unit, microscopic imaging, and video-assisted display.",
          "Key concepts: Magnification = Eyepiece (EP) × Objective (OL): 10×4 (low), 10×10 (medium), 10×40 (high), 10×100 (1000× with oil immersion).",
          "Resolution (resolving power): Smallest distance between two objects that still appear distinct (~200 nm max for compound microscope, limited by visible light wavelength 400–700 nm). Increasing magnification alone blurs without improving resolution.",
          "Lateral inversion: Image appears inverted/reversed under compound microscope.",
          "Activity: Prepare a wet mount of cheek squamous cells and report observations."
        ]
      },
      {
        "title": "Micrometry Calibration & Formula",
        "bullets": [
          "Ocular micrometer (EP scale): Glass disc etched with equal uncalibrated divisions placed below eyepiece lens; rotates with EP lens.",
          "Stage micrometer (SP scale): Fixed rectangular slide with known divisions (typically 2 mm long = 100 units × 0.01 mm = 10 µm per unit).",
          "Step 1 (Calibrate): Superimpose EP and SP scales at chosen OL power. Count EP units matching SP units (e.g., 10 EP = 15 SP → 1 EP = (15/10) × 0.01 mm).",
          "Step 2 (Measure): Replace stage micrometer with specimen slide at the SAME magnification. Read specimen length in EP units (Y).",
          "Formula: Real length = Y × (SP/EP) × 0.01 mm (multiply by 1000 for µm). Measuring the same specimen at different OL powers should yield the same real size."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p01_compound_microscope",
        "name": "Compound Light Microscope",
        "commonName": "Parts & Light Pathway",
        "taxonomy": {
          "Topic": "Microscopy",
          "Practical": "Practical 01"
        },
        "habitat": "Laboratory instrument",
        "modeOfLife": "Optical magnification (up to 1000× oil immersion)",
        "morphology": [
          "Eyepiece (ocular lens 10×) + Objective lenses (4×, 10×, 40×, 100× oil).",
          "Visible light illumination (400–700 nm); resolution limit ~200 nm."
        ],
        "sif": [
          "Total magnification = EP power × OL power",
          "Resolution depends on light wavelength, not magnification alone",
          "Produces laterally inverted image"
        ],
        "images": [
          {
            "file": "p01_micrometry_p01_01.jpg",
            "caption": "Parts of a compound light microscope"
          },
          {
            "file": "p01_micrometry_p02_01.jpg",
            "caption": "Light pathway of a compound microscope"
          }
        ]
      }
    ]
  },
  {
    "id": "p02",
    "code": "Prac 02",
    "shortTitle": "Mitosis",
    "title": "Stages of Mitosis (Onion Root Tip)",
    "date": "2022",
    "lecturer": "Prof. Suneetha Gunawickrama",
    "objectives": [
      "Understand the process and stages of mitosis (one chromosome has two sister chromatids after S phase; mitotic nuclear division and cytokinesis produce two cells identical to the mother cell)."
    ],
    "outcomes": [
      "Identify mitotic stages and root tip regions in stained onion root tip squash preparations."
    ],
    "concepts": [
      {
        "title": "Onion Root Tip Preparation & Regions",
        "bullets": [
          "Why onion root tips? Easy to grow in large numbers; actively dividing tip cells (2n = 16); can be squashed flat into a single layer; chromosomes stain clearly with DNA-specific stains (Feulgen stain or Giemsa stain).",
          "3 Regions of Onion Root Tip: (1) Root cap (protects growing tip in soil), (2) Region of cell division / meristem (actively dividing, small cells), (3) Region of cell elongation (cells lengthen, not dividing)."
        ]
      },
      {
        "title": "Phases of Mitosis & Cytokinesis",
        "bullets": [
          "Prophase: Chromosomes condense and become visible; spindle fibers form between centrosomes at opposite poles; nuclear membrane starts disintegrating.",
          "Prometaphase (Late Prophase): Spindle microtubules attach to kinetochores at centromeres; chromosomes move toward equator.",
          "Metaphase: All chromosomes aligned on the metaphase plate, attached to opposite poles under tension.",
          "Anaphase: Centromeres split (cohesins degraded); sister chromatids pulled to opposite poles (Anaphase A) and spindle poles move apart (Anaphase B).",
          "Telophase: Chromosomes cluster at poles and decondense to chromatin; nuclear envelopes re-form; spindle disassembles.",
          "Cytokinesis: Cleavage furrow in animal cells vs. cell plate forming a cell wall in plant cells."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p02_onion_mitosis",
        "name": "Allium cepa (Onion Root Tip Mitosis)",
        "commonName": "Mitotic Stages Squash (2n = 16)",
        "taxonomy": {
          "Preparation": "Feulgen / Giemsa Squash",
          "Practical": "Practical 02"
        },
        "habitat": "Meristematic region of growing onion root tip",
        "modeOfLife": "Actively dividing plant meristem cells",
        "morphology": [
          "Three zones: root cap, region of cell division (meristem), region of cell elongation.",
          "Stages visible: Interphase, Prophase, Prometaphase, Metaphase, Anaphase, Telophase."
        ],
        "sif": [
          "Metaphase: chromosomes aligned along equatorial metaphase plate",
          "Anaphase: sister chromatids separate to opposite poles",
          "Plant cytokinesis forms a cell plate (animal cells form cleavage furrow)"
        ],
        "images": [
          {
            "file": "p02_mitosis_p01_01.jpg",
            "caption": "Regions of onion root tip"
          },
          {
            "file": "p02_mitosis_p01_02.jpg",
            "caption": "Onion root tip longitudinal diagram"
          },
          {
            "file": "p02_mitosis_p02_01.jpg",
            "caption": "Observations of onion root tip squash (mitotic stages)"
          },
          {
            "file": "p02_mitosis_p03_01.jpg",
            "caption": "Onion root tip squash micrographs (set 1)"
          },
          {
            "file": "p02_mitosis_p03_02.jpg",
            "caption": "Onion root tip squash micrographs (set 2)"
          }
        ]
      }
    ]
  },
  {
    "id": "p03",
    "code": "Prac 03",
    "shortTitle": "Histology 01",
    "title": "Histology 01: Epithelial & Digestive Tissues",
    "date": "2023",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Study covering epithelia, glandular epithelia, and histological layers of the digestive system (rat vs. toad)."
    ],
    "outcomes": [
      "Identify simple and compound covering/glandular epithelia and compare T.S. of stomach, intestine, pancreas, and liver."
    ],
    "concepts": [
      {
        "title": "4 Layers of the Alimentary Canal",
        "bullets": [
          "1. Mucosa (innermost): Epithelium layer (columnar with microvilli/brush border) + Lamina propria (reticular/areolar tissue, blood/lymph vessels) + Muscularis mucosae (smooth muscle for local folding).",
          "2. Submucosa: Collagen and elastin fibers, blood/lymph vessels, nerves, and Meissner's plexus.",
          "3. Muscularis Externa: Inner circular + outer longitudinal smooth muscle; Auerbach's plexus lies between them (coordinates peristalsis & gland secretion).",
          "4. Serosa (outermost): Areolar + adipose tissue lined by simple squamous epithelium (mesothelium)."
        ]
      },
      {
        "title": "Rat vs. Toad Stomach & Intestine",
        "bullets": [
          "Stomach: Rat has 4 layers (prominent submucosa, thick lamina propria, rugae folds & gastric pits, prominent lumen). Toad has 5 layers (includes subserosa, broad circular muscle, thin longitudinal muscle, long mucosal folds reducing lumen, rugae absent, thin submucosa).",
          "Intestine: Rat has less-branched villi, prominent lumen, Crypts of Lieberkühn in mucosa, Brunner's glands in submucosa. Toad has highly branched villi, narrow lumen, broad circular + thin longitudinal muscle."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p03_simple_squamous",
        "name": "Simple Squamous Epithelium",
        "commonName": "Simple Covering Epithelium",
        "taxonomy": {
          "Category": "Covering Epithelium",
          "Type": "Simple"
        },
        "habitat": "Lining of lung alveoli, kidney, blood vessels, heart, and mouth",
        "modeOfLife": "Diffusion and filtration",
        "morphology": [
          "Single layer of thin, flattened cells."
        ],
        "sif": [
          "Thin flattened scale-like cells with flattened nuclei",
          "Adapted for rapid diffusion and filtration"
        ],
        "images": [
          {
            "file": "p03_s05_01.jpg",
            "caption": "Simple squamous epithelium diagram"
          },
          {
            "file": "p03_s07_01.jpg",
            "caption": "Simple squamous epithelium micrograph"
          }
        ]
      },
      {
        "id": "p03_simple_cuboidal",
        "name": "Simple Cuboidal Epithelium",
        "commonName": "Simple Covering Epithelium",
        "taxonomy": {
          "Category": "Covering Epithelium",
          "Type": "Simple"
        },
        "habitat": "Glands, lining of kidney tubules, germinal epithelium of ovaries and testis",
        "modeOfLife": "Secretion and absorption",
        "morphology": [
          "Square/cuboidal cells with a spherical central nucleus."
        ],
        "sif": [
          "Cube-shaped cells with centrally placed round nucleus"
        ],
        "images": [
          {
            "file": "p03_s06_01.jpg",
            "caption": "Simple cuboidal epithelium micrograph"
          }
        ]
      },
      {
        "id": "p03_simple_columnar",
        "name": "Simple Columnar Epithelium",
        "commonName": "Simple Covering Epithelium",
        "taxonomy": {
          "Category": "Covering Epithelium",
          "Type": "Simple"
        },
        "habitat": "Lines most of the alimentary canal",
        "modeOfLife": "Absorption and secretion",
        "morphology": [
          "Elongated columnar cells with oval/elongated nuclei near the base; contains microvilli and goblet cells."
        ],
        "sif": [
          "Tall column-shaped cells with basal oval nuclei",
          "Presence of goblet cells and microvilli"
        ],
        "images": [
          {
            "file": "p03_s08_01.jpg",
            "caption": "Simple columnar epithelium diagram"
          },
          {
            "file": "p03_s09_01.jpg",
            "caption": "Simple columnar epithelium micrograph 1"
          },
          {
            "file": "p03_s09_02.jpg",
            "caption": "Simple columnar epithelium micrograph 2"
          }
        ]
      },
      {
        "id": "p03_pseudostratified",
        "name": "Pseudostratified Columnar Epithelium",
        "commonName": "Simple Covering Epithelium",
        "taxonomy": {
          "Category": "Covering Epithelium",
          "Type": "Simple (Appears Layered)"
        },
        "habitat": "Larger excretory ducts and major airways",
        "modeOfLife": "Protection and secretion",
        "morphology": [
          "Single layer of cells attached to basement membrane, but nuclei sit at different levels giving a false multi-layered appearance."
        ],
        "sif": [
          "Nuclei at staggered heights despite being a single cell layer"
        ],
        "images": [
          {
            "file": "p03_s10_01.jpg",
            "caption": "Pseudostratified epithelium diagram"
          },
          {
            "file": "p03_s11_01.jpg",
            "caption": "Pseudostratified columnar epithelium micrograph"
          }
        ]
      },
      {
        "id": "p03_stratified_squamous",
        "name": "Stratified Squamous Epithelium",
        "commonName": "Compound Covering Epithelium",
        "taxonomy": {
          "Category": "Covering Epithelium",
          "Type": "Compound"
        },
        "habitat": "Surfaces subject to mechanical abrasion (skin, oesophagus, oral cavity)",
        "modeOfLife": "Protection against abrasion",
        "morphology": [
          "Multiple cell layers; surface cells are flattened squamous."
        ],
        "sif": [
          "Multi-layered epithelium with flattened superficial cells"
        ],
        "images": [
          {
            "file": "p03_s12_01.jpg",
            "caption": "Stratified squamous epithelium diagram"
          },
          {
            "file": "p03_s12_02.jpg",
            "caption": "Stratified squamous epithelium micrograph"
          }
        ]
      },
      {
        "id": "p03_simple_alveolar",
        "name": "Simple Alveolar Gland",
        "commonName": "Poison Glands of Frog Skin",
        "taxonomy": {
          "Category": "Glandular Epithelium",
          "Type": "Simple Alveolar"
        },
        "habitat": "Frog skin (poison glands)",
        "modeOfLife": "Secretion via unbranched duct",
        "morphology": [
          "Unbranched duct with sac-like/alveolar lumen lined by secretory cells."
        ],
        "sif": [
          "Unbranched duct + flask/alveolar secretory lumen (frog skin poison gland)"
        ],
        "images": [
          {
            "file": "p03_s14_01.jpg",
            "caption": "Poison glands of frog skin micrograph 1"
          },
          {
            "file": "p03_s14_02.jpg",
            "caption": "Poison glands of frog skin micrograph 2"
          }
        ]
      },
      {
        "id": "p03_simple_tubular",
        "name": "Simple Tubular Gland",
        "commonName": "Crypts of Lieberkühn",
        "taxonomy": {
          "Category": "Glandular Epithelium",
          "Type": "Simple Tubular"
        },
        "habitat": "Intestinal mucosa (Crypts of Lieberkühn)",
        "modeOfLife": "Secretion",
        "morphology": [
          "Unbranched duct with a single straight tubular lumen."
        ],
        "sif": [
          "Straight unbranched tubular lumen in intestinal mucosa"
        ],
        "images": [
          {
            "file": "p03_s16_01.jpg",
            "caption": "Crypts of Lieberkühn micrograph 1"
          },
          {
            "file": "p03_s16_02.jpg",
            "caption": "Crypts of Lieberkühn micrograph 2"
          }
        ]
      },
      {
        "id": "p03_compound_alveolar",
        "name": "Compound Alveolar (Acinar) Structure",
        "commonName": "Alveoli of Lungs",
        "taxonomy": {
          "Category": "Glandular Epithelium",
          "Type": "Compound Alveolar"
        },
        "habitat": "Alveoli of lungs / compound exocrine glands",
        "modeOfLife": "Specialized secretion / gas exchange",
        "morphology": [
          "Branched duct system with alveolar/sac-like secretory portions."
        ],
        "sif": [
          "Branched duct + alveolar sac-like units"
        ],
        "images": [
          {
            "file": "p03_s18_01.jpg",
            "caption": "Alveoli of lungs micrograph"
          }
        ]
      },
      {
        "id": "p03_compound_tubular",
        "name": "Compound Tubular Gland",
        "commonName": "Brunner's Gland of Duodenum",
        "taxonomy": {
          "Category": "Glandular Epithelium",
          "Type": "Compound Tubular"
        },
        "habitat": "Submucosa of duodenum",
        "modeOfLife": "Alkaline mucus secretion",
        "morphology": [
          "Branched duct with tubular lumen lined by columnar epithelium."
        ],
        "sif": [
          "Branched tubular glands located in duodenal submucosa"
        ],
        "images": [
          {
            "file": "p03_s20_01.jpg",
            "caption": "Brunner's gland diagram"
          },
          {
            "file": "p03_s20_02.jpg",
            "caption": "Brunner's gland micrograph"
          }
        ]
      },
      {
        "id": "p03_stomach_rat_toad",
        "name": "T.S. of Stomach (Rat vs. Toad)",
        "commonName": "Digestive Histology",
        "taxonomy": {
          "System": "Digestive System",
          "Organ": "Stomach"
        },
        "habitat": "Mammalian (rat) vs. Amphibian (toad) GI tract",
        "modeOfLife": "Digestion & peristalsis",
        "morphology": [
          "Rat: 4 layers (serosa, muscularis externa, prominent submucosa, mucosa with thick lamina propria, rugae & gastric pits).",
          "Toad: 5 layers (includes subserosa), broad circular & thin longitudinal muscle, long mucosal folds reducing lumen, rugae absent."
        ],
        "sif": [
          "Rat stomach: 4 layers + rugae + gastric pits",
          "Toad stomach: 5 layers (subserosa) + broad circular muscle + no rugae"
        ],
        "images": [
          {
            "file": "p03_s26_01.jpg",
            "caption": "T.S. of stomach of rat (medium power)"
          },
          {
            "file": "p03_s28_01.jpg",
            "caption": "T.S. of stomach of toad (medium power)"
          }
        ]
      },
      {
        "id": "p03_intestine_rat_toad",
        "name": "T.S. of Intestine (Rat vs. Toad)",
        "commonName": "Digestive Histology",
        "taxonomy": {
          "System": "Digestive System",
          "Organ": "Intestine"
        },
        "habitat": "Mammalian (rat) vs. Amphibian (toad) GI tract",
        "modeOfLife": "Nutrient absorption",
        "morphology": [
          "Rat: 4 layers, less-branched villi, Crypts of Lieberkühn in mucosa, Brunner's glands in submucosa, prominent lumen.",
          "Toad: 4 layers, highly branched villi, narrow lumen, broad circular & thin longitudinal muscle."
        ],
        "sif": [
          "Rat intestine: prominent lumen + Crypts of Lieberkühn + Brunner's glands",
          "Toad intestine: highly branched villi + narrow lumen"
        ],
        "images": [
          {
            "file": "p03_s30_01.jpg",
            "caption": "T.S. of intestine of rat (low power)"
          },
          {
            "file": "p03_s32_01.jpg",
            "caption": "T.S. of intestine of toad (low power)"
          }
        ]
      },
      {
        "id": "p03_pancreas_rat",
        "name": "T.S. of Pancreas of Rat",
        "commonName": "Exocrine & Endocrine Gland",
        "taxonomy": {
          "System": "Digestive & Endocrine",
          "Organ": "Pancreas"
        },
        "habitat": "Abdominal cavity of rat",
        "modeOfLife": "Dual exocrine (digestive enzymes) & endocrine (hormones)",
        "morphology": [
          "Exocrine portion: closely packed secretory lobules (acini) with intralobular & intercalated ducts.",
          "Endocrine portion: pale-staining Islets of Langerhans (alpha & beta cells) scattered among acini."
        ],
        "sif": [
          "Darkly stained exocrine acini surrounding lighter Islets of Langerhans"
        ],
        "images": [
          {
            "file": "p03_s34_01.jpg",
            "caption": "T.S. of pancreas of rat (medium power)"
          },
          {
            "file": "p03_s35_01.jpg",
            "caption": "T.S. of pancreas of rat (high power)"
          }
        ]
      },
      {
        "id": "p03_liver_rat",
        "name": "T.S. of Liver of Rat",
        "commonName": "Hepatic Lobules",
        "taxonomy": {
          "System": "Digestive System",
          "Organ": "Liver"
        },
        "habitat": "Largest visceral organ",
        "modeOfLife": "Bile production, metabolism, sugar oxidation, detoxification",
        "morphology": [
          "Polygonal/hexagonal hepatic lobules formed by single-cell cords of hepatocytes.",
          "Central vein in the center; Portal triad/area at corners (hepatic portal vein, hepatic artery, bile duct)."
        ],
        "sif": [
          "Hexagonal lobules with central vein + corner portal triad (portal vein, hepatic artery, bile duct)"
        ],
        "images": [
          {
            "file": "p03_s37_01.jpg",
            "caption": "T.S. of liver of rat (medium power)"
          }
        ]
      }
    ]
  },
  {
    "id": "p04",
    "code": "Prac 04",
    "shortTitle": "Histology 02",
    "title": "Histology 02: Connective, Muscular & Nervous Tissues",
    "date": "24 & 31/05/2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Study connective tissues (areolar, adipose, hyaline cartilage, blood), muscular tissues (smooth, skeletal, cardiac), and nervous tissues (CNS, PNS)."
    ],
    "outcomes": [
      "Distinguish connective, muscular, and nervous tissue components and relate morphology to function."
    ],
    "concepts": [
      {
        "title": "Blood Composition & Neuroglia Summary",
        "bullets": [
          "Blood: 55% plasma (91.5% water, 8.5% solutes including 7% proteins) + 45% formed elements (RBCs, WBCs, platelets).",
          "CNS Neuroglia: Astrocytes (support, blood-brain barrier, interstitial fluid regulation, scar tissue), Oligodendrocytes, Microglia, Ependymal cells.",
          "PNS Neuroglia: Schwann cells (neurolemmocytes) and Satellite cells. PNS = 12 pairs cranial nerves + 31 pairs spinal nerves."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p04_areolar",
        "name": "Areolar (Loose) Connective Tissue",
        "commonName": "Proper Connective Tissue",
        "taxonomy": {
          "Tissue": "Connective Tissue",
          "Subtype": "Proper (Loose)"
        },
        "habitat": "Subcutaneous tissue of the skin (e.g., rat)",
        "modeOfLife": "Provides strength, elasticity, and support",
        "morphology": [
          "Cells: fibroblasts, macrophages, adipocytes, mast cells, plasma cells.",
          "Fibers: collagen (C), elastic (E), and reticular fibers loosely arranged in gelatinous ground substance."
        ],
        "sif": [
          "Loosely woven thick collagen bundles and thin dark elastic fibers"
        ],
        "images": [
          {
            "file": "p04_s04_01.jpg",
            "caption": "Areolar connective tissue diagram"
          },
          {
            "file": "p04_s05_01.jpg",
            "caption": "Areolar tissue micrograph (collagen C & elastic E fibers)"
          }
        ]
      },
      {
        "id": "p04_adipose",
        "name": "Adipose Tissue",
        "commonName": "Proper Connective Tissue",
        "taxonomy": {
          "Tissue": "Connective Tissue",
          "Subtype": "Proper (Adipose)"
        },
        "habitat": "Subcutaneous layer of skin (rat)",
        "modeOfLife": "Reduces heat loss and serves as energy reserve",
        "morphology": [
          "Closely packed adipocytes storing fat droplets; cytoplasm and nucleus pushed to the cell periphery (signet-ring appearance)."
        ],
        "sif": [
          "Large empty-looking fat vacuoles with nucleus pushed to the edge"
        ],
        "images": [
          {
            "file": "p04_s06_01.jpg",
            "caption": "Adipose tissue diagram"
          },
          {
            "file": "p04_s07_01.jpg",
            "caption": "Adipose tissue micrograph (medium power)"
          }
        ]
      },
      {
        "id": "p04_hyaline_cartilage",
        "name": "Hyaline Cartilage",
        "commonName": "Skeletal Connective Tissue",
        "taxonomy": {
          "Tissue": "Connective Tissue",
          "Subtype": "Skeletal (Cartilage)"
        },
        "habitat": "Trachea, larynx, bronchi, nose, ends of long bones, anterior ribs",
        "modeOfLife": "Provides movement, flexibility, and structural support",
        "morphology": [
          "Numerous chondrocytes in lacunae; homogeneous ground substance with fine collagen fibers."
        ],
        "sif": [
          "Glassy matrix with chondrocytes inside lacunae (trachea of rat)"
        ],
        "images": [
          {
            "file": "p04_s08_01.jpg",
            "caption": "Hyaline cartilage diagram"
          },
          {
            "file": "p04_s09_01.jpg",
            "caption": "Hyaline cartilage micrograph (trachea of rat)"
          }
        ]
      },
      {
        "id": "p04_blood_overview",
        "name": "Blood (RBCs, WBCs & Platelets)",
        "commonName": "Fluid Connective Tissue",
        "taxonomy": {
          "Tissue": "Connective Tissue",
          "Subtype": "Fluid (Blood)"
        },
        "habitat": "Circulatory system (human and toad blood)",
        "modeOfLife": "Oxygen transport, immunity, clotting",
        "morphology": [
          "Fluid plasma matrix (55%) containing erythrocytes (RBCs), leucocytes (WBCs), and thrombocytes (platelets)."
        ],
        "sif": [
          "Human RBCs are enucleated biconcave discs vs. nucleated oval RBCs in toad"
        ],
        "images": [
          {
            "file": "p04_s10_01.jpg",
            "caption": "Blood smear & formed elements"
          },
          {
            "file": "p04_s11_01.jpg",
            "caption": "Blood cells comparison"
          }
        ]
      },
      {
        "id": "p04_eosinophil",
        "name": "Eosinophil",
        "commonName": "Granulocyte WBC",
        "taxonomy": {
          "Tissue": "Blood (WBC)",
          "Group": "Granulocyte"
        },
        "habitat": "Circulating blood",
        "modeOfLife": "Phagocytoses antigen-antibody complexes; destroys parasites; increases in allergies",
        "morphology": [
          "Bi-lobed nucleus; coarse acidophilic (red/orange) granules containing MBP enzymes."
        ],
        "sif": [
          "Bi-lobed nucleus + coarse bright acidophilic granules"
        ],
        "images": [
          {
            "file": "p04_s12_01.jpg",
            "caption": "Eosinophil micrograph"
          }
        ]
      },
      {
        "id": "p04_basophil",
        "name": "Basophil",
        "commonName": "Granulocyte WBC",
        "taxonomy": {
          "Tissue": "Blood (WBC)",
          "Group": "Granulocyte"
        },
        "habitat": "Circulating blood",
        "modeOfLife": "Secretes heparin, serotonin, and histamine for inflammation",
        "morphology": [
          "Usually bi-lobed nucleus often obscured by large deep-purple basophilic granules."
        ],
        "sif": [
          "Large deep-purple granules covering the nucleus"
        ],
        "images": [
          {
            "file": "p04_s13_01.jpg",
            "caption": "Basophil micrograph"
          }
        ]
      },
      {
        "id": "p04_neutrophil",
        "name": "Neutrophil",
        "commonName": "Granulocyte WBC",
        "taxonomy": {
          "Tissue": "Blood (WBC)",
          "Group": "Granulocyte"
        },
        "habitat": "Circulating blood (short lifespan: a few hours)",
        "modeOfLife": "Phagocytosis of bacteria",
        "morphology": [
          "Multi-lobed (2–5 lobes) nucleus; small enzyme-containing granules."
        ],
        "sif": [
          "2–5 lobed polymorphic nucleus"
        ],
        "images": [
          {
            "file": "p04_s14_01.jpg",
            "caption": "Neutrophil micrograph"
          }
        ]
      },
      {
        "id": "p04_lymphocyte",
        "name": "Lymphocyte",
        "commonName": "Agranulocyte WBC",
        "taxonomy": {
          "Tissue": "Blood (WBC)",
          "Group": "Agranulocyte"
        },
        "habitat": "Lymphoid tissue, bone marrow, blood",
        "modeOfLife": "Adaptive immunity (B cells → plasma cells; T cells; NK cells against viruses)",
        "morphology": [
          "Large round dark nucleus surrounded by a thin rim of cytoplasm."
        ],
        "sif": [
          "Large spherical nucleus filling most of the cell + thin ring of cytoplasm"
        ],
        "images": [
          {
            "file": "p04_s15_01.jpg",
            "caption": "Lymphocyte micrograph"
          }
        ]
      },
      {
        "id": "p04_monocyte",
        "name": "Monocyte",
        "commonName": "Agranulocyte WBC",
        "taxonomy": {
          "Tissue": "Blood (WBC)",
          "Group": "Agranulocyte"
        },
        "habitat": "Blood (20–30 hrs) → tissues as macrophages",
        "modeOfLife": "Phagocytosis after differentiating into macrophages",
        "morphology": [
          "Largest WBC with a single kidney-shaped (horseshoe) nucleus."
        ],
        "sif": [
          "Single large kidney-shaped nucleus"
        ],
        "images": [
          {
            "file": "p04_s16_01.jpg",
            "caption": "Monocyte micrograph"
          }
        ]
      },
      {
        "id": "p04_smooth_muscle",
        "name": "Smooth Muscle Tissue",
        "commonName": "Non-striated Involuntary Muscle",
        "taxonomy": {
          "Tissue": "Muscular Tissue",
          "Type": "Smooth"
        },
        "habitat": "Walls of hollow organs (e.g., stomach of rat)",
        "modeOfLife": "Slow, involuntary contraction",
        "morphology": [
          "Non-striated spindle-shaped individual cells surrounded by reticular fibers and basal lamina; poorly developed sarcomeres."
        ],
        "sif": [
          "No cross-striations; spindle cells with single central nucleus"
        ],
        "images": [
          {
            "file": "p04_s17_01.jpg",
            "caption": "Smooth muscle tissue"
          }
        ]
      },
      {
        "id": "p04_skeletal_muscle",
        "name": "Skeletal Muscle Tissue",
        "commonName": "Striated Voluntary Muscle",
        "taxonomy": {
          "Tissue": "Muscular Tissue",
          "Type": "Skeletal"
        },
        "habitat": "Attached to skeleton (40% of body mass; striated muscle of rat)",
        "modeOfLife": "Rapid, voluntary contraction (higher brain control)",
        "morphology": [
          "Very long unbranched multinucleated cylindrical fibers with prominent cross-striations."
        ],
        "sif": [
          "Cross-striations + peripheral multiple nuclei in long parallel fibers"
        ],
        "images": [
          {
            "file": "p04_s18_01.jpg",
            "caption": "Skeletal muscle diagram"
          },
          {
            "file": "p04_s19_01.jpg",
            "caption": "Skeletal muscle micrograph (rat)"
          }
        ]
      },
      {
        "id": "p04_cardiac_muscle",
        "name": "Cardiac Muscle Tissue",
        "commonName": "Striated Involuntary Heart Muscle",
        "taxonomy": {
          "Tissue": "Muscular Tissue",
          "Type": "Cardiac"
        },
        "habitat": "Heart of rat",
        "modeOfLife": "Myogenic involuntary contraction (regulated by endocrine/nervous systems)",
        "morphology": [
          "Branched striated fibers; 40% of cytoplasm is mitochondria (vs. 10% in skeletal); connected by intercalated discs."
        ],
        "sif": [
          "Intercalated discs for intercellular communication + branched fibers"
        ],
        "images": [
          {
            "file": "p04_s20_01.jpg",
            "caption": "Cardiac muscle micrograph"
          },
          {
            "file": "p04_s20_02.jpg",
            "caption": "Cardiac muscle diagram showing intercalated discs"
          }
        ]
      },
      {
        "id": "p04_nervous_tissue",
        "name": "Nervous Tissue (CNS & PNS)",
        "commonName": "Neurons & Neuroglia",
        "taxonomy": {
          "Tissue": "Nervous Tissue",
          "Divisions": "CNS & PNS"
        },
        "habitat": "CNS (Brain & Spinal cord of rat); PNS (Nerves & ganglia of rat)",
        "modeOfLife": "Sensory monitoring, integration, and motor response",
        "morphology": [
          "CNS develops from ectoderm above notochord; PNS includes 12 pairs cranial + 31 pairs spinal nerves.",
          "Two cell types: Neurons (information processing/transfer) and Neuroglia (support/protection)."
        ],
        "sif": [
          "CNS glia: astrocytes, oligodendrocytes, microglia, ependymal cells",
          "PNS glia: Schwann cells and satellite cells"
        ],
        "images": [
          {
            "file": "p04_s22_01.jpg",
            "caption": "Central nervous system (CNS) micrograph"
          },
          {
            "file": "p04_s24_01.jpg",
            "caption": "Peripheral nervous system (PNS) nerve micrograph"
          }
        ]
      }
    ]
  },
  {
    "id": "p05",
    "code": "Prac 05",
    "shortTitle": "Histology 03",
    "title": "Histology 03: Digestive & Reproductive Systems",
    "date": "31/05/2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Distinguish and describe tissues in the digestive system and reproductive system (rat vs. toad)."
    ],
    "outcomes": [
      "Compare T.S. of testis and ovary between rat (mammal) and toad (amphibian) alongside GI tract organs."
    ],
    "concepts": [
      {
        "title": "Rat vs. Toad Testis & Ovary Comparison",
        "bullets": [
          "Testis: Rat has highly coiled seminiferous tubules lined by stratified germinal epithelium with ordered sperm development (spermatogonia → spermatocytes → spermatids → sperm clusters attached to Sertoli cells). Toad has cuboidal germinal epithelium, sperm bundles with NO developmental order, and NO Sertoli cells.",
          "Ovary: Rat is a flattened oval organ encapsulated by tunica albuginea; follicles surrounded by theca; fluid-filled follicular cavity around ovum. Toad ovary is encapsulated by theca externa; follicles surrounded by theca interna; each ovum has yolky granular cytoplasm."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p05_testis_rat",
        "name": "T.S. of Testis of Rat",
        "commonName": "Mammalian Male Gonad",
        "taxonomy": {
          "System": "Reproductive System",
          "Organ": "Testis (Rat)"
        },
        "habitat": "Male reproductive system of rat",
        "modeOfLife": "Spermatogenesis & testosterone production (Leydig cells)",
        "morphology": [
          "Packed with highly convoluted seminiferous tubules lined by stratified germinal epithelium.",
          "Ordered layers: spermatogonia → spermatocytes → spermatids → spermatozoa clustered around Sertoli cells; Leydig cells in interstitial space."
        ],
        "sif": [
          "Sertoli cells present supporting sperm clusters",
          "Ordered spermatogenic stages from basement membrane to lumen"
        ],
        "images": [
          {
            "file": "p05_s22_01.jpg",
            "caption": "T.S. of testis of rat (medium power)"
          },
          {
            "file": "p05_s22_02.jpg",
            "caption": "T.S. of testis of rat (high power)"
          },
          {
            "file": "p05_s34_01.jpg",
            "caption": "Rat testis comparison view"
          }
        ]
      },
      {
        "id": "p05_testis_toad",
        "name": "T.S. of Testis of Toad",
        "commonName": "Amphibian Male Gonad",
        "taxonomy": {
          "System": "Reproductive System",
          "Organ": "Testis (Toad)"
        },
        "habitat": "Male reproductive system of toad",
        "modeOfLife": "Spermatogenesis",
        "morphology": [
          "Seminiferous tubules lined by cuboidal germinal epithelium; bundles of spermatozoa in lumen with no developmental order.",
          "Connective tissue contains blood vessels and Leydig cells."
        ],
        "sif": [
          "Sertoli cells ABSENT",
          "Sperm arranged in bundles with no ordered developmental gradient"
        ],
        "images": [
          {
            "file": "p05_s24_01.jpg",
            "caption": "T.S. of testis of toad (high power)"
          },
          {
            "file": "p05_s34_02.jpg",
            "caption": "Toad testis comparison view"
          }
        ]
      },
      {
        "id": "p05_ovary_rat",
        "name": "T.S. of Ovary of Rat",
        "commonName": "Mammalian Female Gonad",
        "taxonomy": {
          "System": "Reproductive System",
          "Organ": "Ovary (Rat)"
        },
        "habitat": "Female reproductive system of rat",
        "modeOfLife": "Oogenesis & hormone secretion",
        "morphology": [
          "Flattened oval organ encapsulated by tunica albuginea, lined by germinal epithelium.",
          "Numerous developing follicles in ovarian stroma surrounded by theca; fluid-filled follicular cavity."
        ],
        "sif": [
          "Encapsulated by tunica albuginea",
          "Fluid-filled follicular cavity (antrum) surrounding ovum"
        ],
        "images": [
          {
            "file": "p05_s26_01.jpg",
            "caption": "T.S. of ovary of rat (medium power)"
          },
          {
            "file": "p05_s36_01.jpg",
            "caption": "Rat ovary comparison view"
          }
        ]
      },
      {
        "id": "p05_ovary_toad",
        "name": "T.S. of Ovary of Toad",
        "commonName": "Amphibian Female Gonad",
        "taxonomy": {
          "System": "Reproductive System",
          "Organ": "Ovary (Toad)"
        },
        "habitat": "Female reproductive system of toad",
        "modeOfLife": "Oogenesis (yolky eggs)",
        "morphology": [
          "Encapsulated by theca externa and lined by germinal epithelium; follicles at various developmental stages surrounded by theca interna.",
          "Large ovarian cavity; each ovum has a nucleolus surrounded by yolky granular cytoplasm."
        ],
        "sif": [
          "Ovum filled with yolky granular cytoplasm (no fluid-filled antrum)",
          "Ovarian cavity and follicles surrounded by theca interna"
        ],
        "images": [
          {
            "file": "p05_s28_01.jpg",
            "caption": "T.S. of ovary of toad (high power)"
          },
          {
            "file": "p05_s36_02.jpg",
            "caption": "Toad ovary comparison view"
          }
        ]
      }
    ]
  },
  {
    "id": "p06",
    "code": "Prac 06",
    "shortTitle": "Chick Embryo",
    "title": "Embryology 02: Chick Embryo Development",
    "date": "25/11/2025",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Study the structure of an avian egg and embryonic development of the chick at 24h, 36h, 48h, and 72h incubation."
    ],
    "outcomes": [
      "Compare somite counts, embryo shape, brain, eyes, heart, circulation, visceral pouches, limbs, tail, and extra-embryonic membranes across 24h–72h."
    ],
    "concepts": [
      {
        "title": "Avian Egg Structure & 21-Day Incubation Timeline",
        "bullets": [
          "Avian egg: Oval (3 cm wide × 5 cm long); shell is 95% CaCO3, porous for gas exchange (soft when freshly laid, soon hard/brittle); yolk concentrated at one pole; fertilization in uppermost oviduct.",
          "Day 1: 16h resemblance to chick embryo; 18h alimentary tract; 20h vertebral column; 21h nervous system; 22h head; 24h eye.",
          "Day 2–3: 25h heart begins; 35h ear; 42h heart beats; 60h nose; 62h legs; 63h wings.",
          "Days 4–21: Day 4 tongue; Day 5 sex differentiation; Day 6 beak; Day 8 feathers; Day 10 beak hardens; Day 13 scales/claws; Day 17 beak turns to air cell; Day 19–20 yolk sac enters body cavity; Day 21 hatching."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p06_24h",
        "name": "24-Hour Incubated Chick Embryo (W.M.)",
        "commonName": "7–8 Somite Pairs",
        "taxonomy": {
          "Practical": "Embryology 02",
          "Stage": "24 Hours"
        },
        "habitat": "Incubated avian egg",
        "modeOfLife": "Early neurulation & somitogenesis",
        "morphology": [
          "7–8 pairs of somites; embryo is erect; primitive streak is clear.",
          "Two distinct regions: area opaca (dark outer) and area pellucida (light inner).",
          "Head fold and primitive nervous system present; notochord forms a rod from anterior region to primitive streak."
        ],
        "sif": [
          "7–8 pairs of somites + erect embryo",
          "Clear primitive streak, Hensen's node, area opaca & area pellucida"
        ],
        "images": [
          {
            "file": "p06_24h_photo.jpg",
            "caption": "24h chick embryo whole mount"
          },
          {
            "file": "p06_24h_diagram.jpg",
            "caption": "24h chick embryo labelled diagram"
          },
          {
            "file": "p06_24h_comments.jpg",
            "caption": "24h chick embryo lab notes"
          },
          {
            "file": "p06_notes_1.jpg",
            "caption": "Egg structure & Day 1 notes"
          }
        ]
      },
      {
        "id": "p06_36h",
        "name": "36-Hour Incubated Chick Embryo (W.M. & T.S.)",
        "commonName": "12–17 Somite Pairs",
        "taxonomy": {
          "Practical": "Embryology 02",
          "Stage": "36 Hours"
        },
        "habitat": "Incubated avian egg",
        "modeOfLife": "Brain & heart differentiation",
        "morphology": [
          "12–17 pairs of somites; embryo slightly enlarged; primitive streak reduced (visible at tail end).",
          "Brain differentiated into forebrain (prosencephalon), midbrain (mesencephalon), and hindbrain (rhombencephalon).",
          "Heart well developed and heartbeat begun; optic vesicles appear as paired outgrowths; pair of vitelline veins/arteries.",
          "T.S. heart region: hindbrain, pharynx, notochord, amniotic fold, paired dorsal aortae, anterior cardinal veins, heart below pharynx."
        ],
        "sif": [
          "12–17 somite pairs; 3-part brain; optic vesicles; beating tubular heart",
          "Slight cranial torsion beginning"
        ],
        "images": [
          {
            "file": "p06_36h_photo.jpg",
            "caption": "36h chick embryo whole mount"
          },
          {
            "file": "p06_36h_diagram.jpg",
            "caption": "36h chick embryo labelled diagram"
          },
          {
            "file": "p06_36h_comments.jpg",
            "caption": "36h chick embryo lab notes"
          },
          {
            "file": "p06_notes_2.jpg",
            "caption": "Day 2–21 & 24h notes"
          }
        ]
      },
      {
        "id": "p06_48h",
        "name": "48-Hour Incubated Chick Embryo (W.M. & T.S.)",
        "commonName": "25–27 Somite Pairs",
        "taxonomy": {
          "Practical": "Embryology 02",
          "Stage": "48 Hours"
        },
        "habitat": "Incubated avian egg",
        "modeOfLife": "Active circulation & torsion/flexure",
        "morphology": [
          "25–27 pairs of somites; embryo elongated with cranial/cervical flexure and torsion.",
          "Heart differentiated into auricle (atrium) and ventricle; active blood circulation.",
          "Brain divided into regions; 3 visceral pouches; well-developed eyes with optic cup and lens; vitelline artery and vein.",
          "T.S. heart region: notochord between neural tube and dorsal aorta; ductus Cuvieri, amnion, chorion, secondary amniotic folds."
        ],
        "sif": [
          "25–27 somite pairs; heart divided into auricle & ventricle",
          "3 visceral pouches + optic cup with lens + auditory vesicle"
        ],
        "images": [
          {
            "file": "p06_48h_photo.jpg",
            "caption": "48h chick embryo whole mount"
          },
          {
            "file": "p06_48h_diagram.jpg",
            "caption": "48h chick embryo labelled diagram"
          },
          {
            "file": "p06_48h_comments.jpg",
            "caption": "48h chick embryo lab notes"
          },
          {
            "file": "p06_notes_3.jpg",
            "caption": "36h & 48h T.S. and W.M. notes"
          }
        ]
      },
      {
        "id": "p06_72h",
        "name": "72-Hour Incubated Chick Embryo (W.M.)",
        "commonName": "28–35 Somite Pairs (Limb Buds)",
        "taxonomy": {
          "Practical": "Embryology 02",
          "Stage": "72 Hours"
        },
        "habitat": "Incubated avian egg",
        "modeOfLife": "Organogenesis & limb bud formation",
        "morphology": [
          "35+ somites; pronounced torsion and flexure (C-shaped).",
          "5-region brain (telencephalon, diencephalon, mesencephalon, metencephalon, myelencephalon); olfactory pit, eye lens, auditory vesicle.",
          "4 visceral pouches & arches; forelimb (wing) bud and hindlimb bud; tail bud; allantoic vesicle & stalk; amnion covering embryo."
        ],
        "sif": [
          "Forelimb and hindlimb buds clearly visible",
          "4 visceral pouches, allantoic vesicle, and 5-part brain"
        ],
        "images": [
          {
            "file": "p06_72h_photo.jpg",
            "caption": "72h chick embryo whole mount"
          },
          {
            "file": "p06_72h_diagram.jpg",
            "caption": "72h chick embryo labelled diagram"
          },
          {
            "file": "p06_extra_photo1.jpg",
            "caption": "Chick embryo lab view 1"
          },
          {
            "file": "p06_extra_photo2.jpg",
            "caption": "Chick embryo lab view 2"
          }
        ]
      }
    ]
  },
  {
    "id": "p07",
    "code": "Prac 07",
    "shortTitle": "Protozoa",
    "title": "Diversity of Protozoans",
    "date": "30/08/2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Learn the classification, morphology, adaptations, and diversity of protozoans."
    ],
    "outcomes": [
      "Describe the morphological and ecological diversity of Protozoans across 7 phyla."
    ],
    "concepts": [],
    "specimens": [
      {
        "id": "p07_amoeba",
        "name": "Amoeba sp.",
        "commonName": "Amoeba",
        "taxonomy": {
          "Phylum": "Amoebozoa",
          "Class": "Tubulinea",
          "Order": "Tubulinida",
          "Family": "Amoebidae",
          "Genus": "Amoeba"
        },
        "habitat": "Bottom mud, fresh water, and slow-running streams",
        "modeOfLife": "Free-living; locomotion by pseudopodia; asexual reproduction",
        "morphology": [
          "Irregular, constantly changing shape.",
          "Cytoplasm divided into granulated endoplasm and non-granulated ectoplasm."
        ],
        "sif": [
          "Irregular shape with finger-like pseudopodia",
          "Distinct granulated endoplasm and clear ectoplasm"
        ],
        "images": [
          {
            "file": "p07_protozoa_p06_01.jpg",
            "caption": "Amoeba sp. under high power"
          },
          {
            "file": "p07_protozoa_p06_02.jpg",
            "caption": "Labelled diagram of Amoeba sp."
          }
        ]
      },
      {
        "id": "p07_arcella",
        "name": "Arcella sp.",
        "commonName": "Shelled Amoeba",
        "taxonomy": {
          "Phylum": "Amoebozoa",
          "Class": "Tubulinea",
          "Order": "Arcellinida",
          "Family": "Arcellidae",
          "Genus": "Arcella"
        },
        "habitat": "Fresh water, mosses, and rarely in soil",
        "modeOfLife": "Free-living; locomotion by pseudopodia (lobopodia); asexual reproduction",
        "morphology": [
          "Dome-shaped chitinous/proteinaceous shell (test) with central aperture."
        ],
        "sif": [
          "Presence of a protective test (shell)",
          "Presence of lobopodia protruding from aperture"
        ],
        "images": [
          {
            "file": "p07_protozoa_p07_01.jpg",
            "caption": "Arcella sp. dorsal view under high power"
          },
          {
            "file": "p07_protozoa_p07_02.jpg",
            "caption": "Labelled diagram of Arcella sp."
          }
        ]
      },
      {
        "id": "p07_entamoeba",
        "name": "Entamoeba sp.",
        "commonName": "E. histolytica",
        "taxonomy": {
          "Phylum": "Amoebozoa",
          "Class": "Archamoebae",
          "Order": "Pelobiontida",
          "Family": "Entamoebidae",
          "Genus": "Entamoeba"
        },
        "habitat": "Intestine of man and other animals",
        "modeOfLife": "Parasitic; asexual and sexual reproduction",
        "morphology": [
          "Life cycle stages: Trophozoite, Pre-cystic stage, Uninucleate cyst, Binucleate cyst, Quadrinucleate cyst."
        ],
        "sif": [
          "Cell with rounded nucleus (1–8 nuclei)",
          "Formation of resistant quadrinucleate infective cyst"
        ],
        "images": [
          {
            "file": "p07_protozoa_p08_02.jpg",
            "caption": "Entamoeba sp. under medium power"
          },
          {
            "file": "p07_protozoa_p08_01.jpg",
            "caption": "Entamoeba histolytica life cycle stages (A–E)"
          }
        ]
      },
      {
        "id": "p07_paramecium",
        "name": "Paramecium sp.",
        "commonName": "Slipper Animalcule",
        "taxonomy": {
          "Phylum": "Ciliophora",
          "Class": "Oligohymenophorea",
          "Order": "Peniculida",
          "Family": "Parameciidae",
          "Genus": "Paramecium"
        },
        "habitat": "Fresh water, slowly running streams, and stagnant water bodies",
        "modeOfLife": "Free-living; locomotion by cilia; asexual (binary fission) & sexual (conjugation)",
        "morphology": [
          "Slipper-shaped body; anterior end blunt, posterior end pointed.",
          "Large star-shaped contractile vacuole, macronucleus and micronucleus."
        ],
        "sif": [
          "Blunt anterior end and pointed posterior end",
          "Large contractile vacuole; undergoes conjugation"
        ],
        "images": [
          {
            "file": "p07_protozoa_p09_01.jpg",
            "caption": "Paramecium sp. under high power"
          },
          {
            "file": "p07_protozoa_p09_02.jpg",
            "caption": "Labelled diagram of Paramecium sp."
          },
          {
            "file": "p07_protozoa_p10_01.jpg",
            "caption": "Conjugation of Paramecium sp. under high power"
          },
          {
            "file": "p07_protozoa_p10_02.jpg",
            "caption": "Labelled diagram of conjugation of Paramecium sp."
          }
        ]
      },
      {
        "id": "p07_vorticella",
        "name": "Vorticella sp.",
        "commonName": "Bell Animalcule",
        "taxonomy": {
          "Phylum": "Ciliophora",
          "Class": "Oligohymenophorea",
          "Order": "Sessilida",
          "Family": "Vorticellidae",
          "Genus": "Vorticella"
        },
        "habitat": "Freshwater ponds/streams attached to submerged substrates",
        "modeOfLife": "Free-living sessile form; asexual and sexual reproduction",
        "morphology": [
          "Inverted bell-shaped body with oral cilia and a long contractile stalk."
        ],
        "sif": [
          "Inverted bell-shaped body",
          "Presence of a contractile stalk for attachment"
        ],
        "images": [
          {
            "file": "p07_protozoa_p11_01.jpg",
            "caption": "Vorticella sp. under medium power"
          },
          {
            "file": "p07_protozoa_p11_02.jpg",
            "caption": "Labelled diagram of Vorticella sp."
          }
        ]
      },
      {
        "id": "p07_nyctotherus",
        "name": "Nyctotherus sp.",
        "commonName": "Frog Gut Ciliate",
        "taxonomy": {
          "Phylum": "Ciliophora",
          "Class": "Oligohymenophorea",
          "Order": "Clevelandellida",
          "Family": "Nyctotheridae",
          "Genus": "Nyctotherus"
        },
        "habitat": "Intestine of frog",
        "modeOfLife": "Parasitic/commensal; locomotion by cilia; asexual binary fission",
        "morphology": [
          "Oval, flattened body with prominent curved cytopharynx."
        ],
        "sif": [
          "Oval body with both macronucleus and micronucleus",
          "Presence of a prominent cytopharynx"
        ],
        "images": [
          {
            "file": "p07_protozoa_p12_01.jpg",
            "caption": "Nyctotherus sp. under high power"
          },
          {
            "file": "p07_protozoa_p12_02.jpg",
            "caption": "Labelled diagram of Nyctotherus sp."
          }
        ]
      },
      {
        "id": "p07_balantidium",
        "name": "Balantidium sp.",
        "commonName": "Balantidium",
        "taxonomy": {
          "Phylum": "Ciliophora",
          "Class": "Litostomatea",
          "Order": "Vestibuliferida",
          "Family": "Balantidae",
          "Genus": "Balantidium"
        },
        "habitat": "Intestine of vertebrate hosts (e.g., pigs, humans, frogs)",
        "modeOfLife": "Parasitic; locomotion by cilia",
        "morphology": [
          "Ovoid ciliated body with anterior peristome."
        ],
        "sif": [
          "Large sausage-shaped macronucleus in the middle of the body",
          "Small micronucleus nestled near the concavity of the macronucleus"
        ],
        "images": [
          {
            "file": "p07_protozoa_p13_01.jpg",
            "caption": "Balantidium sp. under high power"
          },
          {
            "file": "p07_protozoa_p13_02.jpg",
            "caption": "Labelled diagram of Balantidium sp."
          }
        ]
      },
      {
        "id": "p07_euglena",
        "name": "Euglena sp.",
        "commonName": "Euglena",
        "taxonomy": {
          "Phylum": "Euglenozoa",
          "Subphylum": "Euglenida",
          "Class": "Euglenoidea",
          "Genus": "Euglena"
        },
        "habitat": "Fresh water",
        "modeOfLife": "Free-living; locomotion by flagellum; asexual binary fission",
        "morphology": [
          "Elongated spindle-shaped body; anterior end blunt, posterior end pointed."
        ],
        "sif": [
          "Presence of stigma (eyespot)",
          "Elongated shape with blunt anterior and pointed posterior end"
        ],
        "images": [
          {
            "file": "p07_protozoa_p14_01.jpg",
            "caption": "Euglena sp. under medium power"
          },
          {
            "file": "p07_protozoa_p14_02.jpg",
            "caption": "Labelled diagram of Euglena sp."
          }
        ]
      },
      {
        "id": "p07_trypanosoma",
        "name": "Trypanosoma sp.",
        "commonName": "Blood Flagellate",
        "taxonomy": {
          "Phylum": "Euglenozoa",
          "Subphylum": "Kinetoplasta",
          "Class": "Trypanosomatidae",
          "Genus": "Trypanosoma"
        },
        "habitat": "Salivary gland of kissing bug and bloodstream / intracellular environment of mammalian host",
        "modeOfLife": "Parasitic; locomotion by flagella",
        "morphology": [
          "Slender, undulating membrane with single flagellum and kinetoplast."
        ],
        "sif": [
          "Characteristic corkscrew-like motion",
          "Undulating membrane along body margin"
        ],
        "images": [
          {
            "file": "p07_protozoa_p15_01.jpg",
            "caption": "Trypanosoma sp. under high power"
          },
          {
            "file": "p07_protozoa_p15_02.jpg",
            "caption": "Labelled diagram of Trypanosoma sp."
          },
          {
            "file": "p07_protozoa_p16_01.jpg",
            "caption": "Trypanosoma sp. blood smear view"
          }
        ]
      },
      {
        "id": "p07_trichonympha",
        "name": "Trichonympha sp.",
        "commonName": "Termite Gut Symbiont",
        "taxonomy": {
          "Phylum": "Parabasalia (listed under Euglenozoa practical)",
          "Genus": "Trichonympha"
        },
        "habitat": "Gut of termite",
        "modeOfLife": "Endosymbiotic; asexual binary fission (digests cellulose for termite)",
        "morphology": [
          "Body divided into 3 parts: Anterior (tapered, bearing apical cap), Intermediate (bell-like), Posterior (rounded, non-flagellate)."
        ],
        "sif": [
          "Numerous flagella arranged in rows",
          "Three-part body: apical cap anterior, bell-like middle, non-flagellate rounded posterior"
        ],
        "images": [
          {
            "file": "p07_protozoa_p17_01.jpg",
            "caption": "Trichonympha sp. micrograph"
          },
          {
            "file": "p07_protozoa_p17_02.jpg",
            "caption": "Labelled diagram of Trichonympha sp."
          }
        ]
      },
      {
        "id": "p07_gregarina",
        "name": "Gregarina sp.",
        "commonName": "Insect Gut Sporozoan",
        "taxonomy": {
          "Phylum": "Apicomplexa",
          "Class": "Gregarinea",
          "Genus": "Gregarina"
        },
        "habitat": "Digestive tract of insects",
        "modeOfLife": "Parasitic",
        "morphology": [
          "Body divided by a septum into two parts: Protomerite (anterior) and Deutomerite (posterior)."
        ],
        "sif": [
          "Two-part body: anterior protomerite and posterior deutomerite",
          "Posterior deutomerite contains a large nucleus"
        ],
        "images": [
          {
            "file": "p07_protozoa_p18_01.jpg",
            "caption": "Gregarina sp. under medium power"
          },
          {
            "file": "p07_protozoa_p18_02.jpg",
            "caption": "Labelled diagram of life history of Gregarina sp."
          }
        ]
      },
      {
        "id": "p07_plasmodium",
        "name": "Plasmodium sp. (Ring Stage)",
        "commonName": "Malaria Parasite",
        "taxonomy": {
          "Phylum": "Apicomplexa",
          "Class": "Coccidae",
          "Genus": "Plasmodium"
        },
        "habitat": "Red blood cells of mammals, birds, and reptiles (vector: female Anopheles mosquito)",
        "modeOfLife": "Parasitic; complex life cycle with sexual and asexual stages",
        "morphology": [
          "Signet ring-shaped trophozoite inside host erythrocytes."
        ],
        "sif": [
          "Characteristic ring stage inside red blood cells",
          "Multi-stage life cycle across mosquito and vertebrate host"
        ],
        "images": [
          {
            "file": "p07_protozoa_p19_02.jpg",
            "caption": "Ring stage of Plasmodium sp. under high power"
          },
          {
            "file": "p07_protozoa_p19_01.jpg",
            "caption": "Plasmodium sp. life cycle"
          },
          {
            "file": "p07_protozoa_p20_01.jpg",
            "caption": "Plasmodium sp. ring stage detail"
          }
        ]
      },
      {
        "id": "p07_globigerina",
        "name": "Globigerina sp.",
        "commonName": "Foraminiferan",
        "taxonomy": {
          "Phylum": "Foraminifera",
          "Order": "Globigerinida",
          "Family": "Globigerinidae",
          "Genus": "Globigerina"
        },
        "habitat": "Floating on surface of sea water (marine pelagic)",
        "modeOfLife": "Free-living; asexual reproduction",
        "morphology": [
          "Globular chambers arranged spirally with fine spines."
        ],
        "sif": [
          "Secretes a calcareous shell with air-filled chambers for buoyancy"
        ],
        "images": [
          {
            "file": "p07_protozoa_p21_01.jpg",
            "caption": "Globigerina sp. under high power"
          },
          {
            "file": "p07_protozoa_p21_02.jpg",
            "caption": "Labelled diagram of Globigerina sp."
          }
        ]
      },
      {
        "id": "p07_polystomella",
        "name": "Polystomella sp.",
        "commonName": "Elphidium",
        "taxonomy": {
          "Phylum": "Foraminifera",
          "Order": "Globigerinida",
          "Genus": "Polystomella"
        },
        "habitat": "Seaweeds in brackish water",
        "modeOfLife": "Free-living; asexual binary fission & dimorphic alternation (megalospheric & microspheric)",
        "morphology": [
          "Planispiral calcareous test with many chambers; shows megalospheric and microspheric individuals."
        ],
        "sif": [
          "Multi-chambered calcareous shell",
          "Dimorphism: megalospheric vs. microspheric forms"
        ],
        "images": [
          {
            "file": "p07_protozoa_p22_01.jpg",
            "caption": "Polystomella sp. under high power"
          },
          {
            "file": "p07_protozoa_p22_02.jpg",
            "caption": "Polystomella sp. A-Megalospheric, B-Microspheric, C-End view"
          }
        ]
      },
      {
        "id": "p07_textularia",
        "name": "Textularia sp.",
        "commonName": "Biserial Foraminiferan",
        "taxonomy": {
          "Phylum": "Foraminifera",
          "Order": "Textulariida",
          "Family": "Textulariidae",
          "Genus": "Textularia"
        },
        "habitat": "Deep sea bottom",
        "modeOfLife": "Free-living; asexual binary fission",
        "morphology": [
          "Elongated conical shell composed of agglutinated sand grains."
        ],
        "sif": [
          "Covered by a shell with chambers arranged in two alternating rows (biserial)"
        ],
        "images": [
          {
            "file": "p07_protozoa_p23_01.jpg",
            "caption": "Textularia sp. under high power"
          },
          {
            "file": "p07_protozoa_p23_02.jpg",
            "caption": "Labelled diagram of Textularia sp."
          }
        ]
      },
      {
        "id": "p07_radiolarians",
        "name": "Radiolarians",
        "commonName": "Radiolaria",
        "taxonomy": {
          "Phylum": "Radiozoa",
          "Subphylum": "Radiolaria"
        },
        "habitat": "Marine (zooplankton)",
        "modeOfLife": "Free-living; heterotrophic / symbiotic nutrition",
        "morphology": [
          "Wide variety of geometric shapes with radiating axopodia and floating adaptations."
        ],
        "sif": [
          "Shell (skeleton) made of silica (silicon)",
          "Axopodia present for feeding and buoyancy"
        ],
        "images": [
          {
            "file": "p07_protozoa_p25_01.jpg",
            "caption": "Radiolarians under medium power"
          },
          {
            "file": "p07_protozoa_p25_02.jpg",
            "caption": "Labelled diagram of Radiolarians"
          }
        ]
      },
      {
        "id": "p07_giardia",
        "name": "Giardia sp.",
        "commonName": "Intestinal Flagellate",
        "taxonomy": {
          "Phylum": "Retortamonada",
          "Class": "Diplomonadea",
          "Order": "Diplomonadida",
          "Genus": "Giardia"
        },
        "habitat": "Small intestine of several vertebrates",
        "modeOfLife": "Parasitic; locomotion by flagella",
        "morphology": [
          "Bilaterally symmetrical, pear/teardrop-shaped trophozoite with two nuclei and ventral sucking disc."
        ],
        "sif": [
          "Mask-like (face-like) body appearance",
          "Presence of 8 flagella (4 pairs)"
        ],
        "images": [
          {
            "file": "p07_protozoa_p26_01.jpg",
            "caption": "Giardia sp. micrograph"
          },
          {
            "file": "p07_protozoa_p26_02.jpg",
            "caption": "Labelled diagram of Giardia sp."
          }
        ]
      },
      {
        "id": "p07_ceratium",
        "name": "Ceratium sp.",
        "commonName": "Armored Dinoflagellate",
        "taxonomy": {
          "Phylum": "Dinoflagellata",
          "Genus": "Ceratium"
        },
        "habitat": "Fresh water and sea water",
        "modeOfLife": "Free-living; locomotion by flagella; asexual binary fission",
        "morphology": [
          "Body with apical and antapical horns and transverse groove."
        ],
        "sif": [
          "Armor-like cell wall (thecal plates) with horn-like projections"
        ],
        "images": [
          {
            "file": "p07_protozoa_p28_01.jpg",
            "caption": "Ceratium sp. under medium power"
          },
          {
            "file": "p07_protozoa_p28_02.jpg",
            "caption": "Labelled diagram of Ceratium sp."
          }
        ]
      },
      {
        "id": "p07_noctiluca",
        "name": "Noctiluca sp.",
        "commonName": "Sea Sparkle",
        "taxonomy": {
          "Phylum": "Dinoflagellata",
          "Genus": "Noctiluca"
        },
        "habitat": "Marine dwelling (surface waters)",
        "modeOfLife": "Free-living",
        "morphology": [
          "Large, inflated spherical/disc-like cell with a striated tentacle."
        ],
        "sif": [
          "Bioluminescence (glows in the dark)",
          "Unarmored disc-like body"
        ],
        "images": [
          {
            "file": "p07_protozoa_p29_02.jpg",
            "caption": "Noctiluca sp. micrograph"
          },
          {
            "file": "p07_protozoa_p29_01.jpg",
            "caption": "Labelled diagram of Noctiluca sp."
          }
        ]
      }
    ]
  },
  {
    "id": "p08",
    "code": "Prac 08",
    "shortTitle": "Porifera & Hydrozoa",
    "title": "Diversity of Poriferans & Coelenterates (Hydrozoa)",
    "date": "2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Identify and classify representative sponges (Phylum Porifera: Calcarea, Demospongiae, Hexactinellida), sponge spicules/gemmules, and Hydrozoan cnidarians."
    ],
    "outcomes": [
      "Distinguish Porifera classes by skeletal spicules/spongin and identify colonial vs solitary Hydrozoa."
    ],
    "concepts": [],
    "specimens": [
      {
        "id": "p08_scypha",
        "name": "Scypha sp. (Sycon)",
        "commonName": "Urn Sponge",
        "taxonomy": {
          "Phylum": "Porifera",
          "Class": "Calcarea",
          "Genus": "Scypha"
        },
        "habitat": "Marine, attached to rocks in shallow coastal waters",
        "modeOfLife": "Sessile filter feeder (syconoid canal system)",
        "morphology": [
          "Cylindrical, vase-shaped body with osculum fringed by monaxon spicules."
        ],
        "sif": [
          "Calcareous (CaCO3) spicules",
          "Syconoid canal system; crown of spicules around osculum"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p02_01.jpg",
            "caption": "Scypha sp. specimen 1"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p02_02.jpg",
            "caption": "Scypha sp. specimen 2"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p02_03.jpg",
            "caption": "Scypha sp. diagram/detail"
          }
        ]
      },
      {
        "id": "p08_grantia",
        "name": "Grantia sp.",
        "commonName": "Calcareous Sponge",
        "taxonomy": {
          "Phylum": "Porifera",
          "Class": "Calcarea",
          "Genus": "Grantia"
        },
        "habitat": "Marine, shallow intertidal rocks",
        "modeOfLife": "Sessile filter feeder",
        "morphology": [
          "Compressed vase-like body with a well-defined cortex and syconoid canal system."
        ],
        "sif": [
          "Calcareous spicules (monaxon, triaxon, tetraxon)",
          "Thickened outer cortex covering radial canals"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p03_01.jpg",
            "caption": "Grantia sp. specimen 1"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p03_02.jpg",
            "caption": "Grantia sp. specimen 2"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p03_03.jpg",
            "caption": "Grantia sp. detail"
          }
        ]
      },
      {
        "id": "p08_leucosolenia",
        "name": "Leucosolenia sp.",
        "commonName": "Asconoid Sponge",
        "taxonomy": {
          "Phylum": "Porifera",
          "Class": "Calcarea",
          "Genus": "Leucosolenia"
        },
        "habitat": "Marine, shallow tide pools attached to rocks/seaweeds",
        "modeOfLife": "Colonial sessile filter feeder (asconoid canal system)",
        "morphology": [
          "Cluster of delicate, tubular upright branches connected by basal stolons."
        ],
        "sif": [
          "Simplest asconoid canal system",
          "Colonial tubular calcareous sponge"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p04_01.jpg",
            "caption": "Leucosolenia sp. colony"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p04_02.jpg",
            "caption": "Leucosolenia sp. micrograph"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p04_03.jpg",
            "caption": "Leucosolenia sp. diagram"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p04_04.jpg",
            "caption": "Leucosolenia sp. detail"
          }
        ]
      },
      {
        "id": "p08_cliona",
        "name": "Cliona sp.",
        "commonName": "Boring Sponge",
        "taxonomy": {
          "Phylum": "Porifera",
          "Class": "Demospongiae",
          "Genus": "Cliona"
        },
        "habitat": "Marine; bores into calcareous shells, corals, and limestone",
        "modeOfLife": "Sessile bioeroder / filter feeder (leuconoid canal system)",
        "morphology": [
          "Yellowish/orange sponge occupying galleries bored into mollusk shells."
        ],
        "sif": [
          "Siliceous spicules and/or spongin fibers",
          "Bores tunnels into calcareous shells and coral reefs"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p05_01.jpg",
            "caption": "Cliona sp. on shell"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p05_02.jpg",
            "caption": "Cliona sp. specimen"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p05_03.jpg",
            "caption": "Cliona sp. detail"
          }
        ]
      },
      {
        "id": "p08_euplectella",
        "name": "Euplectella sp.",
        "commonName": "Venus' Flower Basket",
        "taxonomy": {
          "Phylum": "Porifera",
          "Class": "Hexactinellida",
          "Genus": "Euplectella"
        },
        "habitat": "Deep-sea muddy bottom",
        "modeOfLife": "Sessile deep-sea glass sponge",
        "morphology": [
          "Curved cylindrical lattice of fused 6-rayed siliceous spicules with sieve-plate osculum."
        ],
        "sif": [
          "Six-rayed (triaxon/hexactinal) siliceous glass skeleton",
          "Intricate latticework cylinder with parietal gaps and basal root tuft"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p06_01.jpg",
            "caption": "Euplectella sp. skeleton"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p06_02.jpg",
            "caption": "Euplectella sp. diagram"
          }
        ]
      },
      {
        "id": "p08_hyalonema",
        "name": "Hyalonema sp.",
        "commonName": "Glass Rope Sponge",
        "taxonomy": {
          "Phylum": "Porifera",
          "Class": "Hexactinellida",
          "Genus": "Hyalonema"
        },
        "habitat": "Deep-sea mud",
        "modeOfLife": "Sessile glass sponge anchored by twisted root tuft",
        "morphology": [
          "Rounded/oval body atop a long, spirally twisted stalk of siliceous spicules."
        ],
        "sif": [
          "Long twisted 'glass rope' root tuft of siliceous spicules",
          "Six-rayed siliceous spicules"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p07_01.jpg",
            "caption": "Hyalonema sp. specimen 1"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p07_02.jpg",
            "caption": "Hyalonema sp. specimen 2"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p07_03.jpg",
            "caption": "Hyalonema sp. diagram"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p07_04.jpg",
            "caption": "Hyalonema sp. detail"
          }
        ]
      },
      {
        "id": "p08_spicules",
        "name": "Spicules of Sponge",
        "commonName": "Skeletal Elements",
        "taxonomy": {
          "Phylum": "Porifera",
          "Structure": "Spicules"
        },
        "habitat": "Embedded in sponge mesohyl",
        "modeOfLife": "Structural support and predator deterrence",
        "morphology": [
          "Classified by axes/rays: monaxon, triaxon, tetraxon, polyaxon; calcareous or siliceous."
        ],
        "sif": [
          "Diagnostic key for sponge classes (Calcarea vs Hexactinellida vs Demospongiae)"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p08_01.jpg",
            "caption": "Sponge spicules micrograph 1"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p08_02.jpg",
            "caption": "Sponge spicules micrograph 2"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p08_03.jpg",
            "caption": "Types of sponge spicules"
          }
        ]
      },
      {
        "id": "p08_gemmules",
        "name": "Gemmules of Sponge",
        "commonName": "Asexual Reproductive Bodies",
        "taxonomy": {
          "Phylum": "Porifera",
          "Structure": "Gemmules"
        },
        "habitat": "Freshwater sponges (e.g., Spongilla) during adverse conditions",
        "modeOfLife": "Dormant asexual survival buds",
        "morphology": [
          "Spherical mass of archaeocytes enclosed in a double-layered coat reinforced with amphidisc spicules and a micropyle."
        ],
        "sif": [
          "Internal buds with micropyle opening and protective spicules",
          "Survives drying/freezing and germinates in favorable conditions"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p09_01.jpg",
            "caption": "Gemmules of sponge micrograph"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p09_02.jpg",
            "caption": "Labelled structure of a gemmule"
          }
        ]
      },
      {
        "id": "p08_hydra",
        "name": "Hydra sp.",
        "commonName": "Freshwater Polyp (with Budding)",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Hydra"
        },
        "habitat": "Freshwater ponds and slow streams",
        "modeOfLife": "Solitary, carnivorous polyp; reproduces asexually by budding and sexually",
        "morphology": [
          "Tubular body with basal disc, hypostome (mouth), and ring of 6–10 hollow tentacles armed with nematocysts."
        ],
        "sif": [
          "Solitary freshwater polyp lacking a medusa stage",
          "Asexual lateral budding clearly visible"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p10_01.jpg",
            "caption": "Hydra sp. whole mount"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p10_02.jpg",
            "caption": "Hydra with budding"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p10_03.jpg",
            "caption": "Hydra sp. labelled diagram"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p10_04.jpg",
            "caption": "Hydra sp. detail"
          }
        ]
      },
      {
        "id": "p08_pennaria",
        "name": "Pennaria sp.",
        "commonName": "Feather Hydroid",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Pennaria"
        },
        "habitat": "Marine, attached to rocks/pilings in shallow water",
        "modeOfLife": "Colonial marine hydroid",
        "morphology": [
          "Feather-like branching colony (hydrorhiza + hydrocaulus) bearing terminal hydranths with two whorls of tentacles."
        ],
        "sif": [
          "Pinnate feather-like colony",
          "Hydranths with oral capitate and aboral filiform tentacles"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p11_01.jpg",
            "caption": "Pennaria sp. colony 1"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p11_02.jpg",
            "caption": "Pennaria sp. colony 2"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p11_03.jpg",
            "caption": "Pennaria sp. diagram"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p11_04.jpg",
            "caption": "Pennaria sp. detail"
          }
        ]
      },
      {
        "id": "p08_sertularia",
        "name": "Sertularia sp.",
        "commonName": "Sea Fir Hydroid",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Sertularia"
        },
        "habitat": "Marine, epiphytic on seaweeds and rocks",
        "modeOfLife": "Colonial sedentary hydrozoan",
        "morphology": [
          "Branched colony with sessile hydrothecae arranged oppositely along stems."
        ],
        "sif": [
          "Opposite, sessile hydrothecae fused to the stem",
          "Chitinous perisarc covering colony"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p12_01.jpg",
            "caption": "Sertularia sp. colony"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p12_02.jpg",
            "caption": "Sertularia sp. micrograph"
          }
        ]
      },
      {
        "id": "p08_obelia",
        "name": "Obelia sp.",
        "commonName": "Sea Fur (Colony & Medusa)",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Obelia"
        },
        "habitat": "Marine, attached to rocks, shells, and seaweeds",
        "modeOfLife": "Colonial; alternation of generations (metagenesis) between polyp colony and free-swimming medusa",
        "morphology": [
          "Dimorphic colony: gastrozooids (feeding polyps in hydrotheca) and gonozooids (blastostyles in gonotheca producing medusae).",
          "Medusa is umbrella-shaped with velum, manubrium, 4 radial canals, and gonads."
        ],
        "sif": [
          "Alternation of generations: asexual colonial polyp + sexual free-swimming medusa",
          "Cup-shaped hydrotheca and cylindrical gonotheca"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p13_01.jpg",
            "caption": "Obelia sp. colony"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p13_02.jpg",
            "caption": "Medusa of Obelia sp."
          },
          {
            "file": "p08_porifera_hydrozoa_list_p13_03.jpg",
            "caption": "Obelia sp. life cycle/medusa diagram"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p13_04.jpg",
            "caption": "Obelia sp. labelled colony"
          }
        ]
      },
      {
        "id": "p08_physalia",
        "name": "Physalia sp.",
        "commonName": "Portuguese Man-of-War",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Physalia"
        },
        "habitat": "Marine, pelagic surface waters",
        "modeOfLife": "Free-floating polymorphic colony (Siphonophora)",
        "morphology": [
          "Large gas-filled float (pneumatophore) with crest; trailing long dactylozooids (stinging tentacles), gastrozooids, and gonozooids."
        ],
        "sif": [
          "Prominent gas-filled blue/purple pneumatophore (float)",
          "Extreme division of labor (polymorphism) among zooids"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p14_01.jpg",
            "caption": "Physalia sp. specimen"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p14_02.jpg",
            "caption": "Physalia sp. live photo"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p14_03.jpg",
            "caption": "Physalia sp. diagram"
          }
        ]
      },
      {
        "id": "p08_porpita",
        "name": "Porpita sp.",
        "commonName": "Blue Button",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Porpita"
        },
        "habitat": "Marine, surface pelagic waters",
        "modeOfLife": "Free-floating colonial hydrozoan",
        "morphology": [
          "Circular, disc-like chitinous float without a sail, surrounded by a ring of blue tentacles (dactylozooids)."
        ],
        "sif": [
          "Flat circular disc-shaped float (no sail)",
          "Central gastrozooid surrounded by gonozooids and marginal dactylozooids"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p15_01.jpg",
            "caption": "Porpita sp. live/specimen"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p15_02.jpg",
            "caption": "Porpita sp. diagram"
          }
        ]
      },
      {
        "id": "p08_velella",
        "name": "Velella sp.",
        "commonName": "By-the-Wind Sailor",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Velella"
        },
        "habitat": "Marine, open ocean surface",
        "modeOfLife": "Free-floating colonial hydrozoan propelled by wind",
        "morphology": [
          "Oval, flat chambered float with a diagonal triangular vertical sail on top."
        ],
        "sif": [
          "Distinctive diagonal sail on an oval blue float",
          "Single large central feeding polyp underneath"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p16_01.jpg",
            "caption": "Velella sp. specimen 1"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p16_02.jpg",
            "caption": "Velella sp. specimen 2"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p16_03.jpg",
            "caption": "Velella sp. diagram"
          }
        ]
      },
      {
        "id": "p08_diphyes",
        "name": "Diphyes sp.",
        "commonName": "Rocket Siphonophore",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Hydrozoa",
          "Genus": "Diphyes"
        },
        "habitat": "Marine, pelagic",
        "modeOfLife": "Free-swimming colonial siphonophore",
        "morphology": [
          "Two streamlined swimming bells (nectophores) arranged one behind the other with a trailing stem of cormidia."
        ],
        "sif": [
          "Two tandem rocket-shaped nectophores (swimming bells)",
          "Long trailing stem with repeated groups of zooids"
        ],
        "images": [
          {
            "file": "p08_porifera_hydrozoa_list_p17_01.jpg",
            "caption": "Diphyes sp. specimen"
          },
          {
            "file": "p08_porifera_hydrozoa_list_p17_02.jpg",
            "caption": "Diphyes sp. diagram"
          }
        ]
      }
    ]
  },
  {
    "id": "p09",
    "code": "Prac 09",
    "shortTitle": "Coelenterates",
    "title": "Diversity of Coelenterates (Scyphozoa & Anthozoa)",
    "date": "06/09/2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Learn classification, morphology, adaptations, and diversity of Coelenterates (Scyphozoa and Anthozoa)."
    ],
    "outcomes": [
      "Describe morphological, biological, and ecological diversity of Coelenterates, coral formation, polyp skeletons, and Scyphozoan larval forms."
    ],
    "concepts": [
      {
        "title": "Coral Formation, Polyp Skeleton & Colony Types",
        "bullets": [
          "Coral formation: Hard protective exoskeleton of CaCO3 secreted by polyps; persists after polyp death to build coral reefs in warm, clear, sunny tropical seas.",
          "Importance: Unique marine habitat, maintains biodiversity, prevents shoreline erosion.",
          "Skeleton of polyps: Individual polyp skeleton = 'corallite' (cylindrical tube). Vertical radiating plates inside wall = septa; outside wall = costae; horizontal structure joining body tissues = coenosteum.",
          "Classification of coral colonies: Placoid, Phaceloid, Cerioid, Meandroid, Flabello-meandroid."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p09_aurelia",
        "name": "Aurelia sp.",
        "commonName": "Jellyfish",
        "taxonomy": {
          "Phylum": "Coelenterata (Cnidaria)",
          "Class": "Scyphozoa",
          "Order": "Discomedusae",
          "Genus": "Aurelia"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary (polyp) and free-swimming (medusa); solitary or colonial; asexual/sexual",
        "morphology": [
          "Alternation of generations between polyp and medusa; medusa is the dominant free-swimming sexual form.",
          "Umbrella-shaped with tetramerous radial symmetry, marginal tentacles, 4 oral arms, and 4 horseshoe-shaped gonads."
        ],
        "sif": [
          "Tetramerous radial symmetry",
          "Four horseshoe-shaped gonads and four long oral arms"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p07_01.jpg",
            "caption": "Aurelia sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p07_02.jpg",
            "caption": "Aurelia sp. in natural habitat"
          },
          {
            "file": "p09_coelenterates_notes_p07_03.jpg",
            "caption": "Labelled diagram of Aurelia sp."
          },
          {
            "file": "p09_coelenterates_notes_p09_01.jpg",
            "caption": "Life cycle of Aurelia sp."
          },
          {
            "file": "p09_coelenterates_list_p10_01.jpg",
            "caption": "Aurelia sp. lab photo"
          }
        ]
      },
      {
        "id": "p09_planula",
        "name": "Planula Larva (Aurelia sp.)",
        "commonName": "Scyphozoan Larva 1",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Scyphozoa",
          "Stage": "Planula Larva"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Free-swimming; arises from fertilized egg of medusa",
        "morphology": [
          "Bilaterally symmetrical, oval-shaped, covered with cilia."
        ],
        "sif": [
          "Ciliated oval free-swimming larva",
          "Anchors to a favorable substrate and grows into a new polyp (scyphistoma)"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p12_01.jpg",
            "caption": "Photograph of Planula larva"
          },
          {
            "file": "p09_coelenterates_notes_p12_02.jpg",
            "caption": "Labelled diagram of Planula larva"
          }
        ]
      },
      {
        "id": "p09_scyphistoma",
        "name": "Scyphistoma Larva (Aurelia sp.)",
        "commonName": "Scyphozoan Larva 2 (Polyp)",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Scyphozoa",
          "Stage": "Scyphistoma"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary; forms strobila by asexual strobilation",
        "morphology": [
          "Radially symmetrical, trumpet-shaped body on a stalk ending in an adhesive disc; tentacles at oral end."
        ],
        "sif": [
          "Trumpet-shaped sedentary polyp with stalk and adhesive disc",
          "Undergoes transverse fission (strobilation)"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p14_01.jpg",
            "caption": "Photograph of Scyphistoma"
          },
          {
            "file": "p09_coelenterates_notes_p14_02.jpg",
            "caption": "Labelled diagram of Scyphistoma"
          }
        ]
      },
      {
        "id": "p09_strobila",
        "name": "Strobila Larva (Aurelia sp.)",
        "commonName": "Scyphozoan Larva 3",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Scyphozoa",
          "Stage": "Strobila"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary; each transverse disc buds off as an ephyra",
        "morphology": [
          "Transversely segmented (strobilated) body with 16 tentacles and adhesive pedal disc."
        ],
        "sif": [
          "Stacked saucer-like transverse segments",
          "Each segment detaches to become an ephyra"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p16_01.jpg",
            "caption": "Photograph of Strobila"
          },
          {
            "file": "p09_coelenterates_notes_p16_02.jpg",
            "caption": "Labelled diagram of Strobila"
          }
        ]
      },
      {
        "id": "p09_ephyra",
        "name": "Ephyra Larva (Aurelia sp.)",
        "commonName": "Scyphozoan Larva 4",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Scyphozoa",
          "Stage": "Ephyra"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Free-swimming; metamorphoses into adult Aurelia sp.",
        "morphology": [
          "Shows tetramerous radial symmetry with 8 notched marginal lobes (arms)."
        ],
        "sif": [
          "8 notched lobes radiating symmetrically",
          "Breaks away from strobila and inverts to swim freely"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p18_01.jpg",
            "caption": "Labelled photograph of Ephyra"
          },
          {
            "file": "p09_coelenterates_list_p14_01.jpg",
            "caption": "Ephyra micrograph"
          }
        ]
      },
      {
        "id": "p09_gorgonia",
        "name": "Gorgonia sp.",
        "commonName": "Sea Fan / Venus Fan",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Alcyonaria (Octocorallia)",
          "Order": "Gorgonacea",
          "Genus": "Gorgonia"
        },
        "habitat": "Marine, shallow water",
        "modeOfLife": "Sedentary colonial soft coral; sexes separate",
        "morphology": [
          "Large upright, conical, lattice-like branching colony in a single plane; white-yellowish; fixed by basal plate; mesoglea stiffened by calcareous spicules."
        ],
        "sif": [
          "Lattice-like fan-shaped colony branching in a single plane",
          "Octocorallian soft coral with calcareous spicules"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p22_01.jpg",
            "caption": "Gorgonia sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p22_02.jpg",
            "caption": "Labelled diagram of Gorgonia sp."
          },
          {
            "file": "p09_coelenterates_notes_p23_01.jpg",
            "caption": "Gorgonia sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_tubipora",
        "name": "Tubipora sp.",
        "commonName": "Organ Pipe Coral",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Alcyonaria (Octocorallia)",
          "Order": "Stolonifera",
          "Genus": "Tubipora"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary colonial octocoral",
        "morphology": [
          "Skeleton made of numerous calcareous, organ pipe-like vertical tubes of different sizes connected by hollow transverse platforms; internal skeleton of fused spicules."
        ],
        "sif": [
          "Vertical parallel calcareous tubes resembling organ pipes",
          "Connected by horizontal transverse stolon platforms"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p26_01.jpg",
            "caption": "Tubipora sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p26_02.jpg",
            "caption": "Labelled diagram of Tubipora sp."
          },
          {
            "file": "p09_coelenterates_notes_p27_01.jpg",
            "caption": "Tubipora sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_renilla",
        "name": "Renilla sp.",
        "commonName": "Sea Pansy",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Alcyonaria (Octocorallia)",
          "Order": "Pennatulacea",
          "Genus": "Renilla"
        },
        "habitat": "Marine, shallow water",
        "modeOfLife": "Colonial soft coral with polymorphic polyps",
        "morphology": [
          "Short peduncle + circular kidney-shaped leaf-like rachis bearing small anemone-like feeding polyps; rigidity and purple colour from CaCO3 spicules."
        ],
        "sif": [
          "Kidney-shaped leaf-like purple rachis on a short peduncle",
          "CaCO3 spicules give rigidity and purple colour"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p30_01.jpg",
            "caption": "Renilla sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p30_02.jpg",
            "caption": "Labelled diagram of Renilla sp."
          },
          {
            "file": "p09_coelenterates_notes_p31_01.jpg",
            "caption": "Renilla sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_pennatula",
        "name": "Pennatula sp.",
        "commonName": "Sea Pen",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Alcyonaria (Octocorallia)",
          "Order": "Pennatulacea",
          "Genus": "Pennatula"
        },
        "habitat": "Marine; stalk embedded in sand or mud",
        "modeOfLife": "Bilaterally symmetrical sedentary dimorphic colony",
        "morphology": [
          "Distal rachis has lateral feather-like projections (pinnules); two kinds of zooids (autozooids and siphonozooids); long unbranched internal axis."
        ],
        "sif": [
          "Quill/feather-shaped colony with lateral pinnules on rachis",
          "Dimorphic zooids: autozooids (feeding) and siphonozooids (water circulation)"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p33_01.jpg",
            "caption": "Pennatula sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p33_02.jpg",
            "caption": "Labelled diagram of Pennatula sp."
          },
          {
            "file": "p09_coelenterates_notes_p34_01.jpg",
            "caption": "Pennatula sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_alcyonium",
        "name": "Alcyonium sp.",
        "commonName": "Dead Man's Finger",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Alcyonaria (Octocorallia)",
          "Order": "Alcyonacea",
          "Genus": "Alcyonium"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary colonial soft coral",
        "morphology": [
          "Soft leather-like lobes on a stalk; skeleton composed of isolated calcareous spicules."
        ],
        "sif": [
          "Fleshy finger-like leathery lobes",
          "Isolated calcareous spicules in mesoglea (no solid skeleton)"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p37_01.jpg",
            "caption": "Alcyonium sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p37_02.jpg",
            "caption": "Labelled diagram of Alcyonium sp."
          },
          {
            "file": "p09_coelenterates_notes_p38_01.jpg",
            "caption": "Alcyonium sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_meandrina",
        "name": "Meandrina sp.",
        "commonName": "Brain Coral",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Zoantharia (Hexacorallia)",
          "Order": "Madreporaria",
          "Genus": "Meandrina"
        },
        "habitat": "Shallow warm-water coral reefs",
        "modeOfLife": "Sedentary colonial reef-building hard coral",
        "morphology": [
          "Massive encrusting hemispherical CaCO3 skeleton formed by generations of polyps; confluent zooids with septa in meandering rows."
        ],
        "sif": [
          "Brain-like meandering grooves and ridges (meandroid)",
          "Confluent zooids with septa arranged in rows"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p41_01.jpg",
            "caption": "Meandrina sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p41_02.jpg",
            "caption": "Labelled diagram of Meandrina sp."
          },
          {
            "file": "p09_coelenterates_notes_p42_01.jpg",
            "caption": "Meandrina sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_astraea",
        "name": "Astraea sp.",
        "commonName": "Star Coral",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Zoantharia (Hexacorallia)",
          "Order": "Madreporaria",
          "Genus": "Astraea"
        },
        "habitat": "Marine shallow and deep water",
        "modeOfLife": "Sedentary colonial hard coral (plate formation in deeper water)",
        "morphology": [
          "Massive strong CaCO3 skeleton; colony comprises closely fitted polygonal star-like cups (corallites); occasionally fluorescent red/orange in daytime."
        ],
        "sif": [
          "Closely fitted polygonal star-like corallite cups (cerioid)",
          "Very hard CaCO3 skeleton"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p44_01.jpg",
            "caption": "Astraea sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p44_02.jpg",
            "caption": "Labelled diagram of Astraea sp."
          },
          {
            "file": "p09_coelenterates_notes_p45_01.jpg",
            "caption": "Astraea sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_fungia",
        "name": "Fungia sp.",
        "commonName": "Mushroom Coral / Plate Coral",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Zoantharia (Hexacorallia)",
          "Order": "Madreporaria",
          "Genus": "Fungia"
        },
        "habitat": "Warm sea",
        "modeOfLife": "Solitary (and colonial) free-lying hard coral",
        "morphology": [
          "Round/oval disc with convex upper and concave lower surface; central mouth surrounded by tentacles; numerous septa connected by small synaptacula; bright colours."
        ],
        "sif": [
          "Large solitary disc-shaped corallum with radiating septa",
          "Septa connected by small cross-bars (synaptacula)"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p47_01.jpg",
            "caption": "Fungia sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p47_02.jpg",
            "caption": "Labelled diagram of Fungia sp."
          },
          {
            "file": "p09_coelenterates_notes_p48_01.jpg",
            "caption": "Fungia sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_acropora",
        "name": "Acropora sp.",
        "commonName": "Horn Coral / Staghorn Coral",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Zoantharia (Hexacorallia)",
          "Order": "Madreporaria",
          "Genus": "Acropora"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary branching hard coral colony",
        "morphology": [
          "Branched colony with slender or broad branches; two polyp types: terminal polyps (6 tentacles) and lateral polyps (12 tentacles)."
        ],
        "sif": [
          "Branched horn-like calcareous colony",
          "Dimorphic polyps: terminal (6 tentacles) vs. lateral (12 tentacles)"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p50_01.jpg",
            "caption": "Acropora sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p50_02.jpg",
            "caption": "Labelled diagram of Acropora sp."
          },
          {
            "file": "p09_coelenterates_notes_p51_01.jpg",
            "caption": "Acropora sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p09_montipora",
        "name": "Montipora sp.",
        "commonName": "Plate Coral",
        "taxonomy": {
          "Phylum": "Cnidaria",
          "Class": "Anthozoa",
          "Subclass": "Zoantharia (Hexacorallia)",
          "Order": "Madreporaria",
          "Genus": "Montipora"
        },
        "habitat": "Aquatic (marine)",
        "modeOfLife": "Sedentary colonial hard coral",
        "morphology": [
          "Leafy, plate-like colonies with porous coenosteum; ridges of plates brightly contrasted with the core."
        ],
        "sif": [
          "Leafy plate-like hard coral colony",
          "High-contrast coloured plate ridges and porous coenosteum"
        ],
        "images": [
          {
            "file": "p09_coelenterates_notes_p53_01.jpg",
            "caption": "Montipora sp. laboratory specimen"
          },
          {
            "file": "p09_coelenterates_notes_p53_02.jpg",
            "caption": "Labelled diagram of Montipora sp."
          },
          {
            "file": "p09_coelenterates_notes_p54_01.jpg",
            "caption": "Montipora sp. in natural habitat"
          }
        ]
      }
    ]
  },
  {
    "id": "p10",
    "code": "Prac 10",
    "shortTitle": "Platyhelminthes",
    "title": "Diversity of Platyhelminthes",
    "date": "13/09/2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Learn classification, morphology, adaptations, and diversity of Platyhelminthes."
    ],
    "outcomes": [
      "Describe morphological, biological, and ecological diversity of flatworms across Turbellaria, Trematoda, and Cestoda."
    ],
    "concepts": [
      {
        "title": "Turbellaria vs. Trematoda vs. Cestoda",
        "bullets": [
          "Turbellaria (e.g., Planaria): Flat elongated, unsegmented, mostly free-living; monoecious; no suckers/hooks; incomplete alimentary canal present; no body cavity.",
          "Trematoda (e.g., Fasciola, Schistosoma, Clonorchis, Paramphistomum, Polystoma): Leaf-like, unsegmented; monoecious (except Schistosoma); suckers present (no hooks in digeneans); incomplete alimentary canal (no anus); acoelomate.",
          "Cestoda (e.g., Taenia, Echinococcus, Bothridium, Moniezia): Tape-like, segmented (proglottids); monoecious; suckers often with hooks (or bothria); alimentary canal ABSENT; acoelomate.",
          "Body wall: Coelenterates are diploblastic (ectoderm, endoderm) vs. Platyhelminthes are triploblastic acoelomate (ectoderm, mesoderm, endoderm)."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p10_planaria",
        "name": "Planaria sp.",
        "commonName": "Freshwater Planarian (W.M. & T.S.)",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Turbellaria",
          "Order": "Tricladida",
          "Genus": "Planaria"
        },
        "habitat": "Fresh water; undersides of leaves, trees, and rocks",
        "modeOfLife": "Free-living; locomotion by gliding or crawling",
        "morphology": [
          "Dorso-ventrally flattened, dark brown/blackish; triangular broad head, pointed tail."
        ],
        "sif": [
          "Auricles (ear-like lateral lobes on triangular head) and eyespots",
          "Protrusible ventral pharynx; triclad (3-branched) intestine"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p07_01.jpg",
            "caption": "Planaria sp. whole mount"
          },
          {
            "file": "p10_platyhelminthes_notes_p07_02.jpg",
            "caption": "Labelled diagram of Planaria sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p08_01.jpg",
            "caption": "T.S. of Planaria sp. micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p08_02.jpg",
            "caption": "Labelled T.S. of Planaria sp."
          }
        ]
      },
      {
        "id": "p10_polystoma",
        "name": "Polystoma sp.",
        "commonName": "Frog Bladder Fluke",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Trematoda",
          "Order": "Monogenea",
          "Genus": "Polystoma"
        },
        "habitat": "Urinary bladder of frog, toad, and turtle",
        "modeOfLife": "Endoparasitic (monogenetic life cycle)",
        "morphology": [
          "Leaf-like dorso-ventrally flattened body with branched intestinal diverticula."
        ],
        "sif": [
          "Posterior 'opisthaptor' bearing 3 pairs of suckers, 2 large anchors, and 6 marginal hooks"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p12_01.jpg",
            "caption": "Photograph of Polystoma sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p12_02.jpg",
            "caption": "Labelled diagram of Polystoma sp."
          }
        ]
      },
      {
        "id": "p10_fasciola",
        "name": "Fasciola hepatica",
        "commonName": "Sheep Liver Fluke (W.M. & T.S.)",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Trematoda",
          "Order": "Digenea",
          "Genus": "Fasciola",
          "Species": "Fasciola hepatica"
        },
        "habitat": "Bile passages of sheep",
        "modeOfLife": "Endoparasitic; 2 hosts: primary = vertebrate (sheep), secondary = freshwater snail",
        "morphology": [
          "Comparatively large, leaf-like body with oral and ventral suckers; highly branched digestive system."
        ],
        "sif": [
          "Conical anterior cephalic cone with oral and ventral suckers",
          "Highly branched intestine and reproductive organs"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p15_01.jpg",
            "caption": "W.M. of Fasciola hepatica"
          },
          {
            "file": "p10_platyhelminthes_notes_p15_02.jpg",
            "caption": "Labelled W.M. of Fasciola hepatica"
          },
          {
            "file": "p10_platyhelminthes_notes_p16_01.jpg",
            "caption": "Labelled diagram of T.S. of Fasciola hepatica"
          },
          {
            "file": "p10_platyhelminthes_notes_p16_02.jpg",
            "caption": "T.S. of Fasciola hepatica micrograph"
          }
        ]
      },
      {
        "id": "p10_schistosoma",
        "name": "Schistosoma sp.",
        "commonName": "Human Blood Fluke",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Trematoda",
          "Order": "Digenea",
          "Genus": "Schistosoma"
        },
        "habitat": "Human hepatic portal or pelvic veins",
        "modeOfLife": "Endoparasitic; primary host = man, secondary host = Bulinus sp. (snail)",
        "morphology": [
          "Dioecious (sexes separate, unlike other digeneans); two suckers; elongated worm-like body; sexual dimorphism."
        ],
        "sif": [
          "Elongated worm-like body with separate sexes",
          "Male possesses a ventral gynecophoric canal holding the slender female"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p22_01.jpg",
            "caption": "Schistosoma sp. male and female pair"
          },
          {
            "file": "p10_platyhelminthes_notes_p22_02.jpg",
            "caption": "Labelled diagram of Schistosoma pair"
          },
          {
            "file": "p10_platyhelminthes_notes_p21_02.jpg",
            "caption": "Schistosoma sp. male"
          },
          {
            "file": "p10_platyhelminthes_notes_p20_01.jpg",
            "caption": "Schistosoma sp. female"
          }
        ]
      },
      {
        "id": "p10_clonorchis",
        "name": "Clonorchis sp.",
        "commonName": "Chinese Liver Fluke (W.M.)",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Trematoda",
          "Order": "Digenea",
          "Genus": "Clonorchis"
        },
        "habitat": "Human bile duct",
        "modeOfLife": "Endoparasitic; intermediate hosts = snails and fishes",
        "morphology": [
          "Dorso-ventrally flattened, slender leaf-like body; oral and ventral suckers."
        ],
        "sif": [
          "Bifurcate (unbranched 2-limbed) intestine",
          "Highly coiled uterus and dendritic (branched) testes"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p25_01.jpg",
            "caption": "Photograph of Clonorchis sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p25_02.jpg",
            "caption": "Labelled diagram of Clonorchis sp."
          }
        ]
      },
      {
        "id": "p10_paramphistomum",
        "name": "Paramphistomum sp.",
        "commonName": "Stomach Fluke / Rumen Fluke (W.M.)",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Trematoda",
          "Order": "Digenea",
          "Genus": "Paramphistomum"
        },
        "habitat": "Rumen/stomach of ruminants",
        "modeOfLife": "Endoparasitic; definitive host = ruminants, intermediate host = snail",
        "morphology": [
          "Minute organism with flattened tegument-covered body; oral sucker and ventral sucker."
        ],
        "sif": [
          "Large, round ventral sucker (acetabulum) located at the posterior end"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p28_01.jpg",
            "caption": "Photograph of Paramphistomum sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p28_02.jpg",
            "caption": "Labelled diagram of Paramphistomum sp."
          }
        ]
      },
      {
        "id": "p10_trematode_larvae",
        "name": "Trematode Larval Forms",
        "commonName": "Miracidium, Sporocyst, Redia, Cercaria",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Trematoda",
          "Stage": "Larval Forms"
        },
        "habitat": "Freshwater and intermediate snail host",
        "modeOfLife": "Sequential larval stages in digenean life cycle",
        "morphology": [
          "Miracidium: Ciliated, free-swimming (8-hr lifespan), triangular leaf-like body, anterior apical papilla, eyespots; enters snail.",
          "Sporocyst: Elongated sac-like, cuticle, germ cells & flame cells; germ cells develop into rediae.",
          "Redia: Elongated form with muscular collar and gut.",
          "Cercaria: Oval body + long tail, oral & ventral suckers, eyespots, digestive tract, free-swimming; loses tail to become metacercaria."
        ],
        "sif": [
          "Miracidium = ciliated + apical papilla + eyespots",
          "Sporocyst = sac-like; Redia = muscular collar; Cercaria = long tail + suckers"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p31_01.jpg",
            "caption": "Miracidium larva micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p33_01.jpg",
            "caption": "Sporocyst larva micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p35_01.jpg",
            "caption": "Redia larva micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p37_01.jpg",
            "caption": "Cercaria larva micrograph"
          }
        ]
      },
      {
        "id": "p10_taenia",
        "name": "Taenia sp.",
        "commonName": "Tapeworm (Scolex & Mature Proglottid)",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Cestoda",
          "Subclass": "Eucestoda",
          "Order": "Cyclophyllidea",
          "Genus": "Taenia"
        },
        "habitat": "Small intestine",
        "modeOfLife": "Endoparasitic; primary host = man, secondary host = pig/cattle (listed as snail in slide)",
        "morphology": [
          "Long, flat ribbon-like body divided into Scolex, Neck, and Strobila (chain of proglottids)."
        ],
        "sif": [
          "Scolex bears 4 suckers and a rostellum with hooks",
          "Mature proglottid is longer than wide with a single marginal gonopore and one complete set of genitalia"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p41_01.jpg",
            "caption": "Taenia sp. whole specimen"
          },
          {
            "file": "p10_platyhelminthes_notes_p43_01.jpg",
            "caption": "Scolex of Taenia sp. micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p44_01.jpg",
            "caption": "Mature proglottid of Taenia sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p44_02.jpg",
            "caption": "Labelled mature proglottid of Taenia sp."
          }
        ]
      },
      {
        "id": "p10_echinococcus",
        "name": "Echinococcus sp.",
        "commonName": "Dog Tapeworm (W.M. & Hydatid Cyst)",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Cestoda",
          "Subclass": "Eucestoda",
          "Order": "Cyclophyllidea",
          "Genus": "Echinococcus"
        },
        "habitat": "Host intestine (definitive); liver/lungs (hydatid cyst in intermediate host)",
        "modeOfLife": "Endoparasitic; definitive = dog/cat/wolf; intermediate = sheep, human",
        "morphology": [
          "Minute tapeworm with scolex (4 suckers + protrusible rostellum with hooks), neck, and strobila."
        ],
        "sif": [
          "Only 4 proglottids (segments) in the entire adult worm",
          "Hexacanth larvae develop into a large fluid-filled Hydatid cyst in intermediate hosts"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p47_01.jpg",
            "caption": "Echinococcus sp. W.M. micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p47_02.jpg",
            "caption": "Labelled diagram of Echinococcus sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p48_01.jpg",
            "caption": "Hydatid cyst of Echinococcus sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p48_02.jpg",
            "caption": "Labelled diagram of hydatid cyst"
          }
        ]
      },
      {
        "id": "p10_bothridium",
        "name": "Bothridium sp.",
        "commonName": "Python Tapeworm",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Cestoda",
          "Subclass": "Eucestoda",
          "Order": "Cyclophyllidea (Pseudophyllidea)",
          "Genus": "Bothridium"
        },
        "habitat": "Intestine of python",
        "modeOfLife": "Endoparasitic; 2 intermediate hosts = copepod and fish",
        "morphology": [
          "Very long strobila with specialized attachment grooves on scolex."
        ],
        "sif": [
          "Scolex bears two slit-like bothria (muscular grooves for attachment)",
          "Very long strobila"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p51_01.jpg",
            "caption": "Bothridium sp. micrograph"
          },
          {
            "file": "p10_platyhelminthes_notes_p51_02.jpg",
            "caption": "Labelled diagram of Bothridium sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p52_01.jpg",
            "caption": "Scolex (bothria) of Bothridium sp."
          }
        ]
      },
      {
        "id": "p10_moniezia",
        "name": "Moniezia sp.",
        "commonName": "Ruminant Tapeworm",
        "taxonomy": {
          "Phylum": "Platyhelminthes",
          "Class": "Cestoda",
          "Subclass": "Eucestoda",
          "Order": "Cyclophyllidea",
          "Genus": "Moniezia"
        },
        "habitat": "Small intestine of ruminants (sheep, goat, cattle)",
        "modeOfLife": "Endoparasitic; intermediate host = oribatid mite",
        "morphology": [
          "Very long tapeworm (up to 6–10 m); scolex with 4 prominent suckers."
        ],
        "sif": [
          "No hooks and no rostellum on scolex",
          "Short, broad mature proglottids each containing TWO sets of complete reproductive organs"
        ],
        "images": [
          {
            "file": "p10_platyhelminthes_notes_p55_01.jpg",
            "caption": "Moniezia sp. specimen"
          },
          {
            "file": "p10_platyhelminthes_notes_p56_01.jpg",
            "caption": "Scolex of Moniezia sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p56_02.jpg",
            "caption": "Labelled mature proglottids of Moniezia sp."
          },
          {
            "file": "p10_platyhelminthes_notes_p68_01.jpg",
            "caption": "Comparison: Moniezia vs Taenia proglottids"
          }
        ]
      }
    ]
  },
  {
    "id": "p11",
    "code": "Prac 11",
    "shortTitle": "Nematodes",
    "title": "Diversity of Nematodes",
    "date": "2022",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Learn classification, morphology, adaptations, and diversity of Nematodes."
    ],
    "outcomes": [
      "Describe morphological & biological diversity, parasitic adaptations, and economic importance of Nematodes."
    ],
    "concepts": [
      {
        "title": "Egg & Hookworm & Body Wall Comparisons",
        "bullets": [
          "Eggs: Trichuris trichiura egg = barrel-shaped, 3 layers, 2 polar plugs; Ascaris egg = oval, thick protective outer shell wall + inner lipid/protein layer (survives years in soil).",
          "Hookworms: Ancylostoma duodenale (male 8–11 cm, female 10–13 cm) has 2 pairs of cutting teeth in buccal cavity; Necator americanus (male 7–9 cm, female 9–11 cm) is smaller and has a pair of cutting plates.",
          "Body wall comparison: Coelenterates = Diploblastic; Platyhelminthes = Triploblastic Acoelomate; Nematodes = Triploblastic Pseudocoelomate."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p11_trichuris",
        "name": "Trichuris trichiura",
        "commonName": "Whipworm (Male, Female & Egg)",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Aphasmida",
          "Order": "Enoplida",
          "Genus": "Trichuris",
          "Species": "Trichuris trichiura"
        },
        "habitat": "Intestine of man and other mammals",
        "modeOfLife": "Intestinal endoparasite",
        "morphology": [
          "Whip-like body with very long slender oesophagus occupying ~2/3 of body length.",
          "Male: curved posterior end. Female: longer/slender, straight posterior end."
        ],
        "sif": [
          "Whip-like anterior 2/3 body; male tail coiled/curved, female tail straight",
          "Egg: characteristic barrel shape with 3 layers and 2 polar plugs"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p05_01.jpg",
            "caption": "Trichuris trichiura male"
          },
          {
            "file": "p11_nematodes_notes_p05_02.jpg",
            "caption": "Trichuris trichiura female"
          },
          {
            "file": "p11_nematodes_notes_p05_03.jpg",
            "caption": "Trichuris trichiura egg (barrel-shaped with 2 plugs)"
          },
          {
            "file": "p11_nematodes_notes_p06_02.jpg",
            "caption": "Posterior end of male T. trichiura"
          },
          {
            "file": "p11_nematodes_notes_p08_02.jpg",
            "caption": "Posterior end of female T. trichiura"
          }
        ]
      },
      {
        "id": "p11_trichinella",
        "name": "Trichinella spiralis",
        "commonName": "Trichina Worm (Adults & Muscle Cyst)",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Aphasmida",
          "Order": "Enoplida",
          "Genus": "Trichinella",
          "Species": "Trichinella spiralis"
        },
        "habitat": "Adults in intestine; encysted larvae in striated muscles of host",
        "modeOfLife": "Endoparasitic (viviparous)",
        "morphology": [
          "Male has posterior claspers and stichosome; female has birth pore releasing larvae.",
          "Muscle cyst contains a coiled/curved larva viable for several years."
        ],
        "sif": [
          "Coiled larva encysted inside host striated muscle fibers",
          "Male with posterior claspers; female viviparous with birth pore"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p11_01.jpg",
            "caption": "Trichinella spiralis male, female, and muscle cyst"
          },
          {
            "file": "p11_nematodes_notes_p12_01.jpg",
            "caption": "Trichinella spiralis male"
          },
          {
            "file": "p11_nematodes_notes_p13_01.jpg",
            "caption": "Trichinella spiralis female"
          },
          {
            "file": "p11_nematodes_notes_p14_01.jpg",
            "caption": "Encysted larva in striated muscle (medium power)"
          }
        ]
      },
      {
        "id": "p11_ascaris",
        "name": "Ascaris sp.",
        "commonName": "Giant Roundworm (Male, Female, T.S. & Egg)",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Phasmida",
          "Order": "Ascaridida",
          "Genus": "Ascaris"
        },
        "habitat": "Intestine of vertebrates",
        "modeOfLife": "Endoparasitic",
        "morphology": [
          "Elongated cylindrical creamy-white/pinkish body with 3 lips around mouth.",
          "Male: 15–25 cm, slender, curved posterior end. Female: ~40 cm, longer, straight pointed posterior end."
        ],
        "sif": [
          "Three lips around mouth; male tail curved vs. female tail straight",
          "Oval egg with thick protective shell surviving years in soil"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p17_02.jpg",
            "caption": "Ascaris sp. male and female"
          },
          {
            "file": "p11_nematodes_notes_p21_01.jpg",
            "caption": "T.S. of Ascaris female and male"
          },
          {
            "file": "p11_nematodes_notes_p22_01.jpg",
            "caption": "Egg of Ascaris sp."
          },
          {
            "file": "p11_nematodes_notes_p25_01.jpg",
            "caption": "T.S. of male Ascaris sp."
          },
          {
            "file": "p11_nematodes_notes_p26_01.jpg",
            "caption": "T.S. through gonads of female Ascaris sp."
          }
        ]
      },
      {
        "id": "p11_enterobius",
        "name": "Enterobius sp.",
        "commonName": "Pinworm (Female)",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Phasmida",
          "Order": "Oxyurata",
          "Genus": "Enterobius"
        },
        "habitat": "Intestine (especially in humans)",
        "modeOfLife": "Intestinal endoparasite",
        "morphology": [
          "Small white worm; female longer than male with long pointed pin-like tail."
        ],
        "sif": [
          "Pair of anterior cephalic expansions (alae) and 3 lips",
          "Long, sharply pointed tail in female"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p27_02.jpg",
            "caption": "Enterobius sp. whole mount"
          },
          {
            "file": "p11_nematodes_notes_p28_01.jpg",
            "caption": "Enterobius sp. female"
          }
        ]
      },
      {
        "id": "p11_ancylostoma",
        "name": "Ancylostoma sp. (A. duodenale)",
        "commonName": "Old World Hookworm",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Phasmida",
          "Order": "Strongylida",
          "Genus": "Ancylostoma"
        },
        "habitat": "Intestine of man, cat, and dog",
        "modeOfLife": "Intestinal endoparasite",
        "morphology": [
          "Male: 8–11 cm, copulatory bursa at posterior end with hooks. Female: 10–13 cm, tapered blunt tail."
        ],
        "sif": [
          "Two pairs of cutting teeth inside buccal cavity",
          "Male has posterior copulatory bursa"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p30_01.jpg",
            "caption": "Ancylostoma sp. overview"
          },
          {
            "file": "p11_nematodes_notes_p31_01.jpg",
            "caption": "Anterior region of Ancylostoma male (cutting teeth)"
          },
          {
            "file": "p11_nematodes_notes_p31_03.jpg",
            "caption": "Posterior region of Ancylostoma male (copulatory bursa)"
          },
          {
            "file": "p11_nematodes_notes_p33_01.jpg",
            "caption": "Anterior region of Ancylostoma female"
          }
        ]
      },
      {
        "id": "p11_necator",
        "name": "Necator sp. (N. americanus)",
        "commonName": "New World Hookworm",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Phasmida",
          "Order": "Strongylida",
          "Genus": "Necator"
        },
        "habitat": "Intestine of man, cat, and dog",
        "modeOfLife": "Intestinal endoparasite",
        "morphology": [
          "Smaller than Ancylostoma: male 7–9 cm (copulatory bursa), female 9–11 cm (pointed tail)."
        ],
        "sif": [
          "Pair of cutting plates (NOT teeth) inside buccal cavity",
          "Expanded posterior copulatory bursa in male"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p35_01.jpg",
            "caption": "Necator sp. overview"
          },
          {
            "file": "p11_nematodes_notes_p36_01.jpg",
            "caption": "Anterior region of Necator male (cutting plates)"
          },
          {
            "file": "p11_nematodes_notes_p36_02.jpg",
            "caption": "Posterior region of Necator male"
          },
          {
            "file": "p11_nematodes_notes_p40_01.jpg",
            "caption": "Comparison: Ancylostoma duodenale vs Necator americanus"
          }
        ]
      },
      {
        "id": "p11_wuchereria",
        "name": "Wuchereria bancrofti",
        "commonName": "Filaria Worm",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Phasmida",
          "Order": "Spirurida",
          "Genus": "Wuchereria",
          "Species": "Wuchereria bancrofti"
        },
        "habitat": "Adults in human lymphatic vessels/nodes; microfilariae in blood",
        "modeOfLife": "Endoparasite; primary host = man, secondary host (vector) = Culex sp. mosquito",
        "morphology": [
          "Colourless, transparent thread-like body with blunt anterior and pointed posterior end; covered by hyaline sheath."
        ],
        "sif": [
          "Sheathed microfilariae in Giemsa-stained thick blood smear",
          "Transmitted by Culex mosquito; causes lymphatic filariasis"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p42_01.jpg",
            "caption": "Microfilaria of W. bancrofti in blood smear"
          },
          {
            "file": "p11_nematodes_notes_p42_02.jpg",
            "caption": "Adults of W. bancrofti (male left, female right)"
          },
          {
            "file": "p11_nematodes_notes_p43_01.jpg",
            "caption": "Wuchereria microfilariae micrograph"
          },
          {
            "file": "p11_nematodes_notes_p43_02.jpg",
            "caption": "Wuchereria microfilaria diagram"
          }
        ]
      },
      {
        "id": "p11_meloidogyne",
        "name": "Root-knot Nematodes (Meloidogyne spp.)",
        "commonName": "Plant-Parasitic Nematode",
        "taxonomy": {
          "Phylum": "Nematoda",
          "Class": "Phasmida",
          "Order": "Tylenchida",
          "Suborder": "Tylenchina",
          "Genus": "Meloidogyne"
        },
        "habitat": "Roots of trees, shrubs, and herbaceous plants",
        "modeOfLife": "Obligate sedentary endoparasites of plants",
        "morphology": [
          "Adult female: pearly white, rounded/pear-shaped with protruding neck (350 µm–3 mm). Male: worm-like (1.2–1.5 mm)."
        ],
        "sif": [
          "Possesses a hollow stylet for piercing plant cells and ingesting nutrients",
          "Swollen pear-shaped sedentary female causing root galls (knots)"
        ],
        "images": [
          {
            "file": "p11_nematodes_notes_p46_01.jpg",
            "caption": "Head region of Meloidogyne juvenile showing stylet"
          },
          {
            "file": "p11_nematodes_notes_p46_02.jpg",
            "caption": "Adult male root-knot nematode"
          },
          {
            "file": "p11_nematodes_slides_p21_01.jpg",
            "caption": "Root-knot nematode female/galls"
          }
        ]
      }
    ]
  },
  {
    "id": "p12",
    "code": "Prac 12",
    "shortTitle": "Annelids & Minor Phyla",
    "title": "Diversity of Annelids & Minor Phyla",
    "date": "25/11/2020",
    "lecturer": "Department of Zoology",
    "objectives": [
      "Learn classification, morphology, adaptations, and diversity of Annelids and Minor Phyla."
    ],
    "outcomes": [
      "Describe morphological, biological, and ecological diversity of Polychaeta, Oligochaeta, Hirudinea, and 6 Minor Phyla."
    ],
    "concepts": [
      {
        "title": "Body Wall & Coelom Comparison",
        "bullets": [
          "Platyhelminthes: Triploblastic acoelomate (no body cavity).",
          "Nematoda: Triploblastic pseudocoelomate (pseudocoelom).",
          "Annelida: Triploblastic eucoelomate (true coelom lined by mesoderm; well-developed circular, longitudinal, and oblique muscles)."
        ]
      }
    ],
    "specimens": [
      {
        "id": "p12_nereis",
        "name": "Nereis sp.",
        "commonName": "Sandworm / Clam Worm (Specimen, Parapodium & T.S.)",
        "taxonomy": {
          "Kingdom": "Animalia",
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Errantia",
          "Family": "Nereidae",
          "Genus": "Nereis"
        },
        "habitat": "Marine; builds U-shaped burrows",
        "modeOfLife": "Active errant polychaete; locomotion & respiration by parapodia",
        "morphology": [
          "Long, narrow, bilaterally symmetrical, dorso-ventrally flattened body with distinct head (everted pharynx with jaws) and parapodia on every trunk segment.",
          "T.S.: Thick glandular epidermis; circular, oblique, and 4 bundles of longitudinal muscles (2 dorsolateral, 2 ventrolateral)."
        ],
        "sif": [
          "Distinct head with tentacles, palps, and evertible jaws",
          "Biramous parapodia with setae on every segment except head"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p08_01.jpg",
            "caption": "Nereis sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p08_02.jpg",
            "caption": "Nereis sp. live specimen"
          },
          {
            "file": "p12_annelids_notes_p09_02.jpg",
            "caption": "Nereis sp. head with everted pharynx"
          },
          {
            "file": "p12_annelids_notes_p12_01.jpg",
            "caption": "Nereis sp. parapodium"
          },
          {
            "file": "p12_annelids_notes_p14_01.jpg",
            "caption": "T.S. of Nereis sp."
          }
        ]
      },
      {
        "id": "p12_glycera",
        "name": "Glycera sp.",
        "commonName": "Smooth Bloodworm",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Errantia",
          "Family": "Glyceridae",
          "Genus": "Glycera"
        },
        "habitat": "Marine burrowing form",
        "modeOfLife": "Burrowing polychaete",
        "morphology": [
          "Elongated cylindrical body with numerous segments; short conical prostomium; reduced parapodia."
        ],
        "sif": [
          "Short conical prostomium",
          "Reduced parapodia on cylindrical body"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p17_01.jpg",
            "caption": "Glycera sp. laboratory specimen a"
          },
          {
            "file": "p12_annelids_notes_p17_03.jpg",
            "caption": "Glycera sp. burrowing in natural habitat"
          }
        ]
      },
      {
        "id": "p12_aphrodite",
        "name": "Aphrodite sp.",
        "commonName": "Sea Mouse",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Errantia",
          "Family": "Aphroditidae",
          "Genus": "Aphrodite"
        },
        "habitat": "Marine burrowing form",
        "modeOfLife": "Benthic burrowing polychaete",
        "morphology": [
          "Flat, broad, oval body with small head; dorsal surface covered with dense felt-like setae and iridescent bristles."
        ],
        "sif": [
          "Broad oval mouse-like body covered in dense setae/bristles"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p20_01.jpg",
            "caption": "Aphrodite sp. dorsal view"
          },
          {
            "file": "p12_annelids_notes_p20_03.jpg",
            "caption": "Aphrodite sp. ventral view"
          },
          {
            "file": "p12_annelids_notes_p20_05.jpg",
            "caption": "Aphrodite sp. live specimen"
          }
        ]
      },
      {
        "id": "p12_chaetopterus",
        "name": "Chaetopterus sp.",
        "commonName": "Paddle Worm",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Sedentaria",
          "Family": "Chaetopteridae",
          "Genus": "Chaetopterus"
        },
        "habitat": "U-shaped parchment burrows in sea mud",
        "modeOfLife": "Sedentary filter feeder",
        "morphology": [
          "Body divided into 3 regions: Anterior (flattened, peristomial collar, wing-like notopodia), Middle (modified parapodia forming 3 pairs of fans), Posterior (smaller segments with parapodia)."
        ],
        "sif": [
          "3 distinct body regions with 3 pairs of paddle-like fans in middle region",
          "Lives in U-shaped tubes"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p23_01.jpg",
            "caption": "Chaetopterus sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p23_03.jpg",
            "caption": "Chaetopterus sp. in U-shaped burrow"
          }
        ]
      },
      {
        "id": "p12_arenicola",
        "name": "Arenicola sp.",
        "commonName": "Lugworm / Lobe Worm",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Sedentaria",
          "Family": "Arenicolidae",
          "Genus": "Arenicola"
        },
        "habitat": "U-shaped burrows in intertidal sand/mud",
        "modeOfLife": "Sedentary deposit feeder",
        "morphology": [
          "Long, cylindrical, stout body in 3 parts: Anterior (prostomium + peristomium), Middle (parapodia + branched gills), Posterior (narrow achaetous tail tube)."
        ],
        "sif": [
          "Middle region bears prominent branched external gills",
          "Narrow posterior tail region without parapodia"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p26_01.jpg",
            "caption": "Arenicola sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p26_03.jpg",
            "caption": "Arenicola sp. live specimen"
          },
          {
            "file": "p12_annelids_notes_p27_01.jpg",
            "caption": "Arenicola sp. U-shaped burrow"
          }
        ]
      },
      {
        "id": "p12_sabella",
        "name": "Sabella sp.",
        "commonName": "Peacock Worm",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Sedentaria",
          "Family": "Sabellidae",
          "Genus": "Sabella"
        },
        "habitat": "Long parchment/mud tubes in sea",
        "modeOfLife": "Sedentary filter feeder; sexes separate",
        "morphology": [
          "Orange-brown body divided into head, thorax, and abdomen; projects a crown of feathery tentacles (radioles) when feeding."
        ],
        "sif": [
          "Feathery fan-like crown of tentacles protruding from tube"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p30_01.jpg",
            "caption": "Sabella sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p30_02.jpg",
            "caption": "Sabella sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p12_amphitrite",
        "name": "Amphitrite sp.",
        "commonName": "Terebellid Worm",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Polychaeta",
          "Order": "Sedentaria",
          "Family": "Terebellidae",
          "Genus": "Amphitrite"
        },
        "habitat": "Marine, buried in sand or mud",
        "modeOfLife": "Sedentary deposit feeder; sexes separate",
        "morphology": [
          "Elongated cylindrical body with head, thorax, and abdomen; numerous long grooved feeding tentacles and red branched gills on anterior segments."
        ],
        "sif": [
          "Mass of long extensible feeding tentacles + branched anterior gills"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p33_01.jpg",
            "caption": "Amphitrite sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p33_02.jpg",
            "caption": "Amphitrite sp. live specimen"
          }
        ]
      },
      {
        "id": "p12_pheretima",
        "name": "Pheretima sp.",
        "commonName": "Earthworm (Specimen & T.S.)",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Oligochaeta",
          "Genus": "Pheretima"
        },
        "habitat": "Burrows in moist earth",
        "modeOfLife": "Free-living terrestrial burrower; hermaphroditic",
        "morphology": [
          "Long cylindrical brownish segmented worm with glandular clitellum; lacks parapodia.",
          "T.S. through intestine: cuticle, epidermis, circular & longitudinal muscles, true coelom, dorsal & ventral blood vessels, ventral nerve cord, excretory organs, and dorsal intestinal fold (typhlosole after segments 21–26)."
        ],
        "sif": [
          "Prominent glandular clitellum (no parapodia)",
          "T.S. shows true coelom and internal dorsal typhlosole fold"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p37_01.jpg",
            "caption": "Pheretima sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p37_03.jpg",
            "caption": "Pheretima sp. in natural habitat"
          },
          {
            "file": "p12_annelids_notes_p39_01.jpg",
            "caption": "T.S. through intestine of Pheretima sp."
          },
          {
            "file": "p12_annelids_notes_p40_01.jpg",
            "caption": "T.S. of Pheretima sp. micrograph"
          }
        ]
      },
      {
        "id": "p12_hirudo",
        "name": "Hirudo sp.",
        "commonName": "Medicinal Leech (Specimen & T.S.)",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Hirudinea",
          "Genus": "Hirudo"
        },
        "habitat": "Fresh water, ponds, marshes, streams, and lakes",
        "modeOfLife": "Ectoparasite (blood-sucking)",
        "morphology": [
          "Cylindrical, elongated, dorso-ventrally flattened body with well-developed anterior and posterior suckers.",
          "T.S.: Thin transparent cuticle, single-layer epidermis, circular, longitudinal, and oblique muscles."
        ],
        "sif": [
          "Well-developed anterior and posterior suckers; lacks setae/parapodia"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p43_02.jpg",
            "caption": "Hirudo sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p43_03.jpg",
            "caption": "Hirudo sp. live specimen"
          },
          {
            "file": "p12_annelids_notes_p45_01.jpg",
            "caption": "T.S. of Hirudo sp."
          }
        ]
      },
      {
        "id": "p12_pontobdella",
        "name": "Pontobdella sp.",
        "commonName": "Marine Leech",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Hirudinea",
          "Genus": "Pontobdella"
        },
        "habitat": "Marine (parasitic on skates/rays/elasmobranchs)",
        "modeOfLife": "Marine ectoparasite; hermaphrodite",
        "morphology": [
          "Elongated cylindrical body bearing two suckers; eyes absent; skin covered with warty tubercles giving a rough leathery appearance."
        ],
        "sif": [
          "Body covered with warts (rough leathery skin)",
          "Eyes absent; prominent disc-like suckers"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p48_01.jpg",
            "caption": "Pontobdella sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p48_03.jpg",
            "caption": "Pontobdella sp. live specimen"
          }
        ]
      },
      {
        "id": "p12_glossiphonia",
        "name": "Glossiphonia sp.",
        "commonName": "Freshwater Snail Leech",
        "taxonomy": {
          "Phylum": "Annelida",
          "Class": "Hirudinea",
          "Genus": "Glossiphonia"
        },
        "habitat": "Fresh water",
        "modeOfLife": "Freshwater predator/ectoparasite",
        "morphology": [
          "Small, flat, broad, oval body (yellow, pink, or green); ventral anterior sucker and freely located posterior sucker."
        ],
        "sif": [
          "Short, broad, flat oval leech body (leaf-like)",
          "Ventral anterior sucker and distinct posterior sucker"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p50_01.jpg",
            "caption": "Glossiphonia sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p50_03.jpg",
            "caption": "Glossiphonia sp. live specimen"
          }
        ]
      },
      {
        "id": "p12_pleurobrachia",
        "name": "Pleurobrachia sp.",
        "commonName": "Sea Gooseberry (Minor Phylum: Ctenophora)",
        "taxonomy": {
          "Phylum": "Ctenophora",
          "Class": "Tentaculata",
          "Order": "Cydippida",
          "Genus": "Pleurobrachia"
        },
        "habitat": "Marine pelagic",
        "modeOfLife": "Carnivorous pelagic; hermaphrodite; lifespan 4–6 months",
        "morphology": [
          "Virtually transparent globular body with 8 comb rows of cilia (ctenes) and 2 long retractile tentacles."
        ],
        "sif": [
          "Transparent globular body with 8 ciliated comb rows",
          "Two long branched retractile tentacles (colloblasts, no nematocysts)"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p53_01.jpg",
            "caption": "Pleurobrachia sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p53_02.jpg",
            "caption": "Pleurobrachia sp. live specimen"
          }
        ]
      },
      {
        "id": "p12_bugula",
        "name": "Bugula sp.",
        "commonName": "Moss Animal (Minor Phylum: Ectoprocta / Bryozoa)",
        "taxonomy": {
          "Phylum": "Ectoprocta (Bryozoa)",
          "Order": "Cheilostomata",
          "Genus": "Bugula"
        },
        "habitat": "Tropical and subtropical marine waters",
        "modeOfLife": "Sessile colonial filter feeder",
        "morphology": [
          "Delicate branching plant-like colonies of zooids with lophophore and bird's-head avicularia."
        ],
        "sif": [
          "Tufted branching bryozoan colony",
          "Zooids bear lophophore and specialized avicularia"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p55_01.jpg",
            "caption": "Bugula sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p55_02.jpg",
            "caption": "Bugula sp. in natural habitat"
          }
        ]
      },
      {
        "id": "p12_lingula",
        "name": "Lingula sp.",
        "commonName": "Lamp Shell (Minor Phylum: Brachiopoda)",
        "taxonomy": {
          "Phylum": "Brachiopoda",
          "Order": "Inarticulata",
          "Genus": "Lingula"
        },
        "habitat": "Burrows in coastal sea floor",
        "modeOfLife": "Living fossil; sedentary detritus filter feeder",
        "morphology": [
          "Dorsal-ventral bivalved chitinophosphatic shell with a long fleshy muscular stalk (pedicle)."
        ],
        "sif": [
          "Living fossil with flat tongue-shaped valves and long fleshy pedicle stalk"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p57_01.jpg",
            "caption": "Lingula sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p57_02.jpg",
            "caption": "Lingula sp. live specimen in natural habitat"
          }
        ]
      },
      {
        "id": "p12_sagitta",
        "name": "Sagitta sp.",
        "commonName": "Arrow Worm (Minor Phylum: Chaetognatha)",
        "taxonomy": {
          "Phylum": "Chaetognatha",
          "Genus": "Sagitta"
        },
        "habitat": "Marine (small benthic/pelagic form)",
        "modeOfLife": "Predatory; hermaphrodite",
        "morphology": [
          "Transparent, torpedo/arrow-shaped body with lateral and caudal fins and grasping spines around head."
        ],
        "sif": [
          "Arrow-shaped transparent body with lateral/caudal fins",
          "Curved grasping spines flanking head"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p59_01.jpg",
            "caption": "Sagitta sp. micrograph"
          },
          {
            "file": "p12_annelids_notes_p59_02.jpg",
            "caption": "Sagitta sp. diagram"
          }
        ]
      },
      {
        "id": "p12_priapulus",
        "name": "Priapulus sp.",
        "commonName": "Priapulid Worm (Minor Phylum: Priapulida)",
        "taxonomy": {
          "Phylum": "Priapulida",
          "Genus": "Priapulus"
        },
        "habitat": "Mud of shallow marine waters",
        "modeOfLife": "Burrowing marine worm",
        "morphology": [
          "Cylindrical unsegmented body with retractable spiny introvert (proboscis), annulated trunk, and branched caudal appendage."
        ],
        "sif": [
          "Bulbous retractable anterior introvert + bushy posterior caudal appendage"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p61_01.jpg",
            "caption": "Priapulus sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p61_02.jpg",
            "caption": "Priapulus sp. detail"
          }
        ]
      },
      {
        "id": "p12_peripatus",
        "name": "Peripatus sp.",
        "commonName": "Velvet Worm (Minor Phylum: Onychophora)",
        "taxonomy": {
          "Phylum": "Onychophora",
          "Genus": "Peripatus"
        },
        "habitat": "Moist terrestrial habitats (under logs/leaf litter)",
        "modeOfLife": "Predatory; evolutionary link between Annelida and Arthropoda",
        "morphology": [
          "Flattened cylindrical velvety body with pairs of unjointed fleshy legs (lobopods), antennae, and paired gonads."
        ],
        "sif": [
          "Velvety caterpillar-like body with paired clawed lobopod legs",
          "Connecting link between Annelids and Arthropods"
        ],
        "images": [
          {
            "file": "p12_annelids_notes_p63_01.jpg",
            "caption": "Peripatus sp. laboratory specimen"
          },
          {
            "file": "p12_annelids_notes_p63_02.jpg",
            "caption": "Peripatus sp. live specimen"
          },
          {
            "file": "p12_annelids_notes_p64_01.jpg",
            "caption": "T.S. of Peripatus sp."
          }
        ]
      }
    ]
  }
];
