export const BOILER_STAGES = [
  {
    id: "shell",
    number: "01",
    shortLabel: "Steel Shell",
    title: "Boiler Shell Fabrication",
    eyebrow: "STAGE 01 · PRESSURE VESSEL",
    summary:
      "Heavy boiler-quality steel plates are rolled and precision-welded into the main cylindrical pressure vessel shell—the structural backbone of every three-pass packaged steam boiler.",
    whatIsMade:
      "The outer cylindrical drum, end tube plates and Class I fusion-welded longitudinal and circumferential seams form the pressure-retaining boundary.",
    whyItMatters:
      "Accurate circularity, plate thickness and seam integrity are essential for safely containing steam under industrial operating pressures.",
    terms: ["Class I fusion-welded", "Cylindrical shell", "Tube plates", "Pressure vessel"],
    callouts: [
      { label: "Cylindrical Shell", anchor: [0, 1.18, 0.25] },
      { label: "Tube Plate", anchor: [2.35, 0.2, 0.55] },
    ],
  },
  {
    id: "furnace",
    number: "02",
    shortLabel: "Furnace",
    title: "Furnace & Combustion Chamber",
    eyebrow: "STAGE 02 · FIRST PASS",
    summary:
      "A generously proportioned, eccentrically located furnace is fitted inside the shell alongside the internal wetback reversing chamber—opening a cutaway view to reveal the core combustion path.",
    whatIsMade:
      "The internal furnace forms the first pass where atomized fuel ignites, transfers radiant heat to the surrounding water, and enters the fully wetback rear reversing chamber.",
    whyItMatters:
      "Ample furnace volume helps maximize radiant heat absorption, avoid flame impingement on the rear wall, prevent clinker formation and extend furnace life.",
    terms: ["Eccentric furnace", "Wetback chamber", "First pass", "Radiant heat"],
    callouts: [
      { label: "Eccentric Furnace", anchor: [0.2, -0.22, 0.1] },
      { label: "Wetback Chamber", anchor: [-1.85, 0.1, 0.2] },
    ],
  },
  {
    id: "tubes",
    number: "03",
    shortLabel: "Smoke Tubes",
    title: "Heat Exchanger & Tube Assembly",
    eyebrow: "STAGE 03 · 2ND & 3RD PASS",
    summary:
      "Staggered smoke tubes are inserted and expanded into the front and rear tube plates on one side of the eccentric furnace, completing the three-pass convective heat-exchange circuit.",
    whatIsMade:
      "Second- and third-pass fire-tube bundles route hot flue gases through water-submerged steel tubes before exiting into the smoke box.",
    whyItMatters:
      "Submerged multi-pass tubes recover convective heat efficiently while the staggered layout leaves outer furnace surfaces accessible for inspection and scale removal.",
    terms: ["Smoke-tube bundle", "Staggered layout", "Convective transfer", "Three-pass"],
    callouts: [
      { label: "2nd & 3rd Pass Tubes", anchor: [0.65, 0.52, -0.22] },
      { label: "Flue Gas Path", anchor: [-1.2, 0.56, 0.2] },
    ],
  },
  {
    id: "welding",
    number: "04",
    shortLabel: "Welding",
    title: "Welding & Structural Assembly",
    eyebrow: "STAGE 04 · JOINING & SKID",
    summary:
      "Shell seams, tube plates, nozzle necks and heavy-duty saddle supports are welded and locked onto the structural steel skid base—unifying pressure parts into one rigid assembly.",
    whatIsMade:
      "Circumferential seam welds, saddle cradles, I-beam skid framing, rear flue box and structural lifting lugs are joined as per IBR fabrication practices.",
    whyItMatters:
      "Strong structural framing supports the vessel during transport, rigging and thermal expansion on the boiler-house floor.",
    terms: ["Seam welding", "Saddle supports", "Steel skid frame", "IBR fabrication"],
    callouts: [
      { label: "Weld Seam Ring", anchor: [0.0, 1.16, 0.0] },
      { label: "Saddle Skid Base", anchor: [-1.35, -1.25, 0.65] },
    ],
  },
  {
    id: "cladding",
    number: "05",
    shortLabel: "Insulation",
    title: "Insulation & External Cladding",
    eyebrow: "STAGE 05 · THERMAL ENVELOPE",
    summary:
      "A high-density thermal insulation blanket wraps the pressure vessel before brushed metallic cladding sheets are fitted around the body with neat circumferential bands.",
    whatIsMade:
      "Thermal insulation lining and protective outer metallic cladding enclose the cylindrical boiler shell while leaving openings for nozzles and mountings.",
    whyItMatters:
      "Effective insulation minimizes standby and radiant heat loss from the boiler surface, supporting safer boiler-house temperatures and better thermal efficiency.",
    terms: ["Thermal insulation", "Outer cladding", "Heat-loss reduction", "Seam bands"],
    callouts: [
      { label: "Insulation Layer", anchor: [-0.95, 1.16, 0.35] },
      { label: "Metallic Cladding", anchor: [0.95, 1.18, 0.45] },
    ],
  },
  {
    id: "piping",
    number: "06",
    shortLabel: "Piping & Controls",
    title: "Piping, Valves & Control System",
    eyebrow: "STAGE 06 · INSTRUMENTATION",
    summary:
      "Feed-water pumps, stainless piping manifolds, flanged isolation valves, safety valves, pressure gauges, the Mobrey-type water-level controller, front burner assembly and control panel are connected.",
    whatIsMade:
      "Piping runs, dual vertical multistage feed pumps, burner programmer interlocks, external float chamber controller, front blower/burner and top service catwalk.",
    whyItMatters:
      "Integrated controls automate start-up, firing, feed-pump cycling and low-water burner lockout so steam is delivered safely under fluctuating process loads.",
    terms: ["Mobrey dual controller", "Burner programmer", "Safety valves", "Feed pumps"],
    callouts: [
      { label: "Steam & Safety Valves", anchor: [-0.55, 1.65, 0.05] },
      { label: "Feed Pumps & Piping", anchor: [0.25, -0.55, 1.48] },
      { label: "Control Panel", anchor: [1.55, -0.35, 1.52] },
    ],
  },
  {
    id: "final",
    number: "07",
    shortLabel: "Final Boiler",
    title: "Quality Inspection & Final Boiler",
    eyebrow: "STAGE 07 · READY FOR DISPATCH",
    summary:
      "The completed packaged boiler—fitted with hinged orange front smoke-box doors for easy tube cleaning—undergoes final inspection and applicable statutory testing under IBR norms.",
    whatIsMade:
      "Fully assembled three-pass wetback packaged boiler complete with nameplate, mountings, burner/blower, control cabinet and service platform.",
    whyItMatters:
      "Documented inspection and compliance checks confirm readiness for safe erection, commissioning and long-term industrial operation.",
    terms: ["IBR Class I", "Final inspection", "Front door access", "Commissioning ready"],
    callouts: [
      { label: "Front Smoke-Box Door", anchor: [2.58, 0.25, 0.0] },
      { label: "Service Platform", anchor: [0.0, 2.02, -0.35] },
    ],
    ctaLabel: "Explore Our Boiler Solutions",
    ctaHref: "#products",
  },
];
