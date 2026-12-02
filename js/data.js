'use strict';

// CropCare Static Dataset (21 Crops, 24 Diseases, 6 Farming Tips)

const CROP_CATEGORIES = ['All', 'Cereals', 'Pulses', 'Vegetables', 'Fruits', 'Others'];

const CROPS = [
  {
    id: 'tomato',
    slug: 'tomato',
    name: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    category: 'Vegetables',
    image: 'images/tomato.jpg',
    featured: true,
    shortDescription: 'A widely cultivated warm-season vegetable prized for nutritious fruits.',
    description: 'Tomato is grown globally in open fields and polyhouses. It thrives in warm weather with plenty of sunlight and well-drained fertile soil.',
    season: 'Summer & Post-Monsoon (Kharif / Rabi)',
    soil: 'Well-drained loamy or sandy loam soil (pH 6.0-7.0)',
    temperature: '20-30°C',
    irrigation: 'Regular drip or furrow irrigation; avoid waterlogging',
    fertilizerGuidance: 'Apply farmyard manure before transplanting with balanced N:P:K (100:60:60 kg/ha) in split doses.',
    commonDiseases: ['early-blight', 'tomato-leaf-curl'],
    farmingTips: [
      'Use raised beds during rainy periods for good drainage',
      'Stake plants to keep leaves and fruits off wet soil',
      'Rotate crops away from potato and brinjal for 2-3 years',
      'Irrigate in the morning near roots rather than wetting foliage'
    ],
    relatedSlugs: ['potato', 'onion', 'cauliflower']
  },
  {
    id: 'wheat',
    slug: 'wheat',
    name: 'Wheat',
    scientificName: 'Triticum aestivum',
    category: 'Cereals',
    image: 'images/wheat.jpg',
    featured: true,
    shortDescription: 'A staple Rabi cereal grain forming the backbone of food security.',
    description: 'Wheat is a cool-season cereal crop grown across temperate and subtropical plains. Timely sowing and rust-resistant varieties ensure high yield.',
    season: 'Winter / Rabi (November-April)',
    soil: 'Fertile clay loam to medium loam soil (pH 6.0-7.5)',
    temperature: '15-25°C',
    irrigation: '4-6 critical irrigations starting at crown root initiation (21 DAS)',
    fertilizerGuidance: 'Apply 120 kg N, 60 kg P2O5, and 40 kg K2O per hectare in recommended split doses.',
    commonDiseases: ['wheat-rust', 'loose-smut-wheat'],
    farmingTips: [
      'Sow certified rust-resistant varieties on time',
      'Treat seeds before sowing to prevent loose smut',
      'Maintain 20-22.5 cm row spacing for proper airflow',
      'Avoid excess nitrogen to reduce lodging and rust risk'
    ],
    relatedSlugs: ['barley', 'rice', 'maize']
  },
  {
    id: 'rice',
    slug: 'rice',
    name: 'Rice',
    scientificName: 'Oryza sativa',
    category: 'Cereals',
    image: 'images/rice.jpg',
    featured: true,
    shortDescription: 'A primary Kharif cereal crop cultivated across irrigated and rainfed plains.',
    description: 'Rice is a tropical cereal requiring warm weather, abundant water, and careful spacing to promote healthy tillering and limit blight.',
    season: 'Monsoon / Kharif (June-November)',
    soil: 'Clayey or silty loam with good water retention (pH 5.5-7.0)',
    temperature: '22-35°C',
    irrigation: 'Maintain 2-5 cm shallow standing water during vegetative growth; drain before harvest',
    fertilizerGuidance: 'Use green manure or compost with split nitrogen, phosphorus, potassium, and zinc if needed.',
    commonDiseases: ['rice-blast', 'bacterial-leaf-blight'],
    farmingTips: [
      'Maintain proper spacing to improve airflow in the canopy',
      'Avoid continuous deep flooding to limit bacterial blight',
      'Apply nitrogen in split doses instead of one heavy dose',
      'Keep field bunds clear of grassy weeds'
    ],
    relatedSlugs: ['wheat', 'maize', 'sugarcane']
  },
  {
    id: 'maize',
    slug: 'maize',
    name: 'Maize',
    scientificName: 'Zea mays',
    category: 'Cereals',
    image: 'images/maize.jpg',
    featured: true,
    shortDescription: 'A versatile cereal crop grown for grain, green cobs, and fodder.',
    description: 'Maize is a fast-growing cereal suitable for Kharif, Rabi, and spring seasons. Ridge planting protects roots from waterlogging.',
    season: 'Kharif & Spring (June-October / Feb-May)',
    soil: 'Deep, fertile, well-drained loamy soil (pH 5.8-7.5)',
    temperature: '21-32°C',
    irrigation: 'Critical at knee-high, tasseling, silking, and grain-filling stages',
    fertilizerGuidance: 'Apply 120-150 kg N, 60 kg P2O5, and 40 kg K2O per hectare in split stages.',
    commonDiseases: ['maize-leaf-blight'],
    farmingTips: [
      'Plant on ridges in heavy rainfall zones to drain excess water',
      'Keep fields weed-free during the first 35 days',
      'Supply adequate potassium for strong stalks',
      'Rotate maize with pulses like chickpea or green gram'
    ],
    relatedSlugs: ['wheat', 'rice', 'barley']
  },
  {
    id: 'potato',
    slug: 'potato',
    name: 'Potato',
    scientificName: 'Solanum tuberosum',
    category: 'Vegetables',
    image: 'images/potato.jpg',
    featured: true,
    shortDescription: 'A high-yielding cool-season tuber crop sensitive to late blight.',
    description: 'Potato produces high food energy per hectare. Certified seed tubers, earthing up, and blight scouting during cool humid days are essential.',
    season: 'Winter / Rabi (October-February)',
    soil: 'Loose, friable sandy loam rich in organic matter (pH 5.5-6.5)',
    temperature: '15-22°C',
    irrigation: 'Light, frequent irrigation; stop 10-15 days before harvest',
    fertilizerGuidance: 'Apply compost (20 t/ha) with 120-150 kg N, 80 kg P2O5, and 100 kg K2O per hectare.',
    commonDiseases: ['late-blight'],
    farmingTips: [
      'Use certified disease-free seed tubers',
      'Perform earthing up at 25-30 days to cover developing tubers',
      'Scout lower leaves regularly during foggy weather',
      'Remove volunteer plants and cull piles after harvest'
    ],
    relatedSlugs: ['tomato', 'onion', 'cauliflower']
  },
  {
    id: 'apple',
    slug: 'apple',
    name: 'Apple',
    scientificName: 'Malus domestica',
    category: 'Fruits',
    image: 'images/apple.jpg',
    featured: false,
    shortDescription: 'A temperate orchard fruit crop requiring winter chilling for fruiting.',
    description: 'Apple is grown in cool hilly regions. Annual dormant pruning, orchard floor sanitation, and pollination support quality harvests.',
    season: 'Perennial Orchard (Harvest: Late Summer-Autumn)',
    soil: 'Deep, well-drained loamy soil rich in humus (pH 5.8-6.8)',
    temperature: '18-24°C in growing season',
    irrigation: 'Drip irrigation during fruit set and dry summer periods',
    fertilizerGuidance: 'Apply winter organic compost with balanced NPK, calcium, and boron sprays.',
    commonDiseases: ['apple-scab'],
    farmingTips: [
      'Prune trees in winter for sunlight and airflow',
      'Collect and compost fallen leaves in autumn to cut scab spores',
      'Maintain pollinizer trees and honeybee activity at bloom',
      'Mulch basins to retain soil moisture'
    ],
    relatedSlugs: ['mango', 'orange', 'banana']
  },
  {
    id: 'banana',
    slug: 'banana',
    name: 'Banana',
    scientificName: 'Musa acuminata',
    category: 'Fruits',
    image: 'images/banana.jpg',
    featured: false,
    shortDescription: 'A fast-growing tropical fruit crop producing year-round bunches.',
    description: 'Banana thrives in warm, humid climates. Tissue-cultured plantlets and proper drainage channels significantly reduce wilt risk.',
    season: 'Year-round in tropical regions (Planting: Feb-April / June-Aug)',
    soil: 'Deep, fertile, well-drained loamy soil (pH 6.0-7.5)',
    temperature: '24-32°C',
    irrigation: 'Frequent drip irrigation; avoid stagnant water',
    fertilizerGuidance: 'Heavy potassium and nitrogen requirement (~200g N, 60g P2O5, 250g K2O per plant) with compost.',
    commonDiseases: ['banana-panama-wilt'],
    farmingTips: [
      'Use certified tissue-culture plantlets',
      'Remove dried leaves to improve airflow',
      'Prop heavy fruit-bearing stems against wind',
      'Sanitize cutting tools between plants'
    ],
    relatedSlugs: ['mango', 'orange', 'apple']
  },
  {
    id: 'barley',
    slug: 'barley',
    name: 'Barley',
    scientificName: 'Hordeum vulgare',
    category: 'Cereals',
    image: 'images/barley.jpg',
    featured: false,
    shortDescription: 'A hardy cool-season cereal tolerant to dry and mildly saline soils.',
    description: 'Barley matures earlier than wheat and requires less water, making it reliable in rainfed and marginal soils.',
    season: 'Winter / Rabi (October-March)',
    soil: 'Well-drained sandy loam to medium loam (pH 6.5-8.0)',
    temperature: '12-22°C',
    irrigation: '2-3 light irrigations at tillering and grain filling',
    fertilizerGuidance: 'Apply moderate 60 kg N and 30 kg P2O5 per hectare to prevent lodging.',
    commonDiseases: ['barley-powdery-mildew'],
    farmingTips: [
      'Choose regionally recommended huskless or dual-purpose varieties',
      'Sow at 4-5 cm depth for uniform germination',
      'Avoid overly dense sowing to reduce powdery mildew',
      'Harvest promptly at maturity'
    ],
    relatedSlugs: ['wheat', 'maize', 'rice']
  },
  {
    id: 'cauliflower',
    slug: 'cauliflower',
    name: 'Cauliflower',
    scientificName: 'Brassica oleracea var. botrytis',
    category: 'Vegetables',
    image: 'images/cauliflower.jpg',
    featured: false,
    shortDescription: 'A popular winter cole vegetable valued for tender white curds.',
    description: 'Cauliflower requires cool temperatures for curd formation, clean nursery management, and adequate boron and molybdenum.',
    season: 'Autumn & Winter (Sept-Feb)',
    soil: 'Fertile, well-drained sandy loam to clay loam (pH 6.0-7.0)',
    temperature: '15-22°C',
    irrigation: 'Light irrigation every 7-10 days without moisture stress',
    fertilizerGuidance: 'Incorporate 15-20 t/ha compost with 100-120 kg N, 60 kg P2O5, 60 kg K2O, plus borax if deficient.',
    commonDiseases: ['cauliflower-black-rot'],
    farmingTips: [
      'Treat seeds with hot water before nursery sowing',
      'Avoid overhead sprinklers when black rot risk is high',
      'Tie outer leaves gently to blanch developing curds',
      'Rotate away from crucifers for 3 years'
    ],
    relatedSlugs: ['spinach', 'tomato', 'potato']
  },
  {
    id: 'chickpea',
    slug: 'chickpea',
    name: 'Chickpea',
    scientificName: 'Cicer arietinum',
    category: 'Pulses',
    image: 'images/chickpea.jpg',
    featured: false,
    shortDescription: 'A protein-rich Rabi pulse crop that naturally enriches soil nitrogen.',
    description: 'Chickpea is a drought-tolerant legume that fixes atmospheric nitrogen through Rhizobium root nodules and improves soil fertility.',
    season: 'Winter / Rabi (October-March)',
    soil: 'Well-drained sandy loam to clay loam (pH 6.0-8.0)',
    temperature: '15-28°C',
    irrigation: '1-2 light irrigations at branching and pod development',
    fertilizerGuidance: 'Starter 20 kg N and 40 kg P2O5 per hectare with Rhizobium seed inoculation.',
    commonDiseases: ['chickpea-ascochyta-blight'],
    farmingTips: [
      'Inoculate seeds with Rhizobium culture before sowing',
      'Avoid flood irrigation which causes root rot and blight',
      'Use clean, blight-free certified seed',
      'Practice nipping in vigorous varieties to boost branching'
    ],
    relatedSlugs: ['lentil', 'pigeon-pea', 'green-gram']
  },
  {
    id: 'cotton',
    slug: 'cotton',
    name: 'Cotton',
    scientificName: 'Gossypium hirsutum',
    category: 'Others',
    image: 'images/cotton.jpg',
    featured: false,
    shortDescription: 'A major natural fiber cash crop grown in warm, sunny climates.',
    description: 'Cotton needs a long frost-free season and sunny weather during boll opening for clean, high-quality lint.',
    season: 'Kharif (April/May-November)',
    soil: 'Deep black cotton soil or alluvial loam (pH 6.0-8.0)',
    temperature: '25-35°C',
    irrigation: 'Critical at flowering and boll formation; avoid waterlogging',
    fertilizerGuidance: 'Apply basal phosphorus and potassium with split nitrogen at squaring and boll set.',
    commonDiseases: ['cotton-bacterial-blight'],
    farmingTips: [
      'Clear old crop stalks promptly after final picking',
      'Maintain recommended spacing for sunlight penetration',
      'Use pheromone and sticky traps for pest monitoring',
      'Avoid picking wet bolls'
    ],
    relatedSlugs: ['sugarcane', 'sunflower', 'mustard']
  },
  {
    id: 'green-gram',
    slug: 'green-gram',
    name: 'Green Gram',
    scientificName: 'Vigna radiata',
    category: 'Pulses',
    image: 'images/green-gram.jpg',
    featured: false,
    shortDescription: 'A short-duration pulse ideal for summer catch cropping and intercropping.',
    description: 'Green gram (mung bean) matures in 60-75 days, fits between major cereal seasons, and adds organic nitrogen to soil.',
    season: 'Kharif & Summer (March-June / July-Sept)',
    soil: 'Well-drained loamy to sandy loam soil (pH 6.2-7.5)',
    temperature: '25-35°C',
    irrigation: '2-3 light irrigations in summer; good drainage in Kharif',
    fertilizerGuidance: 'Apply 15-20 kg N and 40 kg P2O5 per hectare at sowing with Rhizobium treatment.',
    commonDiseases: ['mungbean-yellow-mosaic'],
    farmingTips: [
      'Select Yellow Mosaic Virus resistant varieties',
      'Monitor and control whiteflies early',
      'Uproot mosaic-infected seedlings immediately',
      'Harvest when 80% of pods turn brown/black'
    ],
    relatedSlugs: ['chickpea', 'lentil', 'pigeon-pea']
  },
  {
    id: 'lentil',
    slug: 'lentil',
    name: 'Lentil',
    scientificName: 'Lens culinaris',
    category: 'Pulses',
    image: 'images/lentil.jpg',
    featured: false,
    shortDescription: 'A nutritious cool-season pulse suited to residual soil moisture.',
    description: 'Lentil (masoor) thrives in winter on residual moisture after rice harvest while delivering high dietary protein.',
    season: 'Winter / Rabi (October-March)',
    soil: 'Light loamy to alluvial soil with drainage (pH 6.0-7.5)',
    temperature: '15-25°C',
    irrigation: '1-2 light irrigations if winter rains fail',
    fertilizerGuidance: 'Apply 20 kg N, 40 kg P2O5, and 20 kg sulfur per hectare as basal dose.',
    commonDiseases: ['lentil-rust'],
    farmingTips: [
      'Sow on time (mid-Oct to mid-Nov) to escape late rust',
      'Keep fields weed-free during the first 45 days',
      'Avoid excessive irrigation causing humid canopies',
      'Dry harvested seed below 10% moisture before storage'
    ],
    relatedSlugs: ['chickpea', 'green-gram', 'pigeon-pea']
  },
  {
    id: 'mango',
    slug: 'mango',
    name: 'Mango',
    scientificName: 'Mangifera indica',
    category: 'Fruits',
    image: 'images/mango.jpg',
    featured: false,
    shortDescription: 'A prized tropical orchard tree valued for sweet, aromatic fruits.',
    description: 'Mango thrives in deep well-drained soils with dry weather during flowering and regular canopy pruning after harvest.',
    season: 'Perennial Tree (Harvest: Summer)',
    soil: 'Deep, well-drained alluvial or red loamy soil (pH 5.5-7.5)',
    temperature: '24-32°C',
    irrigation: 'Stop irrigation before bloom; irrigate during fruit development',
    fertilizerGuidance: 'Apply organic manure and NPK based on tree age right after harvest.',
    commonDiseases: ['mango-anthracnose'],
    farmingTips: [
      'Prune dead and crowded branches after harvest',
      'Avoid watering just before flowering to encourage bloom',
      'Protect flower panicles if unseasonal rain occurs',
      'Harvest fruits with short stems to avoid sap burn'
    ],
    relatedSlugs: ['banana', 'orange', 'apple']
  },
  {
    id: 'mustard',
    slug: 'mustard',
    name: 'Mustard',
    scientificName: 'Brassica juncea',
    category: 'Others',
    image: 'images/mustard.jpg',
    featured: false,
    shortDescription: 'An important Rabi oilseed crop suited to dry, sunny winters.',
    description: 'Indian mustard is a cool-season oilseed crop where timely sowing, thinning, and sulfur nutrition maximize oil yield.',
    season: 'Winter / Rabi (October-March)',
    soil: 'Well-drained sandy loam to medium loam (pH 6.0-7.5)',
    temperature: '15-25°C',
    irrigation: '2 irrigations: pre-flowering (30 DAS) and pod formation',
    fertilizerGuidance: 'Apply 80 kg N, 40 kg P2O5, 40 kg K2O, and 20-30 kg sulfur per hectare.',
    commonDiseases: ['mustard-alternaria-blight'],
    farmingTips: [
      'Complete sowing by mid-October to avoid peak aphids and blight',
      'Thin seedlings at 15-20 days for healthy plant spacing',
      'Include sulfur fertilizer to improve oil content',
      'Harvest when 75-80% of pods turn yellow'
    ],
    relatedSlugs: ['sunflower', 'wheat', 'cauliflower']
  },
  {
    id: 'onion',
    slug: 'onion',
    name: 'Onion',
    scientificName: 'Allium cepa',
    category: 'Vegetables',
    image: 'images/onion.jpg',
    featured: false,
    shortDescription: 'An essential bulb vegetable grown across Rabi and Kharif seasons.',
    description: 'Onion is a shallow-rooted bulb crop needing uniform light irrigation, thrips control, and shade curing after harvest.',
    season: 'Rabi & Kharif (Transplanting: Aug / Dec-Jan)',
    soil: 'Friable sandy loam rich in humus (pH 6.0-7.0)',
    temperature: '15-28°C',
    irrigation: 'Frequent light irrigation; stop 10-15 days before harvest',
    fertilizerGuidance: 'Apply compost with 100 kg N, 50 kg P2O5, 50 kg K2O, and sulfur.',
    commonDiseases: ['onion-purple-blotch'],
    farmingTips: [
      'Transplant healthy seedlings on raised beds in Kharif',
      'Stop watering once 50% of crop necks fall over',
      'Cure harvested bulbs in shade for 7-10 days',
      'Rotate onion away from garlic and Allium crops'
    ],
    relatedSlugs: ['tomato', 'potato', 'spinach']
  },
  {
    id: 'orange',
    slug: 'orange',
    name: 'Orange',
    scientificName: 'Citrus sinensis',
    category: 'Fruits',
    image: 'images/orange.jpg',
    featured: false,
    shortDescription: 'A citrus orchard fruit valued for vitamin C and commercial juice.',
    description: 'Sweet orange prefers aerated, well-drained soils without water stagnation near trunks and regular micronutrient sprays.',
    season: 'Perennial Citrus Orchard (Main harvests: Winter & Spring)',
    soil: 'Deep, well-drained loamy soil free from hardpan (pH 6.0-7.5)',
    temperature: '18-32°C',
    irrigation: 'Drip or double-ring basin irrigation keeping trunk dry',
    fertilizerGuidance: 'Apply NPK with compost plus zinc, manganese, and boron foliar sprays.',
    commonDiseases: ['citrus-canker'],
    farmingTips: [
      'Prevent irrigation water from touching tree trunks',
      'Prune and burn canker-infected twigs safely',
      'Manage citrus leaf miner during new leaf flushes',
      'Plant disease-free budded nursery stock'
    ],
    relatedSlugs: ['mango', 'apple', 'banana']
  },
  {
    id: 'pigeon-pea',
    slug: 'pigeon-pea',
    name: 'Pigeon Pea',
    scientificName: 'Cajanus cajan',
    category: 'Pulses',
    image: 'images/pigeon-pea.jpg',
    featured: false,
    shortDescription: 'A deep-rooted Kharif pulse offering strong drought resilience.',
    description: 'Pigeon pea (arhar / tur) has a deep taproot that improves soil aeration and pairs well in intercropping with cereals.',
    season: 'Monsoon / Kharif (June-December)',
    soil: 'Deep, well-drained sandy loam to black loam (pH 6.0-7.5)',
    temperature: '24-35°C',
    irrigation: 'Mostly rainfed; 1-2 irrigations at flowering and pod fill',
    fertilizerGuidance: 'Starter 20 kg N and 40-50 kg P2O5 per hectare with Rhizobium seed treatment.',
    commonDiseases: ['pigeon-pea-fusarium-wilt'],
    farmingTips: [
      'Choose wilt-resistant varieties in affected fields',
      'Intercrop with sorghum or maize to reduce soil-borne wilt',
      'Provide drainage furrows during heavy monsoon rain',
      'Rotate with non-legumes for 3 years'
    ],
    relatedSlugs: ['chickpea', 'lentil', 'green-gram']
  },
  {
    id: 'spinach',
    slug: 'spinach',
    name: 'Spinach',
    scientificName: 'Spinacia oleracea',
    category: 'Vegetables',
    image: 'images/spinach.jpg',
    featured: false,
    shortDescription: 'A fast-growing leafy green packed with iron and vitamins.',
    description: 'Spinach reaches first cutting in 30-40 days. Morning irrigation and good spacing keep leaves clean and mildew-free.',
    season: 'Autumn, Winter & Early Spring (Sept-March)',
    soil: 'Fertile, moisture-retentive sandy loam (pH 6.2-7.2)',
    temperature: '12-22°C',
    irrigation: 'Light, frequent irrigation every 5-7 days',
    fertilizerGuidance: 'Mix compost into beds and apply light nitrogen after each cutting.',
    commonDiseases: ['spinach-downy-mildew'],
    farmingTips: [
      'Water in the morning so leaves dry before evening',
      'Avoid overcrowding seeds for better air circulation',
      'Harvest outer leaves regularly to encourage new shoots',
      'Choose downy-mildew resistant cultivars'
    ],
    relatedSlugs: ['cauliflower', 'onion', 'tomato']
  },
  {
    id: 'sugarcane',
    slug: 'sugarcane',
    name: 'Sugarcane',
    scientificName: 'Saccharum officinarum',
    category: 'Others',
    image: 'images/sugarcane.jpg',
    featured: false,
    shortDescription: 'A tall tropical perennial grass grown for sugar and bioenergy.',
    description: 'Sugarcane is a 10-14 month cash crop where healthy nursery seed setts and proper drainage are vital against red rot.',
    season: 'Spring & Autumn Planting (Feb-March / Sept-Oct)',
    soil: 'Deep, fertile loamy soil with drainage (pH 6.0-7.5)',
    temperature: '25-35°C',
    irrigation: 'Regular irrigation every 10-15 days in summer',
    fertilizerGuidance: 'Apply compost with split nitrogen, basal phosphorus, and potassium.',
    commonDiseases: ['sugarcane-red-rot'],
    farmingTips: [
      'Select certified healthy seed setts from upper cane parts',
      'Uproot and destroy clumps showing red rot immediately',
      'Never ratoon a red-rot affected field',
      'Mulch trash between rows to save soil moisture'
    ],
    relatedSlugs: ['cotton', 'rice', 'maize']
  },
  {
    id: 'sunflower',
    slug: 'sunflower',
    name: 'Sunflower',
    scientificName: 'Helianthus annuus',
    category: 'Others',
    image: 'images/sunflower.jpg',
    featured: false,
    shortDescription: 'A day-neutral oilseed crop known for bright heads and healthy oil.',
    description: 'Sunflower grows across Kharif, Rabi, and spring seasons and relies heavily on honeybee pollination for good seed filling.',
    season: 'Kharif, Rabi & Spring',
    soil: 'Well-drained deep loam to black cotton soil (pH 6.5-8.0)',
    temperature: '20-30°C',
    irrigation: 'Critical at seedling, star-bud, flowering, and seed-filling',
    fertilizerGuidance: 'Apply 60-80 kg N, 60 kg P2O5, 40 kg K2O, and 20 kg sulfur per hectare.',
    commonDiseases: ['sunflower-downy-mildew'],
    farmingTips: [
      'Treat seeds before sowing against downy mildew',
      'Avoid spraying during morning honeybee foraging hours',
      'Follow 3-4 year crop rotation',
      'Harvest when head backs turn lemon-yellow'
    ],
    relatedSlugs: ['mustard', 'cotton', 'maize']
  }
];

