// Tile Base Glossary
// 0: Empty, 1: House, 2: Factory, 3: Park, 4: Solar, 5: River (dirty)
// Built/Retrofit classes
// 11: House with Rainwater Harvesting
// 12: Compost Pit (on empty)
// 13: Upgraded Drainage
// 14: Solar Panels on House
// 15: Smart Traffic System
// 16: Regulated Filter Industry
// 17: Waste Segregation Center
// 18: EV Charging Station
// 19: Metro Station
// 20: Cleanly Restored River
// 21: Smart Energy Grid
// 22: E-Waste plant
// 23: AI Traffic Node

const levelsConfig = {
  // === LEVEL 1: Paithan ===
  1: {
    name: 'Paithan (Small Town)',
    initialMap: [
      [0, 1, 1, 5, 0],
      [0, 0, 1, 5, 0],
      [0, 0, 1, 5, 1],
      [0, 0, 1, 1, 1],
      [0, 1, 0, 0, 0]
    ],
    missions: [
      { solId: 'rainwater', title: 'Install rainwater harvesting system', completed: false, reward: 200, 
        problemDetails: 'Groundwater Depletion & Water Scarcity: Small towns rely heavily on borewells, drawing water from aquifers far faster than nature can replenish them. As concrete spreads, natural soil absorption is blocked, leading to severe droughts in the summer months and forcing towns to rely on expensive water tankers.', 
        solutionDetails: 'Rainwater Harvesting (RWH): Capturing rain directly from village rooftops and channeling it into underground recharge trenches allows the water table to naturally replenish. This creates a hyper-local, sustainable water buffer that protects Paithan from climate-induced droughts during the dry season.' 
      },
      { solId: 'compost', title: 'Build compost pits', completed: false, reward: 200, 
        problemDetails: 'Toxic Open Waste Dumping: With no centralized waste management, wet garbage rots in the open. As it decays anaerobically (without oxygen), it releases methane—a greenhouse gas 25 times more potent than CO2. It also breeds disease vectors, causing severe local health crises.', 
        solutionDetails: 'Aerobic Backyard Composting: Creating structured compost pits allows organic waste to decompose aerobically. Instead of emitting potent methane, it converts food scraps into nutrient-rich humus organic fertilizer. This massively diverts landfill waste and restores depleted local soil health.' 
      },
      { solId: 'trees', title: 'Plant 100 trees', completed: false, reward: 300, 
        problemDetails: 'Deforestation & Microclimate Heating: Expanding agricultural and housing borders has stripped away native canopy cover. Without trees, the soil dries out faster, surface runoff causes erosion, and the local temperature rises due to the lack of natural transpiration cooling.', 
        solutionDetails: 'Native Afforestation: Planting native trees like Neem and Banyan creates natural carbon sinks that absorb airborne CO2. The canopy casts dense shadows, lowering ambient air temperatures (combating the heat island effect), while the root systems prevent soil erosion and improve groundwater retention.' 
      },
      { solId: 'drainage', title: 'Upgrade drainage system', completed: false, reward: 400, 
        problemDetails: 'Unregulated Sewage Discharge: Most small towns lack sophisticated greywater and blackwater sewage pipelines. During monsoons, raw wastewater spills into the Godavari river, causing eutrophication (massive toxic algae blooms that suffocate fish) and spreading waterborne pathogens.', 
        solutionDetails: 'Sustainable Urban Drainage Systems (SUDS): Upgrading to closed, filtered drainage networks ensures that toxic runoff is managed before it hits the river. Implementing permeable surfaces and bio-swales slows down rainwater, naturally filtering out pollutants before they breach the Godavari ecosystem.' 
      },
      { solId: 'solar_house', title: 'Install solar panels on houses', completed: false, reward: 500, 
        problemDetails: 'Fossil Fuel Grid Reliance: Rural grids are highly unreliable. To compensate for blackouts, residents fire up highly polluting diesel generators. The base regional power grid is also largely fueled by coal combustion, releasing massive amounts of CO2 and sulfur dioxide.', 
        solutionDetails: 'Decentralized Rooftop Solar: Installing photovoltaic panels directly on homes circumvents the dirty central grid. This provides energy independence and a zero-emission footprint, instantly removing diesel particulates from the neighborhood air and democratizing town energy.' 
      }
    ],
    solutions: [
      { id: 'rainwater', name: 'Rainwater Harvesting', cost: 150, validTargets: [1], targetDesc: 'A Residential House', outputState: 11, impact: { water: 20 }, aiTradeoff: 'Retrofitting houses costs funds, but secures long-term water resilience.' },
      { id: 'compost', name: 'Compost Pit', cost: 100, validTargets: [0], targetDesc: 'Empty space', outputState: 12, impact: { pollution: -10, greenCover: 5 }, aiTradeoff: 'Taking up land for compost is good, but make sure to leave room for trees!' },
      { id: 'trees', name: 'Plant Trees', cost: 80, validTargets: [0], targetDesc: 'Empty space', outputState: 3, impact: { greenCover: 15, pollution: -5 }, aiTradeoff: 'Trees take time to grow. Don\'t forget immediate pollution stoppers.' },
      { id: 'drainage', name: 'Upgrade Drainage', cost: 300, validTargets: [0, 1], targetDesc: 'House or Empty Plot', outputState: 13, impact: { pollution: -15, water: 10 }, aiTradeoff: 'Drainage repairs are expensive but save the river ecosystems.' },
      { id: 'solar_house', name: 'Rooftop Solar', cost: 250, validTargets: [1, 11, 13], targetDesc: 'An Existing House', outputState: 14, impact: { energy: 25 }, aiTradeoff: 'Great for decentralized energy. Be mindful of battery waste later!' }
    ]
  },

  // === LEVEL 2: Ahilyanagar ===
  2: {
    name: 'Ahilyanagar (Tier 2 City)',
    initialMap: [
      [2, 2, 0, 1, 1, 0],
      [2, 2, 0, 1, 1, 1],
      [0, 0, 0, 0, 0, 0],
      [1, 1, 0, 1, 1, 1],
      [1, 1, 0, 1, 1, 0],
      [1, 1, 0, 0, 0, 0]
    ],
    missions: [
      { solId: 'smart_traffic', title: 'Design smart traffic system', completed: false, reward: 500, 
        problemDetails: 'Induced Traffic Congestion: As Tier-2 cities grow, unstructured intersections force thousands of combustion vehicles to idle simultaneously. This idling produces massive spikes in localized NOX (Nitrogen Oxide) and PM2.5 emissions, deeply lowering the city\'s air quality index.', 
        solutionDetails: 'Algorithmic Traffic Smoothing: Employing IoT smart signals dynamically syncs green lights with traffic density. Removing stop-and-go friction radically limits engine idling, dropping microscopic airborne pollutants and vastly increasing the efficiency of existing road networks.' 
      },
      { solId: 'filter_industry', title: 'Regulate industries (Filters)', completed: false, reward: 800, 
        problemDetails: 'Unregulated Industrial Smog: Sprawling industrial belts frequently burn raw coal or heavy fuel oils without exhaust filtering. They spew heavy particulate matter, sulfur aerosols, and volatile organic compounds (VOCs) into the air, sparking severe local lung and cardiovascular issues.', 
        solutionDetails: 'Electrostatic Precipitators & Scrubbers: Forcing industries to retrofit their exhausted stacks with wet scrubbers and electrostatic precipitators captures up to 99% of toxic ash before it enters the atmosphere, protecting downwind civilian zones from fallout.' 
      },
      { solId: 'urban_forest', title: 'Add urban forests', completed: false, reward: 400, 
        problemDetails: 'Urban Heat Island (UHI) Effect: Concrete, asphalt, and building roofs absorb enormous amounts of solar radiation during the day and re-radiate it at night. This traps heat, spiking the city core temperatures up to 5°C hotter than rural areas and skyrocketing AC grid usage.', 
        solutionDetails: 'High-Density Miyawaki Urban Forests: Planting highly dense patches of native forests in urban voids creates intensely powerful cooling zones. Through evapotranspiration, these forests significantly drop surrounding temperatures while aggressively filtering out carbon and dust.' 
      },
      { solId: 'waste_segregation', title: 'Implement waste segregation', completed: false, reward: 600, 
        problemDetails: 'Mixed Waste Crisis: When wet organics, plastics, and toxic materials are tossed in the same bins, it makes recycling nearly mathematically and physically impossible. Mixed landfills grow exponentially, leaching heavy metals into the municipal soil and catching fire during summers.', 
        solutionDetails: 'Source-Level Segregation Frameworks: Establishing dedicated multi-bin processing hubs forces waste into pure streams (Wet, Dry, Hazardous). Pure streams allow advanced bioreactors to process wet waste while enabling circular-economy plastic shredding.' 
      },
      { solId: 'ev_charging', title: 'Promote EV charging stations', completed: false, reward: 700, 
        problemDetails: 'Internal Combustion Engine (ICE) Dominance: Gasoline and diesel scooters and cars make up 80% of Tier-2 transit. The collective tailpipe tailpipe emissions trap localized heat and massive carbon streams inside the city streets every single day.', 
        solutionDetails: 'EV Infrastructure Subsidization: Distributing fast-charging EV corridors dissolves "Range Anxiety". By guaranteeing charge spots, citizens can pivot to zero-tailpipe-emission transit, transforming the acoustic noise level and chemical air quality of the city.' 
      }
    ],
    solutions: [
      { id: 'smart_traffic', name: 'Smart Signals', cost: 400, validTargets: [0], targetDesc: 'Empty Road Node', outputState: 15, impact: { pollution: -10, happiness: 10 }, aiTradeoff: 'If you expand roads, traffic might just increase (induced demand). Smart signals are better.' },
      { id: 'filter_industry', name: 'Factory Filters', cost: 600, validTargets: [2], targetDesc: 'Industrial Factory', outputState: 16, impact: { pollution: -25 }, aiTradeoff: 'Retrofitting factories severely cuts pollution but costs a lot of industrial capital.' },
      { id: 'urban_forest', name: 'Urban Forest', cost: 200, validTargets: [0], targetDesc: 'Empty space', outputState: 3, impact: { greenCover: 20, happiness: 15 }, aiTradeoff: 'Forests use up prime real estate. Planners must balance density with green space.' },
      { id: 'waste_segregation', name: 'Waste Plant', cost: 500, validTargets: [0], targetDesc: 'Empty space', outputState: 17, impact: { pollution: -20 }, aiTradeoff: 'Locate this away from residential zones if possible to maintain happiness.' },
      { id: 'ev_charging', name: 'EV Station', cost: 350, validTargets: [0, 1], targetDesc: 'Empty space or House', outputState: 18, impact: { energy: -5, pollution: -10 }, aiTradeoff: 'EVs reduce tailpipe emissions, but they increase base energy load on the grid!' }
    ]
  },

  // === LEVEL 3: Pune ===
  3: {
    name: 'Pune (Metro City)',
    initialMap: [
      [1, 1, 1, 5, 2, 2, 1],
      [1, 1, 0, 5, 2, 2, 1],
      [0, 0, 0, 5, 0, 0, 0],
      [1, 1, 0, 5, 1, 1, 1],
      [1, 1, 0, 0, 0, 1, 1],
      [1, 1, 1, 0, 1, 1, 1],
      [0, 0, 0, 0, 0, 0, 0]
    ],
    missions: [
      { solId: 'metro', title: 'Build metro expansion strategy', completed: false, reward: 2000, 
        problemDetails: 'Transit Gridlock and Mass Carbon: Metros face extreme population density. Millions of personal cars on the road create insurmountable carbon footprints, immense logistical gridlock, and lethal smog. Expanding wider roads only induces more traffic.', 
        solutionDetails: 'High-Capacity Metro Rail Interface: Developing a multi-line electric Metro transit system removes hundreds of thousands of individual cars from the streets. Powered by a green grid, mass transit boasts the absolute lowest carbon-per-passenger ratio in urban engineering.' 
      },
      { solId: 'clean_river', title: 'Clean and restore rivers', completed: false, reward: 1500, 
        problemDetails: 'Hyper-Polluted Lifelines: Massive urban sprawl typically suffocates the rivers (like Mula-Mutha). Chemical runoff, blackwater, and solid waste choking the waterflow creates dead zones where oxygen severely depletes, preventing local fauna from surviving.', 
        solutionDetails: 'Complete Ecological Riverfront Revival: Utilizing heavy riverbank bio-remediation, aeration engines, and upstream strict effluent blockades rapidly boosts oxygen levels in the water. Reintroducing native wetland flora along the banks creates a natural filter that permanently heals the biome.' 
      },
      { solId: 'smart_grid', title: 'Smart energy grid', completed: false, reward: 1200, 
        problemDetails: 'Inefficient Energy Bleed: Giant cities suffer from load imbalances where some sectors overdraw power while others sit idle. The archaic physical grid loses roughly 20% of its stored energy purely through transmission heat loss, forcing fossil fuel plants to over-produce.', 
        solutionDetails: 'AI-Driven Smart Grid Distribution: Installing automated substations balances electrical loads in real-time. It elegantly routes excess renewable power (like midday solar) into massive grid-scale batteries, drastically cutting blackout rates and completely eliminating transmission bloat.' 
      },
      { solId: 'ewaste', title: 'E-waste recycling plants', completed: false, reward: 1000, 
        problemDetails: 'The Electronic Waste Mountain: As a tech-hub, massive quantities of discarded servers, phones, and batteries contain deadly heavy metals like Lead, Mercury, and Cadmium. When dumped into normal landfills, these leak directly into the deeper water tables.', 
        solutionDetails: 'Specialized High-Tech E-Waste Mills: These plants safely extract silicon, gold, and lithium from old electronics via precise chemical baths. This circular economy prevents heavy metal leakage and mitigates the horrifying ecological cost of mining fresh rare-earth metals.' 
      },
      { solId: 'ai_traffic', title: 'AI-based traffic optimization', completed: false, reward: 1500, 
        problemDetails: 'Public Transit Blindspots: Existing bus routing is static, leading to empty buses burning fuel on dead routes while high-density areas suffer massive delays, forcing users to take polluting taxis or buy private cars instead.', 
        solutionDetails: 'Algorithmic Fleet Management: Implementing AI routing tools tracks GPS, weather, and commuter cell signals in real-time to dispatch electric buses exactly where they are needed at peak efficiency. This prevents ghost buses and guarantees completely frictionless green public transit.' 
      }
    ],
    solutions: [
      { id: 'metro', name: 'Metro Station', cost: 1500, validTargets: [0], targetDesc: 'Empty Space', outputState: 19, impact: { pollution: -30, happiness: 20 }, aiTradeoff: 'Metro takes huge initial capital and displaces some land, but the long term payoff is unmatched.' },
      { id: 'clean_river', name: 'River Restoration', cost: 1000, validTargets: [5], targetDesc: 'Polluted River', outputState: 20, impact: { water: 40, happiness: 15 }, aiTradeoff: 'Restoring rivers requires blocking industrial dumping upstream first to be permanent.' },
      { id: 'smart_grid', name: 'Smart Grid', cost: 800, validTargets: [0], targetDesc: 'Empty area', outputState: 21, impact: { energy: 40 }, aiTradeoff: 'Replacing ancient grid infrastructure ensures no energy is wasted in transmission.' },
      { id: 'ewaste', name: 'E-Waste Plant', cost: 900, validTargets: [0], targetDesc: 'Empty area', outputState: 22, impact: { pollution: -15, funds: 200 }, aiTradeoff: 'Recycling E-waste is profitable but poses local health hazards if not managed properly.' },
      { id: 'ai_traffic', name: 'AI Traffic Hub', cost: 1200, validTargets: [0], targetDesc: 'Empty area', outputState: 23, impact: { pollution: -20, energy: -10 }, aiTradeoff: 'AI systems require constant energy and server upkeep, but drastically optimize logistics.' }
    ]
  }
};

export default levelsConfig;
