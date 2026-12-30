// ClimateSim Site-Wide Search (shared across all pages & PWA)
(function initClimateSimSiteSearch() {
  if (window.__climateSimSearchInitialized) return;
  window.__climateSimSearchInitialized = true;

  const SITE_SEARCH_INDEX = [
    {
      title: "What's New on ClimateSim (Changelog & Recent Updates)",
      page: "What's New",
      url: "whats_new.html",
      tags: "whats new changelog updates releases frost days 30c stripes million year slider snow scotland arctic sea ice denialism",
      desc: "Running changelog of new ClimateSim charts, Met Office datasets, and interactive features with direct links."
    },
    {
      title: "Local Community Action (ANTIDOTE & WLCAN · #local-community-action)",
      page: "What Can I Do?",
      url: "what_can_i_do.html#local-community-action",
      tags: "local community action antidote antidotelive.studio wlcan west lothian scotland climate hub civic square cooperation hull grassroots",
      desc: "Grassroots UK & Scottish community climate action links including ANTIDOTE (antidotelive.studio), WLCAN, and Scottish Climate Action Hubs."
    },
    {
      title: "UK Air Frost Days Stripes (1931–2025) & CET Days ≥ 30°C Stripes (1878–2025)",
      page: "UK Impacts",
      url: "uk_climate_impacts_500_years.html#frost-days-stripes",
      tags: "frost days air frost haduk-grid met office 30c hot days hadcet climate stripes bbc",
      desc: "Official Met Office Climate Stripes showing UK air frost days falling 26% since 1961–1990 and Central England ≥30°C days rising 6.3×."
    },
    {
      title: "NASA CERES Satellite Measurements (Rising Atmospheric Absorption & EEI)",
      page: "Guide & Proofs (Page 2)",
      url: "index.html#page-transfer",
      tags: "nasa ceres satellite energy imbalance kramer loeb 2021 absorption co2 forcing toa radiation",
      desc: "Multi-year NASA CERES satellite measurements (ceres.larc.nasa.gov/science/) directly observing increased atmospheric energy absorption as CO₂ rose."
    },
    {
      title: "Met Office Climate Data Portal & Science-Based Climate Websites",
      page: "Guide & References",
      url: "index.html#page-methodology",
      tags: "climate.metoffice.cloud met office hadley centre ukcp18 copernicus c3s ipcc wmo carbon brief realclimate wwa ccc showyourstripes global carbon budget",
      desc: "Curated UK and international science-based climate portals: climate.metoffice.cloud, HadOBS, Copernicus C3S, IPCC, WMO, Carbon Brief, WWA, RealClimate, and UK CCC."
    },
    {
      title: "Arctic Sea Ice Collapse & Ice–Albedo Feedback",
      page: "Arctic Sea Ice",
      url: "arctic_sea_ice.html",
      tags: "arctic sea ice nsidc piomas volume extent albedo feedback 4x amplification blue ocean ice free september kim 2023 jahn 2024 pistone rantanen",
      desc: "Interactive 1979–2025 NSIDC September sea ice extent & PIOMAS volume tracker, ice-albedo feedback lab, 4× Arctic amplification, and ice-free projections."
    },
    {
      title: "Atmospheric Dust & Earth's Climate (Cooling Brake, Infrared Trap & Global Fertiliser)",
      page: "Atmospheric Dust",
      url: "atmospheric_dust.html",
      tags: "atmospheric mineral dust sahara bodele kok 2023 nasa emit radiative forcing cooling warming masking 8 percent amazon phosphorus fertilization southern ocean iron snow albedo darkening hurricanes saharan air layer cirrus ice nucleation ipcc ar6",
      desc: "Interactive radiative tug-of-war lab & global dust plume map: how 2–5 Gt/yr of mineral dust rose ~55% since 1850, masks ~8% of greenhouse warming, fertilises the Amazon, darkens snow, and modulates Atlantic storms."
    },
    {
      title: "Climate Denialism, Delay & The Unreported Emergency",
      page: "Denialism & Delay",
      url: "denialism.html",
      tags: "denialism delay media silence headlines too expensive only 1 percent 1958 ipcc ar6 tipping points net zero",
      desc: "Why climate change rarely leads the news, why 'too expensive' and 'only 1%' fail, and why 60 years of verified physical reality show even immediate Net Zero crosses tipping points."
    },
    {
      title: "Earth's Energy Imbalance (Plain-English Intro)",
      page: "Introduction",
      url: "index.html#Intro",
      tags: "greenhouse effect heat trap blanket infrared co2 warming basics simple mode",
      desc: "Interactive 1D atmospheric column explaining how greenhouse gases trap outgoing infrared heat."
    },
    {
      title: "Earth's Heat Trap (Plain-English Climate Guide)",
      page: "Heat Trap Guide",
      url: "earth_heat_trap.html",
      tags: "earth heat trap plain english climate guide sun reader intro",
      desc: "Standalone plain-English guide explaining why our planet is warming and practical pathways to restore balance."
    },
    {
      title: "Dr. Susi Arnott — Climate Literacy 'zine (52-Page Illustrated Primer, Free PDF)",
      page: "Heat Trap Guide & References",
      url: "earth_heat_trap.html#climate-literacy-zine",
      tags: "susi arnott climate literacy zine illustrated booklet ladybird pdf numeracy plain english primer further reading",
      desc: "52-page illustrated, Ladybird-book-style climate literacy and numeracy primer by Dr. Susi Arnott with a free PDF download."
    },
    {
      title: "Carbon Brief/IEA: Global Fossil CO₂ Set to Dip ~0.5% in 2026, UK Neonics & Solid-Fuel Health Study (12 Dec 2026)",
      page: "Climate News",
      url: "news.html",
      tags: "carbon brief iea global fossil co2 fall 2026 electrification energy shock wildlife trusts neonicotinoids bees solid fuel wood burning stove lung function health",
      desc: "Dec 11–12, 2026 dispatches: Carbon Brief/IEA 2026 emissions & electrification report, Wildlife Trusts neonicotinoid warning, and 19-year solid-fuel lung study."
    },
    {
      title: "China Is Past Peak Oil Demand (2025 Peak, ~8% Drop in 2026), Top Refiner Sinopec Says",
      page: "Climate News Archive",
      url: "news_archive/2026-12-11.html#china-peak-oil-sinopec-2026",
      tags: "china peak oil demand sinopec edri 2025 2026 8 percent drop ev electric vehicles nev gasoline diesel oilprice",
      desc: "Dec 2026 Sinopec Economics & Development Research Institute outlook: China's oil demand peaked in 2025 (~5 years early) and fell ~8% in 2026 as EVs displace petrol and diesel."
    },
    {
      title: "UK Energy Resilience Strategy, Scottish Peatlands, Heat Pump Surge & IMO/IPCC Talks (11 Dec 2026)",
      page: "Climate News",
      url: "news.html",
      tags: "uk energy resilience strategy desnz scotland peatland rspb heat pump boiler upgrade scheme 13000 imo shipping talks collapse ipcc rhs figs warming gardens",
      desc: "Dec 10–11, 2026 dispatches: UK Energy Resilience Strategy, RSPB Scottish peatlands, surging UK heat pump grants, IMO/IPCC talks stalemate, and RHS climate gardening."
    },
    {
      title: "UK Met Office Forecasts 2027 Hottest Year on Record (~+1.7°C) & Carbon Majors Record 35 Gt CO₂",
      page: "Climate News Archive",
      url: "news_archive/2026-12-10.html",
      tags: "met office 2027 hottest year record 1.7c el nino carbon majors influencemap 35 gt co2 coal gas 2025 new zealand high court unlawful emissions plan",
      desc: "Dec 9–10, 2026 dispatches: Met Office ~+1.7°C 2027 forecast, fossil majors hitting record 35 Gt CO₂ (gas +10%+, coal +7%), and NZ High Court net-zero ruling."
    },
    {
      title: "Scotland & Central Belt Climate News Archive (Edition 2: Data Centres, £5.1bn Budget, Lothians EV & NatureScot)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-09-edition-2.html",
      tags: "scotland central belt edinburgh west lothian midlothian east lothian data centres 5.1 billion budget ev charging naturescot upland birds chiffchaff climate news archive",
      desc: "Daily Scotland, Central Belt, Edinburgh & Lothians climate dispatches plus clickable expandable archived editions."
    },
    {
      title: "UK Offshore Wind: Hornsea 3 & East Anglia Three Online (4.6M Homes) & Grid Bottleneck Warning (18 Dec 2026)",
      page: "Climate News",
      url: "news.html#uk-offshore-wind-hornsea-3-east-anglia-three-bottleneck",
      tags: "hornsea 3 east anglia three orsted scottishpower masdar octopus energy offshore wind 4.6m homes 2.9 gw 1.4 gw grid bottleneck constraint payments techradar uk energy",
      desc: "Hornsea 3 (2.9 GW / 3.3M homes) and East Anglia Three (1.2 GW rising to 1.4 GW / 1.3M homes) begin feeding the UK grid while Octopus Energy warns of a 'massive bottleneck' wasting billions in wind power."
    },
    {
      title: "Scottish Government Consultation: Merging NatureScot, SEPA & Zero Waste Scotland (17 Dec 2026)",
      page: "Climate News",
      url: "news.html#scotland-environmental-body-merger-consultation-2026",
      tags: "scotland scottish government consultation naturescot sepa zero waste scotland merger consolidated environmental organisation scottish forestry march 2027 gov.scot",
      desc: "Public consultation (open until 19 March 2027) on consolidating NatureScot, SEPA, and Zero Waste Scotland into a single national environmental body while keeping Scottish Forestry standalone."
    },
    {
      title: "Great Barrier Reef Faces Severe Coral Bleaching Amid Projected 5th Global Heat-Stress Event (17 Dec 2026)",
      page: "Climate News",
      url: "news.html#great-barrier-reef-fifth-global-coral-bleaching-2026",
      tags: "great barrier reef coral bleaching fifth global heat stress event el nino ocean warming tipping points guardian december 2026 may 2027",
      desc: "Forecasts warn the entire Great Barrier Reef faces severe-to-catastrophic bleaching (Dec 2026–May 2027) amid a projected fifth global mass coral bleaching event."
    },
    {
      title: "Carbon Brief: UK Falls Nearly £170m Short of COP26 International Forest-Finance Pledge (17 Dec 2026)",
      page: "Climate News",
      url: "news.html#carbon-brief-uk-forest-finance-shortfall-2026",
      tags: "carbon brief uk forest finance pledge 170m shortfall 1.5bn cop26 foi international climate finance nature deforestation",
      desc: "Carbon Brief FOI investigation reveals the UK fell nearly £170m short of its £1.5bn COP26 forest-conservation pledge (2021–2026) despite earlier ministerial claims it was exceeded."
    },
    {
      title: "National Gas Project Union: 1,500-Mile UK Hydrogen Backbone & Salt Cavern Storage",
      page: "Climate News Archive",
      url: "news_archive/2026-12-17.html#national-gas-project-union-hydrogen-backbone",
      tags: "national gas project union energising britain hydrogen backbone 1500 miles pipelines repurposed grangemouth teesside humber hynet salt caverns storage east yorkshire cheshire dorset",
      desc: "National Gas's Project Union aims to repurpose Britain's high-pressure gas pipelines into a 1,500-mile hydrogen backbone linking Grangemouth, GB industrial clusters, and salt-cavern storage."
    },
    {
      title: "UK Food Supply 'Perfect Storm': Public Accounts Committee Urgent Warning (16 Dec 2026)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-17.html#pac-uk-food-supply-perfect-storm-2026",
      tags: "public accounts committee pac parliament uk food supply perfect storm alarmingly exposed defra sfi sustainable farming incentive droughts floods food security",
      desc: "UK Parliament PAC report (16 Dec 2026): Warns Britain is 'alarmingly exposed' to climate-driven harvest shocks and lacks tested food supply contingency plans."
    },
    {
      title: "George Monbiot: Andy Burnham, Net Zero & Fossil-Fuel Lobby 'Bridge' Talking Points (16 Dec 2026)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-17.html#monbiot-burnham-fossil-fuel-lobby-2026",
      tags: "george monbiot andy burnham net zero fossil fuel lobby transition bridge north sea jackdaw rosebank guardian uk policy",
      desc: "George Monbiot (The Guardian, 16 Dec 2026): Critiques the fossil-fuel 'transition bridge' narrative around UK net zero and North Sea oil and gas decisions."
    },
    {
      title: "UK Met Office: 2026 'Virtually Certain' to Be UK's Warmest Year on Record (17 Dec 2026)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-17.html#uk-met-office-2026-warmest-year",
      tags: "uk met office 2026 warmest year on record england wales scotland 2025 top 5 since 2022 top 10 since 2006 warming trend",
      desc: "Provisional Met Office data confirms 2026 will break 2025's record as the UK's warmest year on record; 4 of the UK's top 5 warmest years occurred since 2022."
    },
    {
      title: "NHS Scotland Climate & Sustainability Report 2026: Building Emissions −37%, Anaesthetics −89% (17 Dec 2026)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-17.html#nhs-scotland-climate-sustainability-2026",
      tags: "nhs scotland climate emergency sustainability report 2026 gov.scot building emissions 37 percent volatile anaesthetics 89 percent ev fleet",
      desc: "Scottish Government report (17 Dec 2026): NHS Scotland cut building energy emissions 37% since 2015/16 and volatile anaesthetic emissions ~89%."
    },
    {
      title: "IEA: Global Coal Demand Hits Record 8.9 Billion Tonnes in 2026 Amid Middle East LNG Shocks (Dec 2026)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-17.html#iea-coal-record-8-9-billion-tonnes-2026",
      tags: "iea coal 2026 8.9 billion tonnes record sixth year middle east lng crisis india japan germany south korea fossil fuels",
      desc: "IEA forecasts global coal consumption reaching a record 8.9 billion tonnes in 2026 for a sixth straight year as LNG disruptions push importers back onto coal."
    },
    {
      title: "BP Exits UK North Sea Oil & Gas After 60+ Years in $3.6bn Sale to Serica Energy (16 Dec 2026)",
      page: "Climate News",
      url: "news.html#bp-exits-uk-north-sea-2026",
      tags: "bp north sea oil gas exit serica energy 3.6 billion 2.7 billion scotland shetland clair etap glen lyon decommissioning transition",
      desc: "BP agrees to sell its remaining UK North Sea oil and gas fields (ETAP, Glen Lyon, Clair, Clair Ridge) to Serica Energy for up to $3.6bn, ending 60+ years of direct operations."
    },
    {
      title: "Britain's 10-Year Energy Plan & Scotland's Decade of Renewable Delivery (The Scotsman, 16 Dec 2026)",
      page: "Climate News",
      url: "news.html#scotland-10-year-renewables-delivery-2026",
      tags: "scotland renewable energy 10 year plan grid connection ofgem transmission charges pumped hydro tidal offshore wind cfd scotsman",
      desc: "Scottish renewable industry leaders urge grid queue reform, fairer Ofgem transmission charges, and delivery across wind, tidal, and pumped-storage hydro."
    },
    {
      title: "Inside Climate News: Scaling Proven Nature-Based & Clean-Energy Climate Solutions (15 Dec 2026)",
      page: "Climate News",
      url: "news.html#inside-climate-news-pull-off-solutions-2026",
      tags: "inside climate news climate solutions nature based mangroves clean energy adaptation mitigation",
      desc: "Inside Climate News examines how proven nature-based and clean-energy solutions are cutting emissions and vulnerability where policy and community investment align."
    },
    {
      title: "East Lothian Berwick Bank Offshore Wind: National Trust for Scotland 40,000+ Seabird Warning (14 Dec 2026)",
      page: "Climate News",
      url: "news.html#east-lothian-berwick-bank-nts-2026",
      tags: "east lothian firth of forth berwick bank offshore wind national trust for scotland seabirds puffins kittiwakes gannets st abbs head biodiversity",
      desc: "National Trust for Scotland warns the proposed 307-turbine Berwick Bank offshore wind farm off East Lothian could cut seabird populations by 40,000+."
    },
    {
      title: "UK Met Office: Spring-Like 15–17 °C Mid-December Warmth via Foehn Effect (15 Dec 2026)",
      page: "Climate News",
      url: "news.html#uk-december-2026-foehn-warmth",
      tags: "uk met office december 2026 unseasonably warm 17c foehn effect scotland edinburgh lothians wales mild winter",
      desc: "Subtropical south-westerly airflow and the Foehn effect bring spring-like 15–17 °C mid-December warmth across northern Scotland, Wales, and eastern England."
    },
    {
      title: "Saxony-Anhalt Far-Right Gains Prompt European Wind Investment Reassessment (14 Dec 2026)",
      page: "Climate News",
      url: "news.html#germany-saxony-anhalt-wind-investment-2026",
      tags: "clean energy wire germany saxony-anhalt afd far right wind power renewables investment europe policy",
      desc: "Political shifts in Germany's key Saxony-Anhalt wind hub prompt renewable developers to reassess multi-million euro clean-energy investments."
    },
    {
      title: "Why Climate Models Underestimate the Risk of Extreme Weather (Inside Climate News, 14 Dec 2026)",
      page: "Climate News",
      url: "news.html#inside-climate-news-extremes-underestimated-2026",
      tags: "inside climate news bob berwyn extreme weather underestimated climate models blind spots heatwaves regional extremes risk",
      desc: "Inside Climate News (14 Dec 2026): New scientific research highlights how global climate models systematically underestimate regional heatwaves and extreme weather risks."
    },
    {
      title: "Scotland Restricts Major Data Centres to Brownfield Sites Amid Surge of 6 Applications (14 Dec 2026)",
      page: "Climate News",
      url: "news.html#scotland-data-centres-brownfield-2026",
      tags: "scotland central belt data centres hannah mary goodlad planning brownfield grid electricity demand north sea oil boom stv",
      desc: "Scottish Planning Minister compares six major data centre applications to the 1970s North Sea oil boom and restricts new large-scale sites strictly to brownfield land."
    },
    {
      title: "November 2026 First Month Above +2.0 °C & Total Global CO₂ Reaches 43.3 Gt (Dec 2026)",
      page: "Climate News",
      url: "news.html#november-2026-2c-global-carbon-43gt",
      tags: "november 2026 2c pre-industrial global carbon project 43.3 gt fossil co2 deforestation land use warming record",
      desc: "November 2026 became the first calendar month on record above +2.0 °C pre-industrial while rising land-use emissions pushed total 2026 global CO₂ to ~43.3 Gt."
    },
    {
      title: "IEA December Oil Market Report: Global Supply Plunges 2.3M bpd (Dec 2026)",
      page: "Climate News",
      url: "news.html#iea-oil-market-report-dec-2026",
      tags: "iea oil market report december 2026 2.3 million bpd supply shock middle east russia shipping energy security",
      desc: "IEA documents a 2.3 million bpd plunge in global oil supply in November amid infrastructure and shipping attacks, underscoring fossil-import fragility."
    },
    {
      title: "Edinburgh & Lothians Historic Infrastructure & Flash-Flood Vulnerability (13 Dec 2026)",
      page: "Climate News",
      url: "news.html#edinburgh-lothians-flood-resilience-2026",
      tags: "edinburgh lothians scotland flash flood drainage vikki thompson university of edinburgh prosper ccc roundtable resilience adaptation",
      desc: "Univ. of Edinburgh climate scientist Dr. Vikki Thompson & Prosper–CCC roundtable warn Edinburgh & Lothians historic infrastructure is unprepared for heavier flash floods."
    },
    {
      title: "IPCC Narrowly Averts Financial Precipice with Partial 2027 Budget Compromise (Dec 2026)",
      page: "Climate News",
      url: "news.html#ipcc-2027-budget-compromise-2026",
      tags: "ipcc budget 2027 jim skea ar7 seventh assessment cycle singapore carbon brief debriefed climate science funding",
      desc: "Governments narrowly agreed a partial 2027 IPCC budget ('severe compromise' per Chair Jim Skea), deferring AR7 schedule decisions to March 2027 in Singapore."
    },
    {
      title: "IEA Chief Fatih Birol: Chasing New Oil & Gas Supplies Shows 'Stockholm Syndrome' (Dec 2026)",
      page: "Climate News",
      url: "news.html#iea-birol-stockholm-syndrome-2026",
      tags: "iea fatih birol stockholm syndrome fossil fuels oil gas imports homegrown renewables electrification energy security",
      desc: "IEA Executive Director Fatih Birol urges fossil-importing nations to invest in homegrown renewables, electrification, and efficiency rather than locking in new oil and gas."
    },
    {
      title: "AMOC Collapse Is an 'Existential Threat', Says Iceland's Climate Minister (9 Dec 2026)",
      page: "Climate News Archive",
      url: "news_archive/2026-12-09-edition-1.html#amoc-iceland-2026",
      tags: "amoc atlantic meridional overturning circulation collapse existential threat iceland johann pall johannsson national security wargaming tipping point uk western europe cold",
      desc: "9 Dec 2026 Guardian report: Iceland's climate minister urges governments to treat AMOC weakening as a national security threat after ~100-expert wargaming."
    },
    {
      title: "UK Temperate Rainforests ('Like a Giant Sponge') Cut Flood Peaks Up to 40%",
      page: "Climate News",
      url: "news.html#uk-temperate-rainforests-2026",
      tags: "temperate rainforests uk sponge flood risk downstream university of leeds wildlife trusts river duddon lake district mosses lichens epiphytes 40 percent",
      desc: "Dec 2026 University of Leeds study: restoring UK temperate rainforests cuts downstream flood peaks by up to 40% (~2× conventional woodland)."
    },
    {
      title: "Climate News & Authoritative Briefings (CCC Scotland SNAP3, Moray Plan)",
      page: "Climate News",
      url: "news.html",
      tags: "climate news briefings ccc climate change committee scotland snap3 adaptation plan flooding 400000 properties cairngorms wildfire 2600 hectares moray",
      desc: "Curated climate science, UK & Scottish adaptation assessments, and regional climate dispatches—featuring the Dec 2026 CCC Scotland SNAP3 report."
    },
    {
      title: "CCC (9 Dec 2026): Scotland Climate Adaptation Risks Still Outpacing Action",
      page: "Climate News",
      url: "news.html#ccc-scotland-2026",
      tags: "ccc climate change committee scotland 2026 snap3 adaptation flooding 400000 homes 200 million cairngorms wildfire 2600 hectares health heat deaths",
      desc: "CCC assessment of Scotland's Third National Adaptation Plan (SNAP3): 400,000+ homes at flood risk, 2,600 ha Cairngorms fire, 12/26 indicators on track (0 in health)."
    },
    {
      title: "UK Retail Electricity Prices & North–South Grid Bottleneck",
      page: "UK Electricity Prices",
      url: "uk_electricity_costs.html",
      tags: "uk electricity prices costs retail bill ofgem price cap wholesale gas marginal pricing b6 boundary constraint curtailment wind scotland north south pipe egl",
      desc: "Interactive Ofgem retail electricity bill breakdown plus live Great Britain North–South pipe diagram showing excess Scottish wind vs Southern gas turbines."
    },
    {
      title: "Warming Simulator (Earth Energy Balance & 500-Year Trajectory)",
      page: "Warming Simulator",
      url: "index.html#WarmingSim",
      tags: "1d radiative transfer keeling curve temperature projection 1750 2100 climate sensitivity",
      desc: "Simulate CO₂ emissions or drawdown from -3.0 to +4.0 ppm/yr and inspect radiative forcing & warming."
    },
    {
      title: "Climate Tipping Points (Greenland, AMOC, Permafrost, Amazon) & How Dates Are Calculated",
      page: "Warming Simulator & Guide",
      url: "index.html#WarmingSim",
      tags: "tipping points greenland ice sheet west antarctica amoc permafrost amazon rainforest boreal tundra coral reefs crossing year date armstrong mckay 2022 1850 1900 baseline",
      desc: "Peer-reviewed temperature thresholds on the 500-year warming curve plus Guide Page 3 explanation of how dynamic crossing dates are calculated."
    },
    {
      title: "1-Million-Year Paleoclimate Comparison (500-Year Warming Rate)",
      page: "Warming Simulator",
      url: "index.html#1-million-year",
      tags: "1 million year comparison 1000000 800000 epica dome c ice core glacial interglacial termination paleoclimate",
      desc: "Compare modern 500-year warming and CO₂ rates against 1,000,000 years of ice-age cycles."
    },
    {
      title: "Carbon Budgets & Unburnable Fossil Reserves",
      page: "Carbon Budgets",
      url: "index.html#CarbonBudgets",
      tags: "carbon budget 1.5c 1.7c 2.0c 3400 gt proven reserves unburnable oil gas coal",
      desc: "Compare remaining 1.5°C/2.0°C carbon budgets against ~3,400 Gt CO₂ of proven commercial fossil reserves."
    },
    {
      title: "Data Centres & Hyperscale AI Emissions (#DataCentres)",
      page: "GHG Sources",
      url: "index.html#DataCentres",
      tags: "datacentres datacenters ai 460 twh 1050 twh 24/7 cfe nuclear smr geothermal sector emissions",
      desc: "Hyperscale data centres & AI power trajectory (2024 baseline vs 2030 doubling) with and without 24/7 Carbon-Free Energy."
    },
    {
      title: "Global Emissions by Economic Sector (Our World in Data)",
      page: "GHG Sources",
      url: "index.html#sector-emissions",
      tags: "ghg sources sectors energy transport industry agriculture buildings waste 54.6 gt 40.9 gt",
      desc: "Interactive donut chart of global greenhouse gas and CO₂ emissions by economic sector."
    },
    {
      title: "Current & Historical Emissions by Country (Top 50 & Rest of World)",
      page: "GHG Sources",
      url: "index.html#country-emissions",
      tags: "country emissions treemap china usa uk india eu 1750 cumulative per capita exclude top 20 rest of world",
      desc: "Interactive treemap & ranked table of annual, cumulative historical, and per-capita emissions with Top 20 exclusions."
    },
    {
      title: "Climate Change Performance Index (CCPI Country Ranking)",
      page: "GHG Sources",
      url: "index.html#country-emissions",
      tags: "ccpi ranking climate change performance index country comparison policy renewables germanwatch",
      desc: "Independent monitoring tool comparing 63 countries & EU across emissions, renewables, energy use, and climate policy (linked in Country Emissions)."
    },
    {
      title: "Fossil Fuel Breakdown & What Replaces It",
      page: "GHG Sources",
      url: "index.html#fossil-breakdown",
      tags: "coal oil gas cement land use change exxon 1998 playbook disinformation drilled",
      desc: "Primary fossil CO₂ shares alongside what replaces fossil fuels and the 1998 Exxon disinformation playbook."
    },
    {
      title: "UK Dünkelflaute & Seasonal Storage Simulator",
      page: "UK Dünkelflaute",
      url: "index.html#Dunkelflaute",
      tags: "uk dunkelflaute dünkelflaute wind drought winter storage salt caverns hydrogen grid demand",
      desc: "Model Great Britain's electricity demand and multi-week winter wind-drought storage requirements."
    },
    {
      title: "Clean Energy Solutions & 75,000 TWh Goal",
      page: "Energy Solutions",
      url: "index.html#EnergySolutions",
      tags: "energy solutions 75000 twh electrification efficiency dividend solar wind nuclear hydro geothermal biomass marine",
      desc: "Build global clean generation and storage portfolios with LCOE, LCOS, RTE, amortized cost, and feasible max limits."
    },
    {
      title: "Battery Storage: Li-ion, LFP, Sodium-ion & Flow Batteries",
      page: "Energy Solutions",
      url: "index.html#EnergySolutions",
      tags: "battery storage lithium ion lfp sodium ion na-ion flow battery vanadium iron lcos rte",
      desc: "Separated estimates for Li-ion (NMC/NCA), LFP, Sodium-ion (NaCl, zero Li/Co), and Flow batteries (8-12+ hr)."
    },
    {
      title: "Pumped Hydro, CAES, Gravity, Flywheels & Hydrogen Caverns",
      page: "Energy Solutions",
      url: "index.html#EnergySolutions",
      tags: "pumped hydro phs compressed air caes gravity flywheel hydrogen salt caverns uk valleys feasible max",
      desc: "Compare grid storage technologies, round-trip efficiency (RTE), LCOS, and geographical/geological limits."
    },
    {
      title: "The Royal Society (2023) — Sir Chris Llewellyn Smith",
      page: "Energy Solutions",
      url: "index.html#llewellyn-smith",
      tags: "royal society 2023 sir chris llewellyn smith oxford large scale electricity storage 60 100 twh hydrogen salt caverns",
      desc: "37-year hourly UK weather analysis showing 60–100 TWh hydrogen salt-cavern storage need."
    },
    {
      title: "Sustainable Energy – without the hot air (Prof. Sir David MacKay)",
      page: "Energy Solutions",
      url: "index.html#mackay-hot-air",
      tags: "david mackay sustainable energy without the hot air cambridge decc numbers not adjectives",
      desc: "Foundational open-access energy physics book & tribute to Prof. Sir David J. C. MacKay FRS (1967–2016)."
    },
    {
      title: "Project Drawdown Solutions Explorer (Electricity · Highly Recommended)",
      page: "Energy Solutions",
      url: "index.html#project-drawdown",
      tags: "project drawdown explorer climate solutions electricity solar wind storage heat pumps efficiency highly recommended sector 155 classification 256",
      desc: "Interactive Project Drawdown database of Highly Recommended electricity & grid solutions ranked by Gt CO₂-eq avoided, speed, and cost (linked in Energy Solutions)."
    },
    {
      title: "CBI Economics & ECIU (2025) — Net gains: the UK's net zero economy",
      page: "Energy Solutions",
      url: "index.html#cbi-net-gains-2025",
      tags: "cbi economics eciu net gains uk net zero economy 2025 gva 105 billion 1.1 million jobs smes productivity wages multiplier growth",
      desc: "CBI Economics & ECIU report quantifying ~£105bn GVA (~3.8% of UK economy), 1.1M FTE jobs, +11% wage premium, and +45–48% higher productivity in the UK net zero economy."
    },
    {
      title: "Draft Moray Climate and Nature Partnership Plan (Moray Council & Moray CAN)",
      page: "References",
      url: "index.html#moray-climate-plan",
      tags: "moray council climate nature partnership plan scotland moray can consultation engage biodiversity flood resilience energy buildings transport food land use green jobs",
      desc: "Draft regional climate & nature partnership plan for Moray (Moray Council & Moray CAN) with permanent link to the Moray Engage PDF & public consultation."
    },
    {
      title: "En-ROADS Climate Solutions Simulator (Climate Interactive & MIT Sloan)",
      page: "References",
      url: "index.html#en-roads",
      tags: "en-roads enroads climate interactive mit sloan policy simulator carbon price subsidies renewables coal oil gas methane carbon removal 2100 warming",
      desc: "Peer-reviewed MIT Sloan & Climate Interactive global policy simulator for testing carbon pricing, clean energy, electrification, and land-use levers."
    },
    {
      title: "UK Temperature Stripes (1500–2025) & HadCET",
      page: "UK Impacts",
      url: "uk_climate_impacts_500_years.html#temperature-stripes",
      tags: "ed hawkins warming stripes temperature cet hadcet central england 1684 frost fair 2022 40.3c",
      desc: "525 years of Central England Temperature (HadCET) stripes, frost fairs, heatwaves, and CET explainers."
    },
    {
      title: "UK Annual Rainfall Stripes (1500–2025) & Little Ice Age",
      page: "UK Impacts",
      url: "uk_climate_impacts_500_years.html#rainfall-stripes",
      tags: "uk rainfall stripes precipitation 5 year rolling mean 1629 1702 maunder minimum towneley little ice age floods droughts",
      desc: "Annual UK rainfall stripes with 5-year rolling mean, 1766 instrumental boundary, and Little Ice Age popups."
    },
    {
      title: "Snow in Scotland — Historical Snow Days Map (1940–2025)",
      page: "Snow in Scotland",
      url: "uk_climate_impacts_500_years.html#snow-in-scotland",
      tags: "snow scotland winter map towns municipalities population 2000 1940 2025 era5 climate change highlands edinburgh glasgow aberdeen inverness",
      desc: "Interactive map of 350 Scottish towns & municipalities (population 2,000+): click any town to graph historical snow days per year back to 1940."
    },
    {
      title: "UK Peak Storm Wind Stripes (1500–2025)",
      page: "UK Impacts",
      url: "uk_climate_impacts_500_years.html#storm-wind-stripes",
      tags: "storm wind stripes gusts 1703 great storm 1987 gale 1969 met office 5 year rolling mean",
      desc: "Historical and instrumental UK storm peak wind-gust stripes with 5-year rolling mean."
    },
    {
      title: "October 2024 Valencia Flash Floods (DANA) & WWA Attribution",
      page: "UK Impacts",
      url: "uk_climate_impacts_500_years.html#valencia-floods",
      tags: "valencia floods dana chiva spain 491mm world weather attribution wwa imperial grantham frederike otto",
      desc: "Imperial / World Weather Attribution analysis: human-driven warming made the 491 mm/8 hr Chiva downpour 2× more likely and ~12% heavier."
    },
    {
      title: "National Emergency Briefing on Climate & Nature",
      page: "Briefing",
      url: "national_emergency_briefing.html",
      tags: "national emergency briefing uk security food water flooding infrastructure",
      desc: "UK National Emergency Briefing on climate, nature loss, and national resilience."
    },
    {
      title: "We Only Have One Pale Blue Dot (Resource Overshoot)",
      page: "Pale Blue Dot",
      url: "we_only_have_one_pale_blue_dot.html",
      tags: "pale blue dot carl sagan resource overshoot earth overshoot day ecological footprint",
      desc: "Interactive resource overshoot simulator inspired by Carl Sagan's Pale Blue Dot."
    },
    {
      title: "Doughnut Economics (Kate Raworth / DEAL · CC BY-SA 4.0)",
      page: "Doughnut Economics",
      url: "doughnut_economics.html",
      tags: "doughnut donut economics kate raworth deal planetary boundaries social foundation overshoot",
      desc: "Interactive Doughnut Economics model balancing human social foundations within planetary boundaries."
    },
    {
      title: "Climate Podcasts & Drilled (Exxon 1998 Memo)",
      page: "Podcasts",
      url: "climate_podcasts.html#drilled",
      tags: "podcasts drilled amy westervelt exxon 1998 nyt memo climate question outrage optimism volts zero",
      desc: "Curated climate science, energy transition, and investigative journalism podcasts including Drilled Season 1."
    },
    {
      title: "What Can I Do? Personal Carbon Dial & Net-Zero Pathfinder",
      page: "What Can I Do?",
      url: "what_can_i_do.html",
      tags: "what can i do personal carbon dial heat pump ev electric car diet flights pensions systemic action",
      desc: "Interactive personal carbon footprint dial and high-impact individual & systemic climate actions."
    },
    {
      title: "Circular Economy: Repairable & Upgradable Products (Fairphone, Framework, MYOM, NoWa, Suri)",
      page: "What Can I Do?",
      url: "what_can_i_do.html#circular-economy",
      tags: "circular economy repairable upgradable modular longevity e-waste fairphone framework myom oat milk nowa jewellery suri toothbrush ifixit repair cafe",
      desc: "Explainer on the circular economy, why longer-lasting user-repairable & upgradable products slash embodied carbon, with links to Fairphone, Framework, MYOM, NoWa, and Suri."
    }
  ];

  // Inject CSS
  const style = document.createElement("style");
  style.textContent = `
    .cs-search-trigger {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(56, 189, 248, 0.12);
      color: #e0f2fe;
      border: 1px solid rgba(56, 189, 248, 0.4);
      border-radius: 6px;
      padding: 5px 11px;
      font-size: 0.76rem;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
    }
    .cs-search-trigger:hover {
      background: rgba(56, 189, 248, 0.24);
      border-color: #38bdf8;
      color: #ffffff;
    }
    .cs-search-kbd {
      font-family: ui-monospace, monospace;
      font-size: 0.66rem;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(148, 163, 184, 0.35);
      color: #94a3b8;
    }
    .cs-search-floating {
      position: fixed;
      top: 12px;
      right: 12px;
      z-index: 9900;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(8px);
    }
    .cs-search-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(3, 7, 18, 0.84);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 28000;
      align-items: flex-start;
      justify-content: center;
      padding: 8vh 12px 24px;
      box-sizing: border-box;
    }
    .cs-search-backdrop.open {
      display: flex;
    }
    .cs-search-modal {
      width: min(640px, calc(100vw - 24px));
      max-height: 82vh;
      background: #0b1220;
      border: 1.5px solid rgba(56, 189, 248, 0.5);
      border-radius: 12px;
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.9), 0 0 28px rgba(56, 189, 248, 0.2);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      font-family: system-ui, -apple-system, sans-serif;
      color: #e2e8f0;
    }
    .cs-search-input-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      background: #080e1a;
    }
    .cs-search-input {
      flex: 1;
      min-width: 0;
      background: transparent;
      border: none;
      outline: none;
      color: #ffffff;
      font-size: 0.95rem;
      font-family: inherit;
    }
    .cs-search-input::placeholder {
      color: #64748b;
    }
    .cs-search-results {
      overflow-y: auto;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .cs-search-item {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.06);
      background: rgba(255, 255, 255, 0.025);
      text-decoration: none;
      color: inherit;
      cursor: pointer;
      transition: background 0.12s ease, border-color 0.12s ease;
    }
    .cs-search-item:hover, .cs-search-item.active {
      background: rgba(56, 189, 248, 0.14);
      border-color: rgba(56, 189, 248, 0.45);
    }
    .cs-search-item-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .cs-search-item-title {
      font-weight: 700;
      font-size: 0.86rem;
      color: #ffffff;
    }
    .cs-search-item-badge {
      font-size: 0.68rem;
      font-weight: 700;
      font-family: ui-monospace, monospace;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 4px;
      padding: 1px 6px;
    }
    .cs-search-item-desc {
      font-size: 0.75rem;
      color: #94a3b8;
      line-height: 1.4;
    }
    @media (max-width: 600px) {
      .cs-search-kbd { display: none; }
    }
    .cs-hamburger-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(15, 23, 42, 0.85);
      color: #e2e8f0;
      border: 1px solid rgba(148, 163, 184, 0.35);
      border-radius: 6px;
      padding: 5px 11px;
      font-size: 0.78rem;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .cs-hamburger-btn::after {
      content: attr(data-tooltip);
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: max-content;
      max-width: min(290px, calc(100vw - 24px));
      padding: 8px 11px;
      border-radius: 8px;
      background: rgba(9, 14, 23, 0.97);
      border: 1px solid rgba(56, 189, 248, 0.55);
      color: #e2e8f0;
      font-size: 0.73rem;
      font-weight: 500;
      line-height: 1.45;
      white-space: normal;
      text-align: left;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.85);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s ease;
      z-index: 25600;
    }
    .cs-hamburger-btn:hover::after,
    .cs-hamburger-btn:focus-visible::after {
      opacity: 1;
    }
    .cs-hamburger-btn[aria-expanded="true"]::after {
      opacity: 0 !important;
    }
    header, .header-bar {
      position: relative;
      z-index: 1200;
    }
    .cs-hamburger-btn:hover, .cs-hamburger-btn[aria-expanded="true"] {
      background: rgba(56, 189, 248, 0.18);
      border-color: #38bdf8;
      color: #ffffff;
    }
    .cs-hamburger-panel {
      display: none !important;
      position: fixed;
      z-index: 25500;
      width: min(460px, calc(100vw - 24px));
      max-height: calc(100vh - 80px);
      max-height: calc(100dvh - 80px);
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
      touch-action: pan-y;
      background: rgba(11, 19, 34, 0.98);
      border: 1.5px solid rgba(56, 189, 248, 0.5);
      border-radius: 12px;
      padding: 12px;
      box-shadow: 0 22px 60px rgba(0, 0, 0, 0.9), 0 0 24px rgba(56, 189, 248, 0.2);
      backdrop-filter: blur(12px);
      box-sizing: border-box;
    }
    .cs-hamburger-panel.open {
      display: block !important;
    }
    .cs-hamburger-panel.open .cs-legacy-hidden {
      display: none !important;
    }
    .cs-hamburger-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      width: 100%;
    }
    .cs-menu-item {
      display: inline-flex !important;
      align-items: center;
      justify-content: flex-start !important;
      text-align: left !important;
      gap: 6px;
      width: 100%;
      box-sizing: border-box;
      padding: 7px 10px !important;
      border-radius: 7px !important;
      border: 1px solid rgba(148, 163, 184, 0.25) !important;
      background: rgba(15, 23, 42, 0.72) !important;
      color: #e2e8f0 !important;
      font-size: 0.76rem !important;
      font-weight: 700 !important;
      font-family: inherit !important;
      text-decoration: none !important;
      cursor: pointer;
      line-height: 1.25;
      transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
    }
    .cs-menu-item:hover {
      background: rgba(56, 189, 248, 0.15) !important;
      border-color: rgba(56, 189, 248, 0.5) !important;
      color: #ffffff !important;
    }
    .cs-menu-item.active {
      background: rgba(56, 189, 248, 0.22) !important;
      border-color: #38bdf8 !important;
      color: #ffffff !important;
      box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.35);
    }
    .cs-hamburger-panel button,
    .cs-hamburger-panel a {
      justify-content: flex-start !important;
      text-align: left !important;
      width: 100%;
      box-sizing: border-box;
    }
    .cs-denial-menu-link {
      padding: 6px 11px !important;
      border-radius: 7px !important;
      border: 1px solid rgba(244, 63, 94, 0.42) !important;
      background: rgba(244, 63, 94, 0.12) !important;
      color: #fda4af !important;
      font-size: 0.76rem !important;
      font-weight: 700 !important;
      text-decoration: none !important;
      display: inline-flex !important;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .cs-denial-menu-link:hover {
      background: rgba(244, 63, 94, 0.24) !important;
      border-color: #f43f5e !important;
      color: #ffffff !important;
    }
    .cs-guide-menu-btn {
      grid-column: 1 / -1;
      margin-top: 4px;
      padding: 7px 12px !important;
      border-radius: 7px !important;
      border: 1px solid rgba(56, 189, 248, 0.45) !important;
      background: rgba(56, 189, 248, 0.14) !important;
      color: #38bdf8 !important;
      font-size: 0.78rem !important;
      font-weight: 700 !important;
      text-decoration: none !important;
      display: inline-flex !important;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .cs-guide-menu-btn:hover {
      background: rgba(56, 189, 248, 0.24) !important;
      border-color: #38bdf8 !important;
      color: #ffffff !important;
    }
    .cs-share-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.45);
      color: #6ee7b7;
      font-size: 0.78rem;
      font-weight: 700;
      padding: 6px 11px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.18s ease;
      font-family: inherit;
      white-space: nowrap;
      line-height: 1.2;
    }
    .cs-share-btn:hover, .cs-share-btn[aria-expanded="true"] {
      background: rgba(16, 185, 129, 0.24);
      border-color: #34d399;
      color: #ffffff;
    }
    .cs-share-popover {
      display: none;
      position: fixed;
      z-index: 25800;
      width: min(440px, calc(100vw - 24px));
      max-height: calc(100dvh - 80px);
      overflow-y: auto;
      background: rgba(11, 19, 34, 0.98);
      border: 1.5px solid rgba(52, 211, 153, 0.6);
      border-radius: 12px;
      padding: 13px 14px;
      box-shadow: 0 22px 60px rgba(0, 0, 0, 0.92), 0 0 24px rgba(16, 185, 129, 0.2);
      backdrop-filter: blur(12px);
      color: #e2e8f0;
      box-sizing: border-box;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .cs-share-popover.open {
      display: block;
    }
    .cs-share-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .cs-share-title-wrap {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
      min-width: 0;
    }
    .cs-share-title {
      font-size: 0.82rem;
      font-weight: 800;
      color: #f8fafc;
    }
    .cs-share-badge {
      font-size: 0.65rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-weight: 700;
      color: #6ee7b7;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(52, 211, 153, 0.45);
      border-radius: 999px;
      padding: 1px 7px;
      white-space: nowrap;
    }
    .cs-share-url-box {
      width: 100%;
      box-sizing: border-box;
      background: rgba(6, 11, 22, 0.92);
      border: 1px solid rgba(56, 189, 248, 0.38);
      border-radius: 7px;
      padding: 8px 10px;
      color: #7dd3fc;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.74rem;
      word-break: break-all;
      line-height: 1.4;
      user-select: all;
      -webkit-user-select: all;
      margin-bottom: 9px;
    }
    .cs-share-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .cs-share-action-btn {
      font-size: 0.74rem;
      font-weight: 700;
      padding: 5px 12px;
      border-radius: 6px;
      border: 1px solid rgba(52, 211, 153, 0.5);
      background: rgba(16, 185, 129, 0.16);
      color: #ecfdf5;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: all 0.15s ease;
    }
    .cs-share-action-btn:hover {
      background: rgba(16, 185, 129, 0.3);
      color: #ffffff;
    }
    .cs-share-action-btn.secondary {
      border-color: rgba(56, 189, 248, 0.45);
      background: rgba(56, 189, 248, 0.14);
      color: #e0f2fe;
    }
    .cs-share-action-btn.secondary:hover {
      background: rgba(56, 189, 248, 0.28);
      color: #ffffff;
    }
    .cs-share-list {
      margin-top: 11px;
      padding-top: 9px;
      border-top: 1px solid rgba(148, 163, 184, 0.2);
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .cs-share-list-label {
      font-size: 0.68rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #94a3b8;
      font-weight: 700;
      margin-bottom: 2px;
    }
    .cs-share-card-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 5px 8px;
      border-radius: 6px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.18);
    }
    .cs-share-card-row.featured {
      border-color: rgba(56, 189, 248, 0.45);
      background: rgba(14, 30, 56, 0.82);
    }
    .cs-share-card-meta {
      min-width: 0;
      flex: 1;
    }
    .cs-share-card-name {
      font-size: 0.73rem;
      font-weight: 700;
      color: #f1f5f9;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cs-share-card-url {
      font-size: 0.65rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      color: #7dd3fc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cs-share-mini-copy {
      flex-shrink: 0;
      font-size: 0.68rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 5px;
      border: 1px solid rgba(56, 189, 248, 0.4);
      background: rgba(56, 189, 248, 0.12);
      color: #bae6fd;
      cursor: pointer;
    }
    .cs-share-mini-copy:hover {
      background: rgba(56, 189, 248, 0.28);
      color: #ffffff;
    }
    .cs-hdr-link-cue {
      font-size: 0.72em;
      opacity: 0.55;
      margin-left: 4px;
      vertical-align: middle;
      transition: opacity 0.15s ease;
    }
    #headerTitle:hover .cs-hdr-link-cue,
    header h1:hover .cs-hdr-link-cue {
      opacity: 1;
    }
    @media (max-width: 480px) {
      .cs-hamburger-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  document.head.appendChild(style);

  // Build Modal
  const backdrop = document.createElement("div");
  backdrop.id = "csSearchBackdrop";
  backdrop.className = "cs-search-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Search ClimateSim");
  backdrop.innerHTML = `
    <div class="cs-search-modal" onclick="event.stopPropagation()">
      <div class="cs-search-input-row">
        <span style="font-size: 1rem;">🔍</span>
        <input type="search" id="csSearchInput" class="cs-search-input" placeholder="Search pages, topics, scientists, LCOE, CET, sodium-ion, #anchors..." autocomplete="off">
        <button type="button" id="csSearchCloseBtn" style="background: none; border: none; color: #94a3b8; font-size: 1.3rem; line-height: 1; cursor: pointer;" aria-label="Close search">&times;</button>
      </div>
      <div id="csSearchResults" class="cs-search-results"></div>
    </div>
  `;

  const IS_SUBDIR = /\/(news_archive|share)\//i.test(window.location.pathname);
  const ROOT_PREFIX = IS_SUBDIR ? "../" : "";

  function getCurrentPageItems() {
    const items = [];
    const seen = new Set();
    document.querySelectorAll("h1, h2, h3, h4, .card-title, .section-title, .panel-title, .podcast-title, .news-headline").forEach(el => {
      if (el.closest(".cs-search-modal, #csSearchBackdrop, #csSharePopover")) return;
      const clone = el.cloneNode(true);
      clone.querySelectorAll(".cs-heading-hash-link, .dunkel-hash-label, .h1-link-hint, .cs-hdr-link-cue").forEach(n => n.remove());
      const text = clone.textContent.replace(/\s+/g, " ").trim();
      if (!text || text.length < 4 || seen.has(text)) return;
      seen.add(text);
      const anchorId = el.dataset.csAnchorId || el.id || (el.closest("[id]") && el.closest("[id]").id) || "";
      const anchor = anchorId ? "#" + anchorId : "";
      items.push({
        title: text,
        page: "On This Page",
        url: window.location.pathname.split("/").pop() + anchor,
        tags: "current page section " + text.toLowerCase(),
        desc: anchor ? "Jump to " + anchor + " on the current page." : "Section on the current page.",
        _el: el
      });
    });
    return items;
  }

  let selectedIdx = 0;
  let currentMatches = [];

  function navigateToResult(item) {
    closeSearch();
    if (!item) return;
    if (item._el && document.body.contains(item._el)) {
      item._el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (/^https?:\/\//i.test(item.url)) {
      window.open(item.url, "_blank", "noopener,noreferrer");
      return;
    }
    const [targetFile, targetHash] = item.url.split("#");
    const curFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const normTarget = targetFile.toLowerCase();
    const isMainSim = (f) => f === "" || f === "index.html" || f === "interactive_1d_atmospheric_radiative_transfer_earth_energy_balance_simulator.html";
    const isSamePage = curFile === normTarget || (isMainSim(curFile) && isMainSim(normTarget));
    if (isSamePage && targetHash) {
      window.location.hash = "#" + targetHash;
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.href = (IS_SUBDIR && !/^(\.\.\/|\/|https?:)/i.test(item.url)) ? (ROOT_PREFIX + item.url) : item.url;
    }
  }

  let fullTextRequested = false;
  function ensureFullTextIndex() {
    if (window.CLIMATESIM_FULLTEXT_INDEX || fullTextRequested) return;
    fullTextRequested = true;
    const s = document.createElement("script");
    s.src = ROOT_PREFIX + "site-search-index.js?v=7.11.20";
    s.onload = () => {
      const input = document.getElementById("csSearchInput");
      if (backdrop.classList.contains("open") && input && input.value.trim()) {
        renderResults(input.value);
      }
    };
    document.head.appendChild(s);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]));
  }

  function makeSnippet(text, tokens) {
    const clean = text || "";
    const lower = clean.toLowerCase();
    let firstPos = -1;
    for (const t of tokens) {
      const idx = lower.indexOf(t);
      if (idx !== -1 && (firstPos === -1 || idx < firstPos)) firstPos = idx;
    }
    const start = firstPos > 55 ? firstPos - 55 : 0;
    const end = Math.min(clean.length, start + 175);
    let slice = (start > 0 ? "…" : "") + clean.slice(start, end) + (end < clean.length ? "…" : "");
    let html = escapeHtml(slice);
    tokens.forEach(t => {
      if (t.length < 2) return;
      const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
      html = html.replace(re, '<mark style="background:rgba(56,189,248,0.28);color:#fff;border-radius:3px;padding:0 2px;">$1</mark>');
    });
    return html;
  }

  function renderResults(query) {
    const container = document.getElementById("csSearchResults");
    if (!container) return;
    const q = (query || "").trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const fullTextItems = (tokens.length > 0 && Array.isArray(window.CLIMATESIM_FULLTEXT_INDEX))
      ? window.CLIMATESIM_FULLTEXT_INDEX.map(sec => ({
          title: sec.title,
          page: sec.page,
          url: sec.url,
          tags: "",
          _fullText: sec.text,
          desc: sec.text
        }))
      : [];

    const pool = SITE_SEARCH_INDEX.concat(q ? getCurrentPageItems() : []).concat(fullTextItems);
    const seenKeys = new Set();
    const matched = [];
    for (const item of pool) {
      if (tokens.length > 0) {
        const hay = (item.title + " " + item.page + " " + item.url + " " + (item.tags || "") + " " + (item._fullText || item.desc || "")).toLowerCase();
        if (!tokens.every(t => hay.includes(t))) continue;
      }
      const key = item.url + "|" + item.title;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      matched.push(item);
      if (matched.length >= (tokens.length > 0 ? 24 : 18)) break;
    }
    currentMatches = matched;

    selectedIdx = 0;
    if (currentMatches.length === 0) {
      container.innerHTML = `<div style="padding: 18px; text-align: center; color: #94a3b8; font-size: 0.82rem;">No matching pages or topics found for "<strong>${escapeHtml(q)}</strong>".</div>`;
      return;
    }

    container.innerHTML = currentMatches.map((item, idx) => {
      const hashPart = item.url.includes("#") ? "#" + item.url.split("#")[1] : item.page;
      const descHtml = item._fullText ? makeSnippet(item._fullText, tokens) : escapeHtml(item.desc);
      return `
        <a class="cs-search-item${idx === 0 ? " active" : ""}" data-idx="${idx}" href="${item.url}">
          <div class="cs-search-item-top">
            <span class="cs-search-item-title">${escapeHtml(item.title)}</span>
            <span class="cs-search-item-badge">${escapeHtml(hashPart)}</span>
          </div>
          <div class="cs-search-item-desc">${descHtml}</div>
        </a>
      `;
    }).join("");

    container.querySelectorAll(".cs-search-item").forEach(a => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const i = Number(a.getAttribute("data-idx"));
        navigateToResult(currentMatches[i]);
      });
    });
  }

  function openSearch() {
    ensureFullTextIndex();
    backdrop.classList.add("open");
    const input = document.getElementById("csSearchInput");
    renderResults(input ? input.value : "");
    if (input) {
      setTimeout(() => { input.focus(); input.select(); }, 20);
    }
  }

  function closeSearch() {
    backdrop.classList.remove("open");
  }

  const CS_SHARE_CARD_MAP = {
    "#global-temperature-record": "share/global-temperature-record.html",
    "#why-wind-droughts-spike-bills": "share/octopus-agile-heatmap.html",
    "#octopus-agile-heatmap": "share/octopus-agile-heatmap.html",
    "#uk-electricity-bill-breakdown": "share/uk-electricity-bill-breakdown.html",
    "#gb-supply-demand-price": "share/gb-supply-demand-price.html",
    "#dunkel-summary-metrics": "share/dunkel-summary-metrics.html",
    "#uk-grid-demand-controls": "share/uk-grid-demand-controls.html",
    "#target-storage-fleet": "share/target-storage-fleet.html",
    "#all-battery-vs-hydrogen": "share/all-battery-vs-hydrogen.html",
    "#dunkel-fiscal-accounting": "share/dunkel-fiscal-accounting.html",
    "#dunkel-hydrogen-storage-paper": "share/dunkel-hydrogen-storage-paper.html",
    "#Dunkelflaute": "share/uk-dunkelflaute.html",
    "#dunkel": "share/uk-dunkelflaute.html",
    "#CarbonBudgets": "share/carbon-budgets.html",
    "#GHGSources": "share/ghg-sources.html",
    "#country-emissions": "share/country-emissions.html",
    "#EnergySolutions": "share/energy-solutions.html",
    "#1-million-year": "share/1-million-year.html",
    "#WarmingSim": "share/warming-simulator.html"
  };

  const CS_SIM_PREVIEW_CARDS = [
    { label: "🌍 Earth's Energy Imbalance (Intro)", path: "", mode: "simple-mode" },
    { label: "🌡️ Global Temperature Record (1880–2024)", path: "share/global-temperature-record.html", mode: "simple-mode" },
    { label: "🔬 Global Warming Simulator", path: "share/warming-simulator.html", mode: "advanced-mode" },
    { label: "🧊 1 Million Years of CO₂ & Temp", path: "share/1-million-year.html", mode: "advanced-mode" },
    { label: "🇬🇧 UK Dünkelflaute & Storage", path: "share/uk-dunkelflaute.html", mode: "dunkel-mode" },
    { label: "📊 Octopus Agile Price Heatmap (2018–2026)", path: "share/octopus-agile-heatmap.html", mode: "dunkel-mode" },
    { label: "⚡ GB Supply, Demand & Elec/Gas Prices", path: "share/gb-supply-demand-price.html", mode: "dunkel-mode" },
    { label: "🛢️ Carbon Budgets & Fossil Fuels", path: "share/carbon-budgets.html", mode: "budgets-mode" },
    { label: "🏭 Greenhouse Gas Sources", path: "share/ghg-sources.html", mode: "sources-mode" },
    { label: "💡 Clean Energy Solutions", path: "share/energy-solutions.html", mode: "solutions-mode" }
  ];

  function isLocalPreviewHost(host) {
    const h = String(host || "").toLowerCase();
    return !h || h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0" ||
      h === "homeassistant" || h.endsWith(".local") || h.endsWith(".lan") ||
      /^192\.168\./.test(h) || /^10\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h);
  }

  function getCanonicalPublicOrigin() {
    if (window.location.protocol && window.location.protocol.startsWith("http") && !isLocalPreviewHost(window.location.hostname)) {
      return window.location.origin;
    }
    return "https://climatesim.org";
  }
  window.csGetPublicOrigin = getCanonicalPublicOrigin;

  function getPreviewBaseDir() {
    const pubOrigin = getCanonicalPublicOrigin();
    if (pubOrigin === "https://climatesim.org") {
      return "https://climatesim.org/";
    }
    const dir = window.location.pathname.replace(/[^/]*$/, "");
    return pubOrigin + (IS_SUBDIR ? dir.replace(/(news_archive|share)\/$/i, "") : dir);
  }

  function getPreviewCardPathForHash(hashId) {
    const key = hashId.startsWith("#") ? hashId : ("#" + hashId);
    if (CS_SHARE_CARD_MAP[key]) return CS_SHARE_CARD_MAP[key];
    const rawId = key.slice(1);
    if (rawId) {
      const el = document.getElementById(rawId);
      if (el && el.classList && el.classList.contains("news-card")) {
        return "share/news/" + rawId + ".html";
      }
    }
    return null;
  }

  function getPreviewUrlForHash(hashId) {
    const cardPath = getPreviewCardPathForHash(hashId);
    if (cardPath) return getPreviewBaseDir() + cardPath;
    return null;
  }

  function getCurrentPagePreviewInfo() {
    const base = getPreviewBaseDir();
    const aw = document.getElementById("appWrapper");
    if (aw) {
      if (aw.classList.contains("advanced-mode")) {
        return { title: "Global Warming Simulator", url: base + "share/warming-simulator.html", mode: "advanced-mode", isSim: true };
      }
      if (aw.classList.contains("dunkel-mode")) {
        return { title: "UK Dünkelflaute & Energy Storage", url: base + "share/uk-dunkelflaute.html", mode: "dunkel-mode", isSim: true };
      }
      if (aw.classList.contains("budgets-mode")) {
        return { title: "Carbon Budgets & Fossil Fuels", url: base + "share/carbon-budgets.html", mode: "budgets-mode", isSim: true };
      }
      if (aw.classList.contains("sources-mode")) {
        return { title: "Global Greenhouse Gas Sources", url: base + "share/ghg-sources.html", mode: "sources-mode", isSim: true };
      }
      if (aw.classList.contains("solutions-mode")) {
        return { title: "Clean Energy Solutions & Grid Storage", url: base + "share/energy-solutions.html", mode: "solutions-mode", isSim: true };
      }
      return { title: "ClimateSim — Earth's Energy Imbalance", url: base, mode: "simple-mode", isSim: true };
    }
    const fileName = (window.location.pathname.split("/").pop() || "index.html");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const title = (ogTitle && ogTitle.getAttribute("content")) || document.title || "ClimateSim";
    const subMatch = IS_SUBDIR ? window.location.pathname.match(/((?:news_archive|share)\/[^/]+)$/i) : null;
    const relPage = subMatch ? subMatch[1] : fileName;
    const url = (relPage === "index.html" || relPage === "") ? base : (base + relPage);
    return { title, url, mode: null, isSim: false };
  }

  function copyTextWithFallback(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => { if (onDone) onDone(); }).catch(() => {
        fallbackCopy(text);
        if (onDone) onDone();
      });
    } else {
      fallbackCopy(text);
      if (onDone) onDone();
    }
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (_) {}
  }

  function injectSearchTrigger() {
    document.body.appendChild(backdrop);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnSiteSearchTrigger";
    btn.className = "cs-search-trigger";
    btn.title = "Search across all ClimateSim pages (Shortcut: / or Ctrl+K)";
    btn.innerHTML = `<span>🔍</span><span>Search</span><span class="cs-search-kbd">/</span>`;
    btn.addEventListener("click", openSearch);

    // Header Share URL button & Preview-Ready URL Popover (available on ALL pages)
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.id = "btnCsShareUrl";
    shareBtn.className = "cs-share-btn";
    shareBtn.setAttribute("aria-expanded", "false");
    shareBtn.title = "Copy preview-ready share URL for this page (OpenGraph preview enabled)";
    shareBtn.innerHTML = `<span>🔗</span><span>Share URL</span>`;

    const sharePop = document.createElement("div");
    sharePop.id = "csSharePopover";
    sharePop.className = "cs-share-popover";
    sharePop.setAttribute("role", "dialog");
    sharePop.setAttribute("aria-label", "Preview-ready share URL");
    document.body.appendChild(sharePop);

    function closeSharePopover() {
      sharePop.classList.remove("open");
      shareBtn.setAttribute("aria-expanded", "false");
    }

    function positionSharePopover(anchorEl) {
      const refEl = (anchorEl && anchorEl.getBoundingClientRect) ? anchorEl : shareBtn;
      const rect = refEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const w = Math.min(440, vw - 24);
      sharePop.style.width = w + "px";
      let left = rect.right - w;
      if (left < 12) left = 12;
      if (left + w > vw - 12) left = vw - w - 12;
      const top = Math.max(12, Math.min(vh - 180, rect.bottom + 8));
      sharePop.style.left = Math.round(left) + "px";
      sharePop.style.top = Math.round(top) + "px";
      sharePop.style.maxHeight = Math.max(180, Math.floor(vh - top - 16)) + "px";
    }

    function renderSharePopoverContent() {
      const info = getCurrentPagePreviewInfo();
      const base = getPreviewBaseDir();
      let extraHtml = "";
      if (info.isSim) {
        const sortedCards = CS_SIM_PREVIEW_CARDS.slice().sort((a, b) => {
          const aMatch = a.mode === info.mode ? 0 : 1;
          const bMatch = b.mode === info.mode ? 0 : 1;
          return aMatch - bMatch;
        });
        const rows = sortedCards.map((c) => {
          const fullUrl = base + c.path;
          const isCurrent = fullUrl === info.url;
          if (isCurrent) return "";
          const featured = c.mode === info.mode ? " featured" : "";
          return `
            <div class="cs-share-card-row${featured}">
              <div class="cs-share-card-meta">
                <div class="cs-share-card-name">${escapeHtml(c.label)}</div>
                <div class="cs-share-card-url">${escapeHtml(fullUrl)}</div>
              </div>
              <button type="button" class="cs-share-mini-copy" data-copy-url="${escapeHtml(fullUrl)}">Copy</button>
            </div>
          `;
        }).filter(Boolean).join("");
        extraHtml = `
          <div class="cs-share-list">
            <div class="cs-share-list-label">Other Preview-Enabled Chart &amp; View URLs</div>
            ${rows}
          </div>
        `;
      }
      sharePop.innerHTML = `
        <div class="cs-share-head">
          <div class="cs-share-title-wrap">
            <span class="cs-share-title">🔗 ${escapeHtml(info.title)}</span>
            <span class="cs-share-badge">Preview Card ✓</span>
          </div>
          <button type="button" id="csShareCloseBtn" style="background:none;border:none;color:#94a3b8;font-size:1.2rem;line-height:1;cursor:pointer;padding:0 2px;" aria-label="Close share URL">&times;</button>
        </div>
        <div class="cs-share-url-box" id="csShareUrlText">${escapeHtml(info.url)}</div>
        <div class="cs-share-actions">
          <button type="button" class="cs-share-action-btn" id="csShareCopyMainBtn">📋 Copy Preview URL</button>
          ${navigator.share ? `<button type="button" class="cs-share-action-btn secondary" id="csShareNativeBtn">📤 Share…</button>` : ""}
        </div>
        ${extraHtml}
      `;
      const closeX = sharePop.querySelector("#csShareCloseBtn");
      if (closeX) closeX.addEventListener("click", closeSharePopover);
      const copyMain = sharePop.querySelector("#csShareCopyMainBtn");
      if (copyMain) {
        copyMain.addEventListener("click", () => {
          copyTextWithFallback(info.url, () => {
            copyMain.textContent = "✓ Copied!";
            setTimeout(() => { copyMain.textContent = "📋 Copy Preview URL"; }, 1800);
          });
        });
      }
      const nativeBtn = sharePop.querySelector("#csShareNativeBtn");
      if (nativeBtn && navigator.share) {
        nativeBtn.addEventListener("click", () => {
          navigator.share({ title: info.title, url: info.url }).catch(() => {});
        });
      }
      sharePop.querySelectorAll(".cs-share-mini-copy").forEach((b) => {
        b.addEventListener("click", () => {
          const u = b.getAttribute("data-copy-url");
          if (!u) return;
          copyTextWithFallback(u, () => {
            b.textContent = "✓ Copied";
            setTimeout(() => { b.textContent = "Copy"; }, 1600);
          });
        });
      });
    }

    function openSharePopover(anchorEl) {
      const legacyPop = document.getElementById("pwaAnchorPopover");
      if (legacyPop) legacyPop.style.display = "none";
      renderSharePopoverContent();
      sharePop.classList.add("open");
      shareBtn.setAttribute("aria-expanded", "true");
      positionSharePopover(anchorEl || shareBtn);
    }

    shareBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (sharePop.classList.contains("open")) {
        closeSharePopover();
      } else {
        openSharePopover(shareBtn);
      }
    });
    document.addEventListener("click", (e) => {
      if (sharePop.classList.contains("open") && !sharePop.contains(e.target) && !shareBtn.contains(e.target)) {
        closeSharePopover();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSharePopover();
    });
    window.addEventListener("resize", () => {
      if (sharePop.classList.contains("open")) positionSharePopover(shareBtn);
    });
    window.openClimateSimShareUrl = () => openSharePopover(shareBtn);

    // Also make main page header title (#headerTitle on index.html, or header h1 on standalone pages) open the preview URL popover on click
    const pageHdrTitle = document.getElementById("headerTitle") || document.querySelector("header h1");
    if (pageHdrTitle) {
      pageHdrTitle.style.cursor = "pointer";
      if (!pageHdrTitle.getAttribute("title")) {
        pageHdrTitle.setAttribute("title", "Click for preview-ready share URL");
      }
      if (pageHdrTitle.tagName === "H1" && !pageHdrTitle.querySelector(".h1-link-hint, .cs-hdr-link-cue")) {
        const cue = document.createElement("span");
        cue.className = "cs-hdr-link-cue";
        cue.setAttribute("aria-hidden", "true");
        cue.textContent = "🔗";
        pageHdrTitle.appendChild(cue);
      }
      pageHdrTitle.addEventListener("click", (e) => {
        if (e.target && e.target.closest && e.target.closest("a, button")) return;
        e.stopPropagation();
        openSharePopover(shareBtn);
      });
    }

    const guideBtn = document.getElementById("openModalBtn");
    const navPanel = document.querySelector(".header-nav-row, nav.nav-links, nav.nav-links-row, header nav");

    // Create Hamburger Menu button if the page has a navigation bar of page buttons
    let hamBtn = null;
    if (navPanel) {
      navPanel.classList.add("cs-hamburger-panel");
      hamBtn = document.createElement("button");
      hamBtn.type = "button";
      hamBtn.id = "btnCsHamburger";
      hamBtn.className = "cs-hamburger-btn";
      hamBtn.setAttribute("aria-expanded", "false");
      hamBtn.setAttribute("aria-label", "Open More Facts menu");
      hamBtn.setAttribute("data-tooltip", "Everything on this site is verifiable against peer-reviewed science, Met Office / NOAA / IPCC data, and primary references.");
      hamBtn.innerHTML = `<span style="font-size: 0.95rem; line-height: 1;">☰</span><span>More Facts</span>`;

      function positionHamburgerPanel() {
        if (!navPanel.classList.contains("open")) return;
        const rect = hamBtn.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        const w = Math.min(460, vw - 24);
        navPanel.style.width = w + "px";
        let left = rect.right - w;
        if (left < 12) left = 12;
        if (left + w > vw - 12) left = vw - w - 12;
        const top = Math.max(12, Math.min(vh - 180, rect.bottom + 8));
        const availH = Math.max(160, Math.floor(vh - top - 16));
        navPanel.style.left = Math.round(left) + "px";
        navPanel.style.top = Math.round(top) + "px";
        navPanel.style.maxHeight = availH + "px";
      }

      function closeHamburger() {
        navPanel.classList.remove("open");
        hamBtn.setAttribute("aria-expanded", "false");
      }

      function buildCanonicalMenu() {
        if (!navPanel) return;
        Array.from(navPanel.children).forEach(ch => {
          if (!ch.classList.contains("cs-hamburger-grid")) {
            ch.classList.add("cs-legacy-hidden");
          }
        });

        const curFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
        const isSimPage = !!document.getElementById("btnModeSimple");
        const CANONICAL_MENU = [
          { label: "⚡ Plain-English Intro", href: "earth_heat_trap.html", color: "#38bdf8" },
          { label: "🟢 Earth's Energy Imbalance", href: "index.html#Intro", btnId: "btnModeSimple", color: "#38bdf8" },
          { label: "🔬 Warming Simulator", href: "index.html#WarmingSim", btnId: "btnModeAdvanced", color: "#38bdf8" },
          { label: "🚨 National Emergency Briefing", href: "national_emergency_briefing.html", color: "#f43f5e" },
          { label: "🛢️ Carbon Budgets", href: "index.html#CarbonBudgets", btnId: "btnModeBudgets", color: "#fbbf24" },
          { label: "🏭 Greenhouse Gas Sources", href: "index.html#GHGSources", btnId: "btnModeSources", color: "#fb923c" },
          { label: "🇬🇧 UK Dünkelflaute", href: "index.html#dunkel", btnId: "btnModeDunkel", color: "#38bdf8" },
          { label: "💷 UK Electricity Prices", href: "uk_electricity_costs.html", color: "#fbbf24" },
          { label: "💡 Energy Solutions", href: "index.html#EnergySolutions", btnId: "btnModeSolutions", color: "#34d399" },
          { label: "📊 Impacts", href: "uk_climate_impacts_500_years.html", color: "#fbbf24" },
          { label: "🏜️ Atmospheric Dust", href: "atmospheric_dust.html", color: "#fbbf24" },
          { label: "🌍 Pale Blue Dot", href: "we_only_have_one_pale_blue_dot.html", color: "#34d399" },
          { label: "🎙️ Podcasts", href: "climate_podcasts.html", color: "#c084fc" },
          { label: "🍩 Doughnut Economics", href: "doughnut_economics.html", color: "#fbbf24" },
          { label: "🌱 What Can I Do?", href: "what_can_i_do.html", color: "#34d399" },
          { label: "🗣️ Denialism & Silence", href: "denialism.html", color: "#fda4af" },
          { label: "📰 Climate News", href: "news.html", color: "#38bdf8" },
          { label: "✨ What's New", href: "whats_new.html", color: "#34d399" }
        ];

        const grid = document.createElement("div");
        grid.className = "cs-hamburger-grid";

        CANONICAL_MENU.forEach(item => {
          let el;
          if (isSimPage && item.btnId) {
            el = document.createElement("button");
            el.type = "button";
            el.setAttribute("data-cs-btn-id", item.btnId);
            el.addEventListener("click", () => {
              const origBtn = document.getElementById(item.btnId);
              if (origBtn) origBtn.click();
            });
          } else {
            el = document.createElement("a");
            el.href = ROOT_PREFIX + item.href;
            el.setAttribute("data-cs-href", item.href.toLowerCase());
          }
          el.className = "cs-menu-item";
          if (item.color) el.style.setProperty("color", item.color, "important");
          el.textContent = item.label;
          grid.appendChild(el);
        });

        const guideEl = isSimPage && guideBtn ? document.createElement("button") : document.createElement("a");
        if (guideEl.tagName === "BUTTON") {
          guideEl.type = "button";
          guideEl.addEventListener("click", () => {
            if (guideBtn) guideBtn.click();
          });
        } else {
          guideEl.href = ROOT_PREFIX + "index.html?guide=1";
        }
        guideEl.className = "cs-guide-menu-btn";
        guideEl.textContent = "📖 Guide & Proofs";
        grid.appendChild(guideEl);

        navPanel.appendChild(grid);

        function syncActiveState() {
          grid.querySelectorAll(".cs-menu-item").forEach(el => {
            const btnId = el.getAttribute("data-cs-btn-id");
            const href = el.getAttribute("data-cs-href") || "";
            if (btnId && isSimPage) {
              const orig = document.getElementById(btnId);
              el.classList.toggle("active", !!(orig && orig.classList.contains("active")));
            } else {
              const targetFile = href.split("#")[0];
              const isMatch = targetFile && curFile === targetFile && !isSimPage;
              el.classList.toggle("active", isMatch);
            }
          });
        }
        syncActiveState();
        navPanel._syncCsActiveState = syncActiveState;
      }

      buildCanonicalMenu();

      hamBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !navPanel.classList.contains("open");
        if (willOpen && navPanel._syncCsActiveState) navPanel._syncCsActiveState();
        navPanel.classList.toggle("open", willOpen);
        hamBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        if (willOpen) positionHamburgerPanel();
      });

      navPanel.addEventListener("click", (e) => {
        if (e.target && e.target.closest && e.target.closest("button, a")) {
          closeHamburger();
        }
      });

      document.addEventListener("click", (e) => {
        if (navPanel.classList.contains("open") && !navPanel.contains(e.target) && !hamBtn.contains(e.target)) {
          closeHamburger();
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeHamburger();
      });
      window.addEventListener("resize", positionHamburgerPanel);
    }

    if (guideBtn && guideBtn.parentElement) {
      const headerCtrlContainer = guideBtn.parentElement;
      headerCtrlContainer.style.display = "flex";
      headerCtrlContainer.style.alignItems = "center";
      headerCtrlContainer.style.gap = "8px";
      headerCtrlContainer.style.flexWrap = "wrap";
      guideBtn.style.display = "none";
      headerCtrlContainer.appendChild(shareBtn);
      headerCtrlContainer.appendChild(btn);
      if (hamBtn) headerCtrlContainer.appendChild(hamBtn);
    } else if (navPanel && navPanel.parentElement) {
      const ctrlWrap = document.createElement("div");
      ctrlWrap.style.display = "flex";
      ctrlWrap.style.alignItems = "center";
      ctrlWrap.style.gap = "8px";
      ctrlWrap.style.flexWrap = "wrap";
      ctrlWrap.appendChild(shareBtn);
      ctrlWrap.appendChild(btn);
      if (hamBtn) ctrlWrap.appendChild(hamBtn);
      navPanel.parentElement.insertBefore(ctrlWrap, navPanel);
    } else {
      const hdr = document.querySelector("header, .header-bar");
      if (hdr) {
        const ctrlWrap = document.createElement("div");
        ctrlWrap.style.display = "flex";
        ctrlWrap.style.alignItems = "center";
        ctrlWrap.style.gap = "8px";
        ctrlWrap.style.flexWrap = "wrap";
        ctrlWrap.appendChild(shareBtn);
        ctrlWrap.appendChild(btn);
        hdr.appendChild(ctrlWrap);
      } else {
        btn.classList.add("cs-search-floating");
        document.body.appendChild(btn);
      }
    }

    backdrop.addEventListener("click", closeSearch);
    const closeBtn = document.getElementById("csSearchCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeSearch);

    const input = document.getElementById("csSearchInput");
    if (input) {
      input.addEventListener("input", () => renderResults(input.value));
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (currentMatches.length > 0) {
            selectedIdx = (selectedIdx + 1) % currentMatches.length;
            updateActiveHighlight();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (currentMatches.length > 0) {
            selectedIdx = (selectedIdx - 1 + currentMatches.length) % currentMatches.length;
            updateActiveHighlight();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (currentMatches[selectedIdx]) navigateToResult(currentMatches[selectedIdx]);
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeSearch();
        }
      });
    }
  }

  function updateActiveHighlight() {
    const items = document.querySelectorAll("#csSearchResults .cs-search-item");
    items.forEach((el, i) => {
      el.classList.toggle("active", i === selectedIdx);
      if (i === selectedIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const inField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (!inField && e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
      closeSearch();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectSearchTrigger();
      initPanelsAndSubheadingAnchors();
    });
  } else {
    injectSearchTrigger();
    initPanelsAndSubheadingAnchors();
  }
  window.openClimateSimSearch = openSearch;

  function initPanelsAndSubheadingAnchors() {
    if (window.__csPanelsAndAnchorsInit) return;
    window.__csPanelsAndAnchorsInit = true;

    // 1. Shared CSS for .cs-panel & #csAnchorPopup
    if (!document.getElementById("csPanelsSharedStyle")) {
      const st = document.createElement("style");
      st.id = "csPanelsSharedStyle";
      st.textContent = `
        .cs-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
        }
        .cs-panel-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid rgba(56, 189, 248, 0.4);
          background: rgba(56, 189, 248, 0.12);
          color: #38bdf8;
          font-size: 0.72rem;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-weight: 700;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .cs-panel-toggle-btn:hover {
          background: rgba(56, 189, 248, 0.24);
          color: #fff;
        }
        .cs-panel-chevron {
          display: inline-block;
          transition: transform 0.2s ease;
        }
        .cs-panel.cs-panel-collapsed .cs-panel-chevron {
          transform: rotate(-90deg);
        }
        .cs-panel.cs-panel-collapsed > .cs-panel-body {
          display: none !important;
        }
        .cs-panel.cs-panel-collapsed {
          padding-bottom: 14px !important;
        }
        .cs-panel.cs-panel-collapsed .cs-panel-header {
          margin-bottom: 0 !important;
          border-bottom: none !important;
          padding-bottom: 0 !important;
        }
        .cs-anchor-popup {
          position: fixed;
          z-index: 26000;
          display: none;
          align-items: center;
          gap: 6px;
          background: rgba(9, 14, 23, 0.96);
          border: 1px solid rgba(56, 189, 248, 0.65);
          color: #e2e8f0;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 5px 10px;
          border-radius: 999px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.85), 0 0 14px rgba(56, 189, 248, 0.25);
          cursor: pointer;
          max-width: calc(100vw - 24px);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cs-anchor-popup.visible {
          display: inline-flex;
        }
        .cs-anchor-popup .cs-anchor-hash {
          color: #38bdf8;
        }
        .cs-anchor-popup .cs-anchor-copy {
          color: #94a3b8;
          font-size: 0.66rem;
          border-left: 1px solid rgba(255, 255, 255, 0.14);
          padding-left: 6px;
        }
        .cs-heading-hash-link {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          margin-left: 7px;
          padding: 1px 6px;
          border-radius: 5px;
          border: 1px solid rgba(56, 189, 248, 0.34);
          background: rgba(56, 189, 248, 0.11);
          color: rgba(56, 189, 248, 0.92) !important;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.72rem;
          font-weight: 800;
          line-height: 1.3;
          text-decoration: none !important;
          vertical-align: middle;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
          flex-shrink: 0;
        }
        .cs-heading-hash-link:hover,
        .cs-heading-hash-link:focus-visible,
        h2:hover > .cs-heading-hash-link,
        h3:hover > .cs-heading-hash-link,
        h4:hover > .cs-heading-hash-link,
        .card-title:hover > .cs-heading-hash-link,
        .section-title:hover > .cs-heading-hash-link,
        .panel-title:hover > .cs-heading-hash-link,
        .podcast-title:hover > .cs-heading-hash-link,
        .day-date:hover > .cs-heading-hash-link {
          color: #38bdf8 !important;
          background: rgba(56, 189, 248, 0.18);
          border-color: rgba(56, 189, 248, 0.55);
        }
        .cs-heading-hash-link.copied {
          color: #34d399 !important;
          background: rgba(16, 185, 129, 0.22);
          border-color: rgba(52, 211, 153, 0.65);
        }
        [data-cs-anchor-id], [id] {
          scroll-margin-top: 22px;
        }
        @keyframes csHashFlash {
          0% { box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.55); background-color: rgba(56, 189, 248, 0.12); }
          100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
        }
        .cs-hash-target-flash {
          border-radius: 6px;
          animation: csHashFlash 1.8s ease-out;
        }
      `;
      document.head.appendChild(st);
    }

    // 2. Collapsible .cs-panel setup (skip click binding on uk_climate_impacts_500_years.html which has its own)
    const hasCustomPanelHandler = Boolean(document.getElementById("impactEventModalBackdrop"));
    const panels = Array.from(document.querySelectorAll(".cs-panel"));

    function setPanelExpanded(panel, expanded) {
      if (!panel) return;
      panel.classList.toggle("cs-panel-collapsed", !expanded);
      const btn = panel.querySelector(":scope > .cs-panel-header .cs-panel-toggle-btn");
      if (btn) {
        btn.setAttribute("aria-expanded", expanded ? "true" : "false");
        const lbl = btn.querySelector(".cs-panel-toggle-label");
        if (lbl) lbl.textContent = expanded ? "Hide" : "Show";
      }
      if (expanded) {
        setTimeout(() => window.dispatchEvent(new Event("resize")), 40);
      }
    }

    panels.forEach((panel) => {
      const hdr = panel.querySelector(":scope > .cs-panel-header");
      if (!hdr) return;
      const isCollapsed = panel.classList.contains("cs-panel-collapsed");
      let btn = hdr.querySelector(":scope > .cs-panel-toggle-btn, .cs-panel-toggle-btn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cs-panel-toggle-btn";
        btn.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
        btn.innerHTML = `<span class="cs-panel-chevron">▾</span><span class="cs-panel-toggle-label">${isCollapsed ? "Show" : "Hide"}</span>`;
        hdr.appendChild(btn);
      }
    });

    if (!hasCustomPanelHandler && panels.length > 0) {
      document.addEventListener("click", (e) => {
        if (window.__csSuppressPanelClick) {
          window.__csSuppressPanelClick = false;
          return;
        }
        const hdr = e.target && e.target.closest ? e.target.closest(".cs-panel-header") : null;
        if (!hdr) return;
        const isToggleBtn = e.target.closest(".cs-panel-toggle-btn");
        const isInteractive = e.target.closest("a, button, input, select, .cs-anchor-popup");
        if (!isInteractive || isToggleBtn) {
          const panel = hdr.closest(".cs-panel");
          if (panel) {
            setPanelExpanded(panel, panel.classList.contains("cs-panel-collapsed"));
          }
        }
      });
    }

    // 3. Universal Heading Anchor IDs, Inline Direct # Links & Hover / Long-Click Popup
    const usedIds = new Set(Array.from(document.querySelectorAll("[id]")).map(el => el.id));
    const boundOwnerIds = new Set();

    function slugify(text) {
      return (text || "")
        .toLowerCase()
        .replace(/↗|→|🔗|#/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 52) || "section";
    }

    function getCleanHeadingText(el) {
      const clone = el.cloneNode(true);
      clone.querySelectorAll(".cs-heading-hash-link, .dunkel-hash-label, .h1-link-hint, .cs-hdr-link-cue").forEach(n => n.remove());
      return clone.textContent.replace(/\s+/g, " ").trim();
    }

    function buildDirectUrlForAnchor(anchorId) {
      const previewUrl = getPreviewUrlForHash(anchorId);
      if (previewUrl) return previewUrl;
      const pubOrigin = getCanonicalPublicOrigin();
      const relPath = (pubOrigin === "https://climatesim.org")
        ? (IS_SUBDIR ? window.location.pathname.replace(/^.*?((?:news_archive|share)\/[^/]+)$/, "/$1") : ("/" + (window.location.pathname.split("/").pop() || "index.html")))
        : window.location.pathname;
      const base = `${pubOrigin}${relPath}${window.location.search}`;
      return `${base}#${anchorId}`;
    }

    const subheadings = Array.from(document.querySelectorAll(
      "h2, h3, h4, .section-title, .panel-title, .podcast-title, .podcast-card-title, .card-title, .day-date, .news-headline"
    )).filter(el =>
      !el.closest(".cs-search-modal, .impact-event-modal, .sub-modal, #csSearchBackdrop, #impactEventModalBackdrop, #csSharePopover, .modal-header") &&
      getCleanHeadingText(el).length > 0
    );

    subheadings.forEach((el) => {
      let anchorId = el.id || el.dataset.csAnchorId || "";
      if (!anchorId) {
        const owner = el.closest("article[id], .news-card[id], .podcast-card[id], .day-group[id], section[id]");
        const canUseOwner = owner && owner.id && !boundOwnerIds.has(owner.id) && (
          owner.tagName === "ARTICLE" ||
          owner.classList.contains("news-card") ||
          owner.classList.contains("podcast-card") ||
          owner.classList.contains("day-group") ||
          el.tagName === "H2"
        );
        if (canUseOwner) {
          anchorId = owner.id;
          boundOwnerIds.add(anchorId);
        }
      }
      if (!anchorId) {
        let base = slugify(getCleanHeadingText(el));
        let candidate = base;
        let n = 2;
        while (usedIds.has(candidate)) {
          candidate = `${base}-${n++}`;
        }
        el.id = candidate;
        usedIds.add(candidate);
        anchorId = candidate;
      }
      el.dataset.csAnchorId = anchorId;

      // Inject visible clickable direct # link right beside every heading (unless already present)
      if (!el.querySelector(":scope > .cs-heading-hash-link, .dunkel-hash-label")) {
        const hashLink = document.createElement("a");
        const cardPath = getPreviewCardPathForHash(anchorId);
        hashLink.className = "cs-heading-hash-link";
        hashLink.href = `#${anchorId}`;
        hashLink.textContent = "#";
        hashLink.setAttribute("aria-label", cardPath ? `Copy preview link for this heading (${cardPath})` : `Copy direct link #${anchorId}`);
        hashLink.title = cardPath ? `Preview link: ${cardPath} (click to copy)` : `Direct link: #${anchorId} (click to copy)`;
        hashLink.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const url = buildDirectUrlForAnchor(anchorId);
          try {
            history.replaceState(null, "", `#${anchorId}`);
          } catch (_) {}
          copyTextWithFallback(url, () => {
            hashLink.textContent = "✓";
            hashLink.classList.add("copied");
            setTimeout(() => {
              hashLink.textContent = "#";
              hashLink.classList.remove("copied");
            }, 1400);
          });
        });
        el.appendChild(hashLink);
      } else {
        const existingLbl = el.querySelector(".dunkel-hash-label");
        if (existingLbl && !existingLbl.dataset.csBound) {
          existingLbl.dataset.csBound = "1";
          existingLbl.style.cursor = "pointer";
          existingLbl.style.opacity = "0.85";
          existingLbl.title = `Click to copy direct link #${anchorId}`;
          existingLbl.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const url = buildDirectUrlForAnchor(anchorId);
            try {
              history.replaceState(null, "", `#${anchorId}`);
            } catch (_) {}
            copyTextWithFallback(url, () => {
              const orig = existingLbl.textContent;
              existingLbl.textContent = "✓ Copied";
              setTimeout(() => { existingLbl.textContent = orig; }, 1400);
            });
          });
        }
      }
    });

    // Expand parent view / Guide modal / collapsed panel / <details> when URL hash targets ANY heading
    function expandPanelForHash() {
      const hash = decodeURIComponent((window.location.hash || "").replace(/^#/, "")).trim();
      if (!hash) return;
      const target = document.getElementById(hash) || document.querySelector(`[data-cs-anchor-id="${CSS.escape ? CSS.escape(hash) : hash}"]`);
      if (!target) return;

      // Auto-activate simulator tab view if target lives inside a specific index.html view
      const viewBtnMap = [
        ["#dunkelView", "btnModeDunkel"],
        ["#budgetsView", "btnModeBudgets"],
        ["#sourcesView", "btnModeSources"],
        ["#solutionsView", "btnModeSolutions"]
      ];
      for (const [viewSel, btnId] of viewBtnMap) {
        if (target.closest(viewSel)) {
          const modeBtn = document.getElementById(btnId);
          if (modeBtn && !modeBtn.classList.contains("active")) modeBtn.click();
          break;
        }
      }

      // Auto-open Guide modal if target lives inside a .doc-page
      const docPage = target.closest(".doc-page");
      if (docPage && docPage.id) {
        const modal = document.getElementById("modalOverlay");
        if (modal) modal.style.display = "flex";
        if (typeof window.setDocPage === "function") window.setDocPage(docPage.id);
      }

      // Auto-expand collapsed Clean Energy Solutions sub-panels if targeted by hash
      if (target.closest("#solSlidersPanel") && typeof window.toggleSolSlidersPanel === "function") {
        window.toggleSolSlidersPanel(true);
      }
      if (target.closest("#solStorageTechCard") && typeof window.toggleSolStorageTechPanel === "function") {
        window.toggleSolStorageTechPanel(true);
      }

      // Auto-expand collapsed .cs-panel
      const parentPanel = target.closest(".cs-panel");
      if (parentPanel && parentPanel.classList.contains("cs-panel-collapsed")) {
        setPanelExpanded(parentPanel, true);
      }

      // Auto-open enclosing <details>
      let det = target.closest("details");
      while (det) {
        det.open = true;
        det = det.parentElement ? det.parentElement.closest("details") : null;
      }

      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.classList.remove("cs-hash-target-flash");
        void target.offsetWidth;
        target.classList.add("cs-hash-target-flash");
      }, 90);
    }
    if (window.location.hash) expandPanelForHash();
    window.addEventListener("hashchange", expandPanelForHash);

    const popup = document.createElement("div");
    popup.id = "csAnchorPopup";
    popup.className = "cs-anchor-popup";
    popup.setAttribute("role", "button");
    popup.setAttribute("tabindex", "0");
    popup.innerHTML = `<span class="cs-anchor-hash">#anchor</span><span class="cs-anchor-copy">Copy link</span>`;
    document.body.appendChild(popup);

    let activeHeading = null;
    let hideTimer = null;
    let longPressTimer = null;

    function positionPopup(targetEl) {
      const rect = targetEl.getBoundingClientRect();
      popup.classList.add("visible");
      const pw = popup.offsetWidth || 180;
      const ph = popup.offsetHeight || 28;
      let left = Math.max(10, Math.min(rect.left, window.innerWidth - pw - 10));
      let top = rect.top - ph - 6;
      if (top < 8) top = rect.bottom + 6;
      popup.style.left = `${Math.round(left)}px`;
      popup.style.top = `${Math.round(top)}px`;
    }

    function showAnchorPopup(targetEl, autoHideMs = 0) {
      const anchorId = targetEl && (targetEl.dataset.csAnchorId || targetEl.id);
      if (!targetEl || !anchorId) return;
      clearTimeout(hideTimer);
      activeHeading = targetEl;
      const cardPath = getPreviewCardPathForHash(anchorId);
      popup.querySelector(".cs-anchor-hash").textContent = cardPath ? ("🔗 " + cardPath) : (`#${anchorId}`);
      popup.querySelector(".cs-anchor-copy").textContent = cardPath ? "Copy preview URL" : "Copy link";
      positionPopup(targetEl);
      if (autoHideMs > 0) {
        hideTimer = setTimeout(() => {
          popup.classList.remove("visible");
          activeHeading = null;
        }, autoHideMs);
      }
    }

    function scheduleHidePopup(delay = 220) {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        popup.classList.remove("visible");
        activeHeading = null;
      }, delay);
    }

    popup.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    popup.addEventListener("mouseleave", () => scheduleHidePopup(180));
    popup.addEventListener("click", (e) => {
      e.stopPropagation();
      const anchorId = activeHeading && (activeHeading.dataset.csAnchorId || activeHeading.id);
      if (!activeHeading || !anchorId) return;
      const url = buildDirectUrlForAnchor(anchorId);
      try {
        history.replaceState(null, "", `#${anchorId}`);
      } catch (_) {}
      copyTextWithFallback(url);
      popup.querySelector(".cs-anchor-copy").textContent = "✓ Copied!";
      scheduleHidePopup(1400);
    });

    subheadings.forEach((el) => {
      el.addEventListener("mouseenter", () => showAnchorPopup(el));
      el.addEventListener("mouseleave", () => scheduleHidePopup(220));
      el.addEventListener("focusin", () => showAnchorPopup(el));
      el.addEventListener("focusout", () => scheduleHidePopup(220));

      const triggerLongPressCopy = () => {
        window.__csSuppressPanelClick = true;
        const anchorId = el.dataset.csAnchorId || el.id;
        showAnchorPopup(el, 2600);
        if (anchorId) {
          const url = buildDirectUrlForAnchor(anchorId);
          try { history.replaceState(null, "", `#${anchorId}`); } catch (_) {}
          copyTextWithFallback(url, () => {
            popup.querySelector(".cs-anchor-copy").textContent = "✓ Copied!";
          });
          if (navigator.vibrate) {
            try { navigator.vibrate(20); } catch (_) {}
          }
        }
      };
      el.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(triggerLongPressCopy, 380);
      });
      el.addEventListener("touchstart", () => {
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(triggerLongPressCopy, 380);
      }, { passive: true });
      ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(ev => {
        el.addEventListener(ev, () => clearTimeout(longPressTimer));
      });
    });
  }
})();