const DISEASES = [
  {
    id: 'early-blight',
    slug: 'early-blight',
    name: 'Early Blight',
    affectedCrop: 'Tomato',
    cropSlug: 'tomato',
    type: 'Fungal',
    severity: 'High',
    image: 'images/tomato.jpg',
    shortDescription: 'Fungal disease causing dark concentric target-like rings on tomato leaves.',
    description: 'Early blight (Alternaria solani) begins on older lower tomato leaves and spreads upward under warm, humid weather.',
    symptoms: [
      'Dark brown spots with concentric rings on older leaves',
      'Yellow halo around lesions followed by leaf drop',
      'Dark sunken leathery spots near fruit stem ends'
    ],
    causes: [
      'Fungus Alternaria solani surviving on crop debris',
      'Warm weather (24-29°C) with heavy dew or rain splash',
      'Overhead watering wetting lower leaves'
    ],
    prevention: [
      'Rotate away from tomato and potato for 2-3 years',
      'Mulch plant bases to prevent soil splash',
      'Stake and prune lower leaves for better airflow'
    ],
    management: [
      'Remove and dispose of heavily spotted lower leaves',
      'Water at root zone in the morning instead of overhead',
      'Follow local extension guidance for protective sprays'
    ],
    relatedSlugs: ['late-blight', 'tomato-leaf-curl']
  },
  {
    id: 'late-blight',
    slug: 'late-blight',
    name: 'Late Blight',
    affectedCrop: 'Potato',
    cropSlug: 'potato',
    type: 'Oomycete',
    severity: 'High',
    image: 'images/potato.jpg',
    shortDescription: 'Fast-spreading cool-weather blight producing water-soaked leaf patches.',
    description: 'Late blight (Phytophthora infestans) can damage potato foliage and tubers rapidly during cool, cloudy, foggy periods.',
    symptoms: [
      'Water-soaked dark patches at leaf tips and margins',
      'White cottony growth under leaves in humid mornings',
      'Reddish-brown dry rot beneath potato tuber skin'
    ],
    causes: [
      'Airborne spores of Phytophthora infestans',
      'Cool nights (10-18°C), fog, and prolonged leaf wetness',
      'Infected seed tubers or leftover cull piles'
    ],
    prevention: [
      'Plant certified disease-free seed tubers',
      'Earth up soil ridges well over developing tubers',
      'Destroy volunteer potato sprouts and cull piles'
    ],
    management: [
      'Inspect fields every 2-3 days in cool humid weather',
      'Remove initial isolated infected plants carefully',
      'Wait until vines dry completely before harvesting tubers'
    ],
    relatedSlugs: ['early-blight', 'onion-purple-blotch']
  },
  {
    id: 'tomato-leaf-curl',
    slug: 'tomato-leaf-curl',
    name: 'Tomato Leaf Curl Virus',
    affectedCrop: 'Tomato',
    cropSlug: 'tomato',
    type: 'Viral',
    severity: 'High',
    image: 'images/tomato.jpg',
    shortDescription: 'Whitefly-spread virus causing upward leaf curling and stunted plants.',
    description: 'Tomato Leaf Curl Virus (ToLCV) is transmitted by whiteflies and severely lowers fruit set when plants are infected young.',
    symptoms: [
      'Upward curling and cupping of young leaves',
      'Yellow leaf margins and crinkled veins',
      'Stunted bushy growth with poor flowering'
    ],
    causes: [
      'Begomovirus transmitted by whitefly (Bemisia tabaci)',
      'Unprotected open nursery seedlings',
      'Weed hosts carrying virus near field edges'
    ],
    prevention: [
      'Grow seedlings under fine insect-proof nylon mesh nets',
      'Choose tolerant hybrid tomato varieties',
      'Place yellow sticky traps to monitor whiteflies'
    ],
    management: [
      'Uproot and bury infected young plants early',
      'Use neem-based sprays to manage whitefly vectors',
      'Keep field borders clear of alternate weed hosts'
    ],
    relatedSlugs: ['early-blight', 'mungbean-yellow-mosaic']
  },
  {
    id: 'wheat-rust',
    slug: 'wheat-rust',
    name: 'Wheat Rust (Leaf & Stem)',
    affectedCrop: 'Wheat',
    cropSlug: 'wheat',
    type: 'Fungal',
    severity: 'High',
    image: 'images/wheat.jpg',
    shortDescription: 'Wind-borne fungal rust forming orange-brown or black pustules on wheat.',
    description: 'Wheat rusts (Puccinia species) reduce grain filling and weaken stems when humid weather favors spore spread.',
    symptoms: [
      'Powdery orange-brown, yellow, or black pustules on leaves/stems',
      'Yellow stripes along leaf veins in stripe rust',
      'Early leaf drying and shriveled grains'
    ],
    causes: [
      'Wind-borne Puccinia fungal spores',
      'Morning dew, high humidity, and mild temperatures',
      'Wide planting of a single susceptible variety'
    ],
    prevention: [
      'Sow regionally recommended rust-resistant wheat varieties',
      'Complete sowing on time to escape late rust',
      'Avoid excess nitrogen fertilization'
    ],
    management: [
      'Scout leaves regularly from tillering to boot stage',
      'Follow extension advisories if early rust foci appear',
      'Diversify wheat varieties across seasons'
    ],
    relatedSlugs: ['loose-smut-wheat', 'lentil-rust']
  },
  {
    id: 'loose-smut-wheat',
    slug: 'loose-smut-wheat',
    name: 'Loose Smut of Wheat',
    affectedCrop: 'Wheat',
    cropSlug: 'wheat',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/wheat.jpg',
    shortDescription: 'Seed-borne fungus replacing wheat ears with dusty black spore masses.',
    description: 'Loose smut (Ustilago tritici) survives inside infected seed embryos and appears at heading as black powdery heads.',
    symptoms: [
      'Infected heads emerge slightly earlier than healthy ears',
      'Grains replaced by loose powdery black spore masses',
      'Bare central stem left after wind blows spores away'
    ],
    causes: [
      'Internal seed infection by Ustilago tritici',
      'Sowing untreated seed from smutted fields'
    ],
    prevention: [
      'Use certified smut-free wheat seed',
      'Treat seeds with recommended seed dressing before sowing'
    ],
    management: [
      'Cover and remove smutted heads carefully before spores blow',
      'Do not save grain from infected plots as seed'
    ],
    relatedSlugs: ['wheat-rust', 'barley-powdery-mildew']
  },
  {
    id: 'rice-blast',
    slug: 'rice-blast',
    name: 'Rice Blast',
    affectedCrop: 'Rice',
    cropSlug: 'rice',
    type: 'Fungal',
    severity: 'High',
    image: 'images/rice.jpg',
    shortDescription: 'Fungal disease causing diamond-shaped leaf spots and panicle neck rot.',
    description: 'Rice blast (Magnaporthe oryzae) damages leaves and panicle necks, turning grains white and empty when severe.',
    symptoms: [
      'Diamond-shaped lesions with gray centers and brown borders',
      'Leaves drying rapidly under heavy infection',
      'Dark rot at panicle base (neck blast)'
    ],
    causes: [
      'Airborne spores of Magnaporthe oryzae',
      'Excessive nitrogen fertilizer application',
      'Cool nights with heavy dew'
    ],
    prevention: [
      'Grow blast-resistant rice varieties',
      'Apply nitrogen in balanced split doses',
      'Maintain recommended spacing and clean nurseries'
    ],
    management: [
      'Avoid sudden draining during high blast risk',
      'Maintain adequate potassium for leaf strength',
      'Follow extension guidance at booting stage'
    ],
    relatedSlugs: ['bacterial-leaf-blight', 'maize-leaf-blight']
  },
  {
    id: 'bacterial-leaf-blight',
    slug: 'bacterial-leaf-blight',
    name: 'Bacterial Leaf Blight',
    affectedCrop: 'Rice',
    cropSlug: 'rice',
    type: 'Bacterial',
    severity: 'Medium',
    image: 'images/rice.jpg',
    shortDescription: 'Bacterial disease creating wavy yellow-to-straw stripes on rice leaves.',
    description: 'Bacterial leaf blight (Xanthomonas oryzae) spreads during monsoon winds and rainstorms through wounded leaves.',
    symptoms: [
      'Water-soaked stripes along leaf margins turning yellow',
      'Wavy border between healthy and diseased tissue',
      'Milky ooze droplets on young spots in morning'
    ],
    causes: [
      'Xanthomonas oryzae bacteria entering leaf wounds',
      'Storm winds and deep overflowing standing water',
      'Over-application of nitrogen'
    ],
    prevention: [
      'Use resistant cultivars and avoid clipping seedling tips',
      'Keep drainage channels separate between plots',
      'Balance nitrogen with potassium'
    ],
    management: [
      'Drain excess standing water temporarily',
      'Pause nitrogen top-dressing until symptoms stabilize'
    ],
    relatedSlugs: ['rice-blast', 'cauliflower-black-rot']
  },
  {
    id: 'maize-leaf-blight',
    slug: 'maize-leaf-blight',
    name: 'Northern Corn Leaf Blight',
    affectedCrop: 'Maize',
    cropSlug: 'maize',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/maize.jpg',
    shortDescription: 'Cigar-shaped grayish-green fungal lesions on maize leaves.',
    description: 'Northern corn leaf blight (Exserohilum turcicum) reduces grain filling if lesions spread onto upper leaves before maturity.',
    symptoms: [
      'Long cigar-shaped grayish-green lesions on lower leaves',
      'Lesions turn tan-brown under humid weather'
    ],
    causes: [
      'Exserohilum turcicum surviving on maize crop residue',
      'Frequent dew and moderate temperatures (18-27°C)'
    ],
    prevention: [
      'Plant tolerant maize hybrids',
      'Rotate maize with pulses or oilseeds',
      'Decompose or bury infected stover after harvest'
    ],
    management: [
      'Scout ear leaves before tasseling',
      'Maintain balanced potassium nutrition'
    ],
    relatedSlugs: ['rice-blast', 'wheat-rust']
  },
  {
    id: 'barley-powdery-mildew',
    slug: 'barley-powdery-mildew',
    name: 'Powdery Mildew of Barley',
    affectedCrop: 'Barley',
    cropSlug: 'barley',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/barley.jpg',
    shortDescription: 'White floury fungal patches on upper barley leaf surfaces.',
    description: 'Powdery mildew (Blumeria graminis) develops in dense, shaded barley canopies during cool, humid periods.',
    symptoms: [
      'Fluffy white to light-gray powdery patches on upper leaves',
      'Yellowing of leaf tissue beneath older colonies'
    ],
    causes: [
      'Fungus Blumeria graminis in humid weather',
      'Overly dense plant stand and high nitrogen'
    ],
    prevention: [
      'Choose mildew-resistant barley varieties',
      'Follow recommended seeding rates for airflow'
    ],
    management: [
      'Monitor lower leaves during stem elongation',
      'Clear volunteer barley before next season'
    ],
    relatedSlugs: ['loose-smut-wheat', 'wheat-rust']
  },
  {
    id: 'chickpea-ascochyta-blight',
    slug: 'chickpea-ascochyta-blight',
    name: 'Ascochyta Blight',
    affectedCrop: 'Chickpea',
    cropSlug: 'chickpea',
    type: 'Fungal',
    severity: 'High',
    image: 'images/chickpea.jpg',
    shortDescription: 'Fungal blight causing circular leaf/pod spots and stem breakage.',
    description: 'Ascochyta blight (Ascochyta rabiei) spreads quickly during cool winter rains and can girdle chickpea stems.',
    symptoms: [
      'Circular tan spots with concentric black dots on leaves and pods',
      'Elongated dark stem lesions causing branch breakage'
    ],
    causes: [
      'Seed-borne and stubble-borne Ascochyta rabiei',
      'Cool rainy winter spells'
    ],
    prevention: [
      'Use clean certified seed and tolerant cultivars',
      'Practice 3-year crop rotation and destroy stubble'
    ],
    management: [
      'Avoid walking through wet fields to limit spore spread',
      'Follow agricultural advisories ahead of winter rains'
    ],
    relatedSlugs: ['pigeon-pea-fusarium-wilt', 'lentil-rust']
  },
  {
    id: 'mungbean-yellow-mosaic',
    slug: 'mungbean-yellow-mosaic',
    name: 'Yellow Mosaic Virus',
    affectedCrop: 'Green Gram',
    cropSlug: 'green-gram',
    type: 'Viral',
    severity: 'High',
    image: 'images/green-gram.jpg',
    shortDescription: 'Whitefly-spread virus turning green gram leaves bright golden-yellow.',
    description: 'Mungbean Yellow Mosaic Virus (MYMV) causes mottled yellow leaves and severely reduces pod filling in green gram.',
    symptoms: [
      'Bright yellow specks expanding into golden mosaic patches',
      'Stunted plants with small misshapen pods'
    ],
    causes: [
      'MYMV transmitted by whitefly (Bemisia tabaci)',
      'Warm dry conditions favoring whitefly multiplication'
    ],
    prevention: [
      'Grow YMV-resistant green gram varieties',
      'Remove legume weeds around field borders'
    ],
    management: [
      'Rogue out infected plants as soon as symptoms appear',
      'Use yellow sticky traps and integrated whitefly control'
    ],
    relatedSlugs: ['tomato-leaf-curl', 'lentil-rust']
  },
  {
    id: 'lentil-rust',
    slug: 'lentil-rust',
    name: 'Lentil Rust',
    affectedCrop: 'Lentil',
    cropSlug: 'lentil',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/lentil.jpg',
    shortDescription: 'Fungal rust forming rusty brown pustules on lentil leaflets and stems.',
    description: 'Lentil rust (Uromyces viciae-fabae) appears in late winter when cloudy, humid weather coincides with flowering.',
    symptoms: [
      'Yellowish clusters followed by dusty rust-brown pustules',
      'Early leaf drop leaving bare stems'
    ],
    causes: [
      'Spores of Uromyces viciae-fabae on debris and seed dust',
      'High humidity and mild temperatures (20-22°C)'
    ],
    prevention: [
      'Sow rust-resistant lentil cultivars on time',
      'Clean seeds well and burn or bury infected trash'
    ],
    management: [
      'Avoid late heavy irrigation',
      'Inspect plants closely from flowering onward'
    ],
    relatedSlugs: ['wheat-rust', 'chickpea-ascochyta-blight']
  },
  {
    id: 'pigeon-pea-fusarium-wilt',
    slug: 'pigeon-pea-fusarium-wilt',
    name: 'Fusarium Wilt',
    affectedCrop: 'Pigeon Pea',
    cropSlug: 'pigeon-pea',
    type: 'Fungal',
    severity: 'High',
    image: 'images/pigeon-pea.jpg',
    shortDescription: 'Soil-borne wilt causing yellowing, drooping, and dark internal stem streaks.',
    description: 'Fusarium wilt (Fusarium udum) enters pigeon pea roots and blocks water vessels, causing wilting during flowering.',
    symptoms: [
      'Gradual yellowing and drooping of leaves',
      'Dark purple-black streak along lower stem',
      'Brownish internal wood when stem is split'
    ],
    causes: [
      'Soil-borne fungus Fusarium udum',
      'Continuous pigeon pea cropping without rotation'
    ],
    prevention: [
      'Plant wilt-resistant pigeon pea varieties',
      'Intercrop with sorghum and treat seeds with Trichoderma'
    ],
    management: [
      'Uproot and destroy wilted plants safely',
      'Follow 3-4 year rotation with cereals'
    ],
    relatedSlugs: ['banana-panama-wilt', 'chickpea-ascochyta-blight']
  },
  {
    id: 'onion-purple-blotch',
    slug: 'onion-purple-blotch',
    name: 'Purple Blotch',
    affectedCrop: 'Onion',
    cropSlug: 'onion',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/onion.jpg',
    shortDescription: 'Fungal blight creating sunken purple-brown spots on onion leaves.',
    description: 'Purple blotch (Alternaria porri) attacks onion foliage after thrips injury or humid spells, reducing bulb size.',
    symptoms: [
      'Whitish specks enlarging into sunken purple-brown ellipses',
      'Yellow halo around spots and tip dieback'
    ],
    causes: [
      'Alternaria porri entering via stomata or thrips wounds',
      'High humidity (80-90%) and warm weather'
    ],
    prevention: [
      'Use well-drained raised beds and good spacing',
      'Control onion thrips early'
    ],
    management: [
      'Remove old blighted foliage after harvest',
      'Avoid evening overhead irrigation'
    ],
    relatedSlugs: ['early-blight', 'mustard-alternaria-blight']
  },
  {
    id: 'cauliflower-black-rot',
    slug: 'cauliflower-black-rot',
    name: 'Black Rot of Cauliflower',
    affectedCrop: 'Cauliflower',
    cropSlug: 'cauliflower',
    type: 'Bacterial',
    severity: 'High',
    image: 'images/cauliflower.jpg',
    shortDescription: 'Bacterial disease causing V-shaped yellow leaf margins and black veins.',
    description: 'Black rot (Xanthomonas campestris) enters leaf margins and blackens vascular veins, ruining cauliflower curds.',
    symptoms: [
      'V-shaped yellow lesions pointing inward from leaf edges',
      'Blackened veins inside yellowed leaf zones',
      'Dark ring visible in cut stems'
    ],
    causes: [
      'Seed-borne Xanthomonas campestris bacteria',
      'Splashing rain or overhead nursery irrigation'
    ],
    prevention: [
      'Hot-water treat seeds (50°C for 25 min) before sowing',
      'Rotate away from brassicas for 3 years'
    ],
    management: [
      'Avoid field work while leaves are wet',
      'Discard symptomatic nursery seedlings'
    ],
    relatedSlugs: ['bacterial-leaf-blight', 'citrus-canker']
  },
  {
    id: 'spinach-downy-mildew',
    slug: 'spinach-downy-mildew',
    name: 'Downy Mildew of Spinach',
    affectedCrop: 'Spinach',
    cropSlug: 'spinach',
    type: 'Oomycete',
    severity: 'Medium',
    image: 'images/spinach.jpg',
    shortDescription: 'Cool-weather infection causing yellow leaf spots and gray undersides.',
    description: 'Downy mildew (Peronospora effusa) spreads in cool, damp spinach beds and lowers marketable leaf quality.',
    symptoms: [
      'Pale yellow patches on upper leaf surfaces',
      'Purplish-gray fuzzy growth directly underneath spots'
    ],
    causes: [
      'Airborne Peronospora effusa spores',
      'Cool damp weather (10-18°C) with dense canopy'
    ],
    prevention: [
      'Grow resistant spinach varieties',
      'Water in morning and avoid overcrowding'
    ],
    management: [
      'Harvest clean leaves promptly and discard infected plants',
      'Clear crop debris after final cutting'
    ],
    relatedSlugs: ['sunflower-downy-mildew', 'late-blight']
  },
  {
    id: 'apple-scab',
    slug: 'apple-scab',
    name: 'Apple Scab',
    affectedCrop: 'Apple',
    cropSlug: 'apple',
    type: 'Fungal',
    severity: 'High',
    image: 'images/apple.jpg',
    shortDescription: 'Orchard fungus causing olive-brown leaf spots and corky fruit scabs.',
    description: 'Apple scab (Venturia inaequalis) overwinters in fallen leaves and infects buds, leaves, and fruits during spring rains.',
    symptoms: [
      'Velvety olive-brown circular spots on leaves',
      'Dark, rough, corky scab lesions on apple fruits'
    ],
    causes: [
      'Venturia inaequalis overwintering on fallen leaves',
      'Spring rain keeping young foliage wet'
    ],
    prevention: [
      'Rake and compost fallen leaves in autumn',
      'Prune trees annually for fast leaf drying'
    ],
    management: [
      'Monitor spring leaf-wetness periods closely',
      'Apply timely orchard protectant sprays per local advice'
    ],
    relatedSlugs: ['mango-anthracnose', 'citrus-canker']
  },
  {
    id: 'banana-panama-wilt',
    slug: 'banana-panama-wilt',
    name: 'Panama Wilt',
    affectedCrop: 'Banana',
    cropSlug: 'banana',
    type: 'Fungal',
    severity: 'High',
    image: 'images/banana.jpg',
    shortDescription: 'Soil-borne wilt causing older banana leaves to yellow and collapse.',
    description: 'Panama wilt (Fusarium oxysporum) blocks water flow in banana pseudostems and causes reddish-brown internal streaks.',
    symptoms: [
      'Bright yellowing from older leaf margins inward',
      'Collapsed petioles hanging like a skirt around stem',
      'Reddish-brown vascular streaks inside cut stem'
    ],
    causes: [
      'Soil-borne Fusarium fungus and infected suckers',
      'Contaminated soil on tools or floodwater'
    ],
    prevention: [
      'Plant certified tissue-culture plantlets',
      'Improve field drainage and avoid infected suckers'
    ],
    management: [
      'Uproot and destroy infected clumps safely',
      'Disinfect farm tools between blocks'
    ],
    relatedSlugs: ['pigeon-pea-fusarium-wilt', 'mango-anthracnose']
  },
  {
    id: 'mango-anthracnose',
    slug: 'mango-anthracnose',
    name: 'Mango Anthracnose',
    affectedCrop: 'Mango',
    cropSlug: 'mango',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/mango.jpg',
    shortDescription: 'Humid-weather fungus causing blossom blight and sunken black fruit spots.',
    description: 'Mango anthracnose (Colletotrichum gloeosporioides) damages young flushes, flower panicles, and ripening fruits.',
    symptoms: [
      'Blackish spots on tender leaves and drying panicles',
      'Sunken dark spots on ripening mango skins'
    ],
    causes: [
      'Colletotrichum spores spread by rain splash',
      'High humidity or mist during flowering'
    ],
    prevention: [
      'Prune orchard canopies after harvest for airflow',
      'Remove dead twigs and handle fruit gently'
    ],
    management: [
      'Protect flower panicles during humid bloom spells',
      'Use clean post-harvest handling and grading'
    ],
    relatedSlugs: ['apple-scab', 'sugarcane-red-rot']
  },
  {
    id: 'citrus-canker',
    slug: 'citrus-canker',
    name: 'Citrus Canker',
    affectedCrop: 'Orange',
    cropSlug: 'orange',
    type: 'Bacterial',
    severity: 'Medium',
    image: 'images/orange.jpg',
    shortDescription: 'Bacterial disease forming corky raised lesions with yellow halos.',
    description: 'Citrus canker (Xanthomonas citri) creates raised scabby spots on orange leaves, twigs, and fruit rinds.',
    symptoms: [
      'Raised corky tan-brown lesions on leaves and fruits',
      'Bright yellow halo encircling each lesion'
    ],
    causes: [
      'Xanthomonas citri spread by wind-driven rain',
      'Citrus leaf miner tunnels creating entry wounds'
    ],
    prevention: [
      'Use disease-free nursery stock and windbreaks',
      'Control citrus leaf miner during new flushes'
    ],
    management: [
      'Prune and safely destroy cankered twigs in dry weather',
      'Apply copper sprays per horticulture guidelines'
    ],
    relatedSlugs: ['cauliflower-black-rot', 'apple-scab']
  },
  {
    id: 'cotton-bacterial-blight',
    slug: 'cotton-bacterial-blight',
    name: 'Bacterial Blight of Cotton',
    affectedCrop: 'Cotton',
    cropSlug: 'cotton',
    type: 'Bacterial',
    severity: 'Medium',
    image: 'images/cotton.jpg',
    shortDescription: 'Angular dark leaf spots and black stem lesions on cotton plants.',
    description: 'Bacterial blight (Xanthomonas citri pv. malvacearum) affects leaves, stems (black arm), and cotton bolls.',
    symptoms: [
      'Water-soaked angular spots turning dark brown/black on leaves',
      'Sunken black stem lesions and stained lint in bolls'
    ],
    causes: [
      'Seed-borne and debris-borne Xanthomonas bacteria',
      'Warm rainy weather with strong winds'
    ],
    prevention: [
      'Use acid-delinted certified cotton seed',
      'Remove and plow under old stalks after harvest'
    ],
    management: [
      'Rotate cotton with cereals or pulses',
      'Avoid field work when foliage is wet'
    ],
    relatedSlugs: ['bacterial-leaf-blight', 'cauliflower-black-rot']
  },
  {
    id: 'mustard-alternaria-blight',
    slug: 'mustard-alternaria-blight',
    name: 'Alternaria Blight of Mustard',
    affectedCrop: 'Mustard',
    cropSlug: 'mustard',
    type: 'Fungal',
    severity: 'Medium',
    image: 'images/mustard.jpg',
    shortDescription: 'Dark concentric spots on mustard leaves and pods lowering oil yield.',
    description: 'Alternaria blight (Alternaria brassicae) causes leaf spotting and shriveled seeds inside mustard pods.',
    symptoms: [
      'Circular dark spots with concentric rings on lower leaves',
      'Dark elongated spots on pods causing premature shattering'
    ],
    causes: [
      'Alternaria brassicae on crop residue and seed surface',
      'Cloudy humid winters and dense canopies'
    ],
    prevention: [
      'Sow mustard by mid-October with proper spacing',
      'Use clean treated seed and crop rotation'
    ],
    management: [
      'Remove heavily spotted lower leaves in small plots',
      'Destroy infected stubble after harvest'
    ],
    relatedSlugs: ['early-blight', 'onion-purple-blotch']
  },
  {
    id: 'sugarcane-red-rot',
    slug: 'sugarcane-red-rot',
    name: 'Red Rot of Sugarcane',
    affectedCrop: 'Sugarcane',
    cropSlug: 'sugarcane',
    type: 'Fungal',
    severity: 'High',
    image: 'images/sugarcane.jpg',
    shortDescription: 'Severe stalk rot turning inner cane red with white cross-bands.',
    description: 'Red rot (Colletotrichum falcatum) hollows stalks, lowers sugar recovery, and spreads via infected seed setts.',
    symptoms: [
      'Drying of 3rd and 4th top leaves during monsoon',
      'Dull red inner pith with white transverse bands and sour smell'
    ],
    causes: [
      'Planting infected seed setts',
      'Waterlogging and ratooning infected fields'
    ],
    prevention: [
      'Use healthy seed setts from clean nurseries',
      'Grow red-rot resistant varieties and drain fields well'
    ],
    management: [
      'Uproot and burn affected clumps completely',
      'Do not ratoon an infected sugarcane field'
    ],
    relatedSlugs: ['mango-anthracnose', 'banana-panama-wilt']
  },
  {
    id: 'sunflower-downy-mildew',
    slug: 'sunflower-downy-mildew',
    name: 'Sunflower Downy Mildew',
    affectedCrop: 'Sunflower',
    cropSlug: 'sunflower',
    type: 'Oomycete',
    severity: 'Medium',
    image: 'images/sunflower.jpg',
    shortDescription: 'Seedling stunting with pale leaf mottling and white undersides.',
    description: 'Downy mildew (Plasmopara halstedii) infects roots in cool saturated soils, causing dwarfed plants.',
    symptoms: [
      'Stunted seedlings with thick crinkled leaves',
      'Pale chlorosis along veins and white cottony undersides'
    ],
    causes: [
      'Soil-borne oospores activated in cold wet soil',
      'Short crop rotations without non-host breaks'
    ],
    prevention: [
      'Use resistant hybrids and treated seed',
      'Maintain 3-4 year crop rotation and good drainage'
    ],
    management: [
      'Rogue out dwarfed plants before spore release',
      'Remove volunteer sunflower seedlings'
    ],
    relatedSlugs: ['spinach-downy-mildew', 'late-blight']
  }
];

