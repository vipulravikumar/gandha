const records = [
  [
    'Sandalwood','Chandana','Santalum album',
    'Woody','Base','Heartwood',
    'Steam distillation','Alpha-santalol, beta-santalol',
    'Creamy, milky, soft and warm',
    'Used in ceremonial pastes, incense and traditional Indian attars. Sandalwood oil also serves as a carrier for delicate floral fragrances.',
    '#c89c54'
  ],
  [
    'Agarwood','Agaru','Aquilaria malaccensis',
    'Woody','Base','Resinous wood',
    'Hydrodistillation','Sesquiterpenes including agarospirol',
    'Dark, smoky, resinous and complex',
    'Prized in incense and luxury perfumery. Its aromatic resin develops in response to stress within the tree. Sustainable sourcing is essential.',
    '#99613a'
  ],
  [
    'Damask Rose','Gulab','Rosa damascena',
    'Floral','Heart','Flowers',
    'Hydrodistillation','Citronellol, geraniol, nerol',
    'Velvety, sweet, fresh and romantic',
    'Rosewater and rose attars have an important place in Indian hospitality, ceremonial sprinkling and personal fragrance.',
    '#ce7487'
  ],
  [
    'Jasmine','Mogra','Jasminum sambac',
    'Floral','Heart','Flowers',
    'Solvent extraction for absolute','Benzyl acetate, indole, linalool',
    'Rich, sweet, white floral and radiant',
    'Associated with garlands, temple offerings and personal adornment. Jasmine is central to several South Indian floral traditions.',
    '#e8e5cf'
  ],
  [
    'Vetiver','Khus','Chrysopogon zizanioides',
    'Earthy','Base','Roots',
    'Steam distillation','Khusimol, alpha-vetivone, beta-vetivone',
    'Earthy, woody, grassy and smoky',
    'Traditionally used in fragrant cooling screens and perfumery. Its roots produce a persistent earthy aroma.',
    '#88945c'
  ],
  [
    'Saffron','Kesar','Crocus sativus',
    'Spicy','Heart','Stigmas',
    'Drying and extraction','Safranal',
    'Warm, dry, leathery and hay-like',
    'A precious aromatic material associated with Kashmir. Used in luxury compositions, ceremonial preparations and cuisine.',
    '#e18b35'
  ],
  [
    'Frankincense','Indian Olibanum','Boswellia serrata',
    'Resinous','Base','Gum resin',
    'Steam distillation','Alpha-thujene, alpha-pinene',
    'Incense, balsamic, airy and woody',
    'Aromatic resin used in incense traditions. Its fragrant smoke illustrates how heating releases aromatic compounds.',
    '#d6bf8b'
  ],
  [
    'Patchouli','Patchouli','Pogostemon cablin',
    'Earthy','Base','Leaves',
    'Steam distillation','Patchoulol, alpha-bulnesene',
    'Deep, damp, earthy and woody',
    'Used in perfumery to build depth and persistence. Its aroma provides a useful comparison with root-derived vetiver.',
    '#647d4f'
  ],
  [
    'Cardamom','Elaichi','Elettaria cardamomum',
    'Spicy','Top','Fruits and seeds',
    'Steam distillation','1,8-cineole, alpha-terpinyl acetate',
    'Fresh, spicy, aromatic and green',
    'Cultivated in southern India and valued in spice traditions. Its fragrance contributes freshness to warm perfume compositions.',
    '#a3b76a'
  ],
  [
    'Clove','Laung','Syzygium aromaticum',
    'Spicy','Heart','Flower buds',
    'Steam distillation','Eugenol, eugenyl acetate',
    'Warm, intense, sweet and spicy',
    'A powerful aromatic spice. Eugenol contributes to the recognisable fragrance of clove.',
    '#a26946'
  ],
  [
    'Cinnamon','Dalchini','Cinnamomum verum',
    'Spicy','Heart','Bark',
    'Steam distillation','Cinnamaldehyde',
    'Warm, sweet, dry and spicy',
    'Aromatic bark used in spice preparations and warm fragrance compositions.',
    '#b56c42'
  ],
  [
    'Black Pepper','Kali Mirch','Piper nigrum',
    'Spicy','Top','Dried fruits',
    'Steam distillation','Beta-caryophyllene, limonene',
    'Sharp, dry, woody and sparkling',
    'A historically significant Indian trade spice. The volatile oil smells aromatic, while piperine contributes much of the pungent taste.',
    '#81725e'
  ],
  [
    'Lemongrass','Lemon Grass','Cymbopogon citratus',
    'Fresh','Top','Leaves',
    'Steam distillation','Citral, myrcene',
    'Lemony, bright, green and clean',
    'An aromatic grass used in fragrance products. Its lemon character demonstrates that a citrus-like aroma can come from leaves.',
    '#b7bc62'
  ],
  [
    'Palmarosa','Roshaa','Cymbopogon martinii',
    'Floral','Heart','Grass and leaves',
    'Steam distillation','Geraniol, geranyl acetate',
    'Rosy, grassy, soft and fresh',
    'An aromatic grass grown in India. Its rosy fragrance illustrates how different plants can share important aromatic molecules.',
    '#c4a275'
  ],
  [
    'Sweet Orange','Santra','Citrus sinensis',
    'Fresh','Top','Fruit peel',
    'Cold expression','Limonene, myrcene',
    'Juicy, sweet, citrus and bright',
    'A useful example of fragrance extraction by pressing the oil-bearing peel instead of applying heat.',
    '#eb9a38'
  ],
  [
    'Lemon','Nimbu','Citrus limon',
    'Fresh','Top','Fruit peel',
    'Cold expression','Limonene, beta-pinene, citral',
    'Bright, sparkling, crisp and fresh',
    'Citrus peel contains small oil glands that release aromatic compounds when mechanically broken.',
    '#dfcf69'
  ],
  [
    'Peppermint','Peppermint','Mentha × piperita',
    'Fresh','Top','Leaves',
    'Steam distillation','Menthol, menthone',
    'Cool, minty, clean and sharp',
    'A modern comparison ingredient that illustrates the relationship between fragrance and cooling sensations.',
    '#68b19b'
  ],
  [
    'Nutmeg','Jaiphal','Myristica fragrans',
    'Spicy','Heart','Seed',
    'Steam distillation','Sabinene, alpha-pinene, myristicin',
    'Warm, nutty, spicy and sweet',
    'Used in aromatic spice traditions and perfumery to introduce warmth and complexity.',
    '#bb8856'
  ],
  [
    'Myrrh','Myrrh','Commiphora myrrha',
    'Resinous','Base','Gum resin',
    'Steam distillation','Furanoeudesma-1,3-diene, curzerene',
    'Bitter, balsamic, smoky and warm',
    'An aromatic resin associated with historic international incense trade. Included for comparison with Indian resins.',
    '#b4804e'
  ],
  [
    'Fennel','Saunf','Foeniculum vulgare',
    'Spicy','Heart','Dried fruits',
    'Steam distillation','Trans-anethole, fenchone',
    'Sweet, herbal, green and anise-like',
    'A familiar Indian kitchen aromatic that demonstrates the contribution of volatile compounds to flavour and fragrance.',
    '#99aa76'
  ]
]

export const ingredients = records.map((row,index) => ({
  id:index+1,
  name:row[0],
  native:row[1],
  botanical:row[2],
  family:row[3],
  note:row[4],
  part:row[5],
  extraction:row[6],
  compounds:row[7],
  aroma:row[8],
  heritage:row[9],
  color:row[10]
}))