const FARMING_TIPS = [
  {
    id: 'soil-health',
    title: 'Soil Health',
    subtitle: 'Keep soil fertile',
    icon: '🌱',
    description: 'Rich organic soil supports helpful microbes and builds strong, disease-resilient roots.',
    guidance: [
      'Test soil pH and NPK levels every 1-2 seasons before fertilizing.',
      'Add well-rotted compost, farmyard manure, or green manure.',
      'Rotate cereals, pulses, and vegetables every 2-3 years.',
      'Avoid excessive deep tillage to protect soil structure.'
    ]
  },
  {
    id: 'smart-irrigation',
    title: 'Smart Irrigation',
    subtitle: 'Save Water',
    icon: '💧',
    description: 'Proper timing supplies roots without waterlogging or encouraging fungal leaf blights.',
    guidance: [
      'Use drip or furrow irrigation directly near root zones.',
      'Water in early morning so leaves dry fast in sunlight.',
      'Use straw or organic mulch to cut soil evaporation.',
      'Keep drainage channels clear during monsoon rains.'
    ]
  },
  {
    id: 'seed-selection',
    title: 'Seed Selection',
    subtitle: 'Choose Wisely',
    icon: '🌾',
    description: 'Certified, disease-resistant seeds cut early crop losses and reduce chemical sprays.',
    guidance: [
      'Buy certified seeds suited to your local season.',
      'Choose varieties tolerant to local rust, blast, or wilt.',
      'Follow recommended seed treatment before sowing.',
      'Test germination on a small sample before planting.'
    ]
  },
  {
    id: 'fertilizer-management',
    title: 'Fertilizer Management',
    subtitle: 'Balanced Nutrients',
    icon: '🧪',
    description: 'Balanced nutrients strengthen cell walls without causing soft, disease-prone growth.',
    guidance: [
      'Split nitrogen across active growth stages instead of one dose.',
      'Include potassium and calcium for strong plant tissue.',
      'Use Rhizobium or PSB biofertilizers for pulse crops.',
      'Correct zinc, boron, and sulfur deficiencies promptly.'
    ]
  },
  {
    id: 'crop-care',
    title: 'Crop Care',
    subtitle: 'Regular Care',
    icon: '🛡️',
    description: 'Routine scouting, timely weeding, and good spacing catch early symptoms before spread.',
    guidance: [
      'Check undersides of lower leaves weekly for spots or insects.',
      'Control weeds during the first 30-45 days after sowing.',
      'Keep proper row spacing for sunlight and airflow.',
      'Stake trailing crops and clean pruning tools regularly.'
    ]
  },
  {
    id: 'sustainable-farming',
    title: 'Sustainable Farming',
    subtitle: 'Go Green',
    icon: '☀️',
    description: 'Natural pest traps, intercropping, and residue recycling protect long-term farm health.',
    guidance: [
      'Use pheromone and yellow sticky traps for early pest checks.',
      'Intercrop tall cereals with pulses to enrich soil nitrogen.',
      'Compost healthy crop residues instead of burning stubble.',
      'Protect honeybees by avoiding daytime sprays during bloom.'
    ]
  }
];
