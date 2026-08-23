import { MenuCategory, MenuItem } from '../types';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    description: "Crispy small bites, tandoori kebabs, and golden appetisers",
    iconName: "Flame",
  },
  {
    id: "signature",
    name: "Signature Dishes",
    description: "Maya's exclusive chef creations and artisanal platters",
    iconName: "Sparkles",
  },
  {
    id: "main-indian",
    name: "Main Course (Indian)",
    description: "Aromatic curries, slow-cooked dals, and rich gravies",
    iconName: "UtensilsCrossed",
  },
  {
    id: "wraps-burgers",
    name: "Wraps, Burgers & Bao",
    description: "Artisan burgers, soft steamed bao buns & pita wraps",
    iconName: "Sandwich",
  },
  {
    id: "pan-asian",
    name: "Pan Asian",
    description: "Sizzling wok noodles, jasmine rice, sushi & Thai curries",
    iconName: "Soup",
  },
  {
    id: "continental",
    name: "Continental & Sizzlers",
    description: "Sizzling iron plates, thin-crust pizzas & artisan pastas",
    iconName: "Pizza",
  },
  {
    id: "health-diet",
    name: "Health, Soups & Salads",
    description: "Nourishing broths, fresh garden greens & refreshing salads",
    iconName: "Salad",
  },
];

export const CHEF_PICKS: MenuItem[] = [
  {
    id: "sig-1",
    name: "Malai Cheesy Truffle Broccoli",
    price: 365,
    description: "Tender broccoli florets in a luxurious cream-cheese marinade infused with truffle oil, charred to golden perfection in the tandoor.",
    category: "starters",
    diet: "veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    tags: ["Must Try", "Truffle", "Tandoori"]
  },
  {
    id: "sig-2",
    name: "Crispy Chicken Sushi",
    price: 385,
    description: "Crispy on the outside, tender and flavourful within, this Crispy Chicken Sushi brings a delicious fusion twist to every bite.",
    category: "pan-asian",
    diet: "non-veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    tags: ["Gourmet", "Asian Fusion", "Best Seller"]
  },
  {
    id: "sig-3",
    name: "Gochujang Chicken Bao",
    price: 275,
    description: "Soft cloud-like steamed bao buns packed with juicy chicken tossed in a fiery Korean Gochujang glaze.",
    category: "wraps-burgers",
    diet: "non-veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    tags: ["Korean", "Soft Bao"]
  },
  {
    id: "sig-4",
    name: "Palak Patta Chat — Live on Table",
    price: 195,
    description: "Crispy spinach fritters topped with sweet hung curd, tangy tamarind chutney, and fresh mint, assembled live right at your table.",
    category: "signature",
    diet: "veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    tags: ["Live Table Show", "Crispy Chat"]
  },
  {
    id: "sig-5",
    name: "Butter Chicken",
    price: 385,
    description: "Succulent tandoori chicken pieces simmered in a velvety tomato-butter gravy finished with fresh cream and aromatic spices.",
    category: "main-indian",
    diet: "non-veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
    tags: ["Classic Legend", "Creamy Gravy"]
  },
  {
    id: "sig-6",
    name: "Virgin Strawberry Daiquiri",
    price: 245,
    description: "Handcrafted strawberry cooler served in a crystal goblet with a colorful rainbow sprinkle rim, fresh mint, and rosemary.",
    category: "signature",
    diet: "veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    tags: ["Artisan Mocktail", "Signature Drink"]
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // --- STARTERS (Veg) ---
  {
    id: "stv-1",
    name: "Crispy Chilly Baby Corn",
    price: 275,
    description: "Deep-fried baby corn tossed with crunchy onions and peppers in spicy chili sauce.",
    category: "starters",
    diet: "veg",
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "stv-2",
    name: "Paneer of Your Choice (Chilly / Shanghai / Szechuan)",
    price: 295,
    description: "Fresh cottage cheese cubes wok-fried in your preferred oriental sauce.",
    category: "starters",
    diet: "veg"
  },
  {
    id: "stv-3",
    name: "American Corn Salt & Pepper",
    price: 285,
    description: "Crisp, batter-coated corn kernels tossed with freshly crushed black pepper and garlic.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/American_Corn_Salt___Pepper_202608231306.jpg"
  },
  {
    id: "stv-4",
    name: "Veg Spring Roll",
    price: 245,
    description: "Golden-fried, flaky pastry rolls stuffed with a savoury filling of julienned vegetables.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/Gemini_Generated_Image_52u70752u70752u7.png"
  },
  {
    id: "stv-5",
    name: "Crispy Pepper Mushroom",
    price: 310,
    description: "Batter-fried fresh button mushrooms tossed with garlic, curry leaves, and black pepper.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/v1787471138/Crispy_pepper_mushroom_202608231314.jpg"
  },
  {
    id: "stv-6",
    name: "Tandoori Stuffed Potato",
    price: 295,
    description: "Scooped potato barrels filled with spiced paneer and nuts, roasted golden in the tandoor.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/Gemini_Generated_Image_cefcgocefcgocefc.png"
  },
  {
    id: "stv-7",
    name: "Tandoori Stuffed Mushroom",
    price: 310,
    description: "Plump mushroom caps packed with seasoned cheese and grilled in the tandoor.",
    category: "starters",
    diet: "veg"
  },
  {
    id: "stv-8",
    name: "Veg Seekh Kebab",
    price: 275,
    description: "Skewered, minced mixed vegetables seasoned with aromatic Indian spices and charcoal grilled.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/v1787471296/Veg_Seekh_Kebab_202608231318.jpg"
  },
  {
    id: "stv-9",
    name: "Paneer Tikka (Classic / Multani / Malai)",
    price: 315,
    description: "Soft cottage cheese cubes marinated in a fiery herb blend or a rich cream paste.",
    category: "starters",
    diet: "veg"
  },
  {
    id: "stv-10",
    name: "Malai Cheesy Truffle Broccoli",
    price: 365,
    description: "Tender broccoli florets in a luxurious cream-cheese marinade with truffle oil.",
    category: "starters",
    diet: "veg",
    isChefSpecial: true,
    image: "https://res.cloudinary.com/llesntbe/image/upload/Gemini_Generated_Image_r93hher93hher93h.png"
  },
  {
    id: "stv-11",
    name: "Hara Bhara Kebab",
    price: 275,
    description: "Pan-fried patties made from a smooth blend of spinach, green peas, and potatoes.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/v1787471543/Hara_Bhara_Kebab_202608231322.jpg"
  },
  {
    id: "stv-12",
    name: "Corn Cheese Kabab",
    price: 295,
    description: "Delicate, melt-in-your-mouth kebabs featuring sweet corn and a gooey cheese center.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/v1787471739/Corn_Cheese_Kabab_202608231325.jpg"
  },
  {
    id: "stv-13",
    name: "Mushroom Galouti",
    price: 295,
    description: "Ultra-fine, silky smooth minced mushroom patties designed to instantly dissolve on the palate.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/v1787471958/Gemini_Generated_Image_ehp65ehp65ehp65e.png"
  },
  {
    id: "stv-14",
    name: "Honey Chilli Potato",
    price: 245,
    description: "Crispy fried potato fingers coated in a sticky, sweet, and mildly spicy honey glaze.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/Gemini_Generated_Image_mi8vubmi8vubmi8v.png"
  },
  {
    id: "stv-15",
    name: "Honey Chilli Lotus Stem",
    price: 355,
    description: "Crispy lotus stem tossed in honey chilli sauce with garlic, sesame and spring onion.",
    category: "starters",
    diet: "veg",
    image: "https://res.cloudinary.com/llesntbe/image/upload/Gemini_Generated_Image_m6czamm6czamm6cz.png"
  },
  {
    id: "stv-16",
    name: "Tandoori Veg Platter",
    price: 625,
    description: "An elaborate grand sharing sampler featuring a selection of our finest tandoori starters.",
    category: "starters",
    diet: "veg",
    isChefSpecial: true,
    image: "https://res.cloudinary.com/llesntbe/image/upload/Gemini_Generated_Image_5sh0055sh0055sh0.png"
  },

  // --- SIGNATURE DISHES (Veg & Non-Veg) ---
  {
    id: "sigv-1",
    name: "Spinach Corn Cheese Cylinder",
    price: 325,
    description: "Transparent rolls packed with a creamy, melted mixture of spinach, corn, and cheese.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "sigv-2",
    name: "Fully Loaded Cheesy Nachos",
    price: 249,
    description: "Crunchy tortilla chips topped with warm liquid cheese, jalapenos, and salsa.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "sigv-3",
    name: "Arabian Lebanese Mezze Platter",
    price: 450,
    description: "An authentic Middle Eastern platter featuring creamy hummus, pita bread, and falafel.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "sigv-4",
    name: "Dahi Ke Sholay",
    price: 295,
    description: "Golden-fried bread pockets stuffed with a rich, spiced hung curd filling.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "sigv-5",
    name: "Soya Chaap Makhani",
    price: 315,
    description: "Tender soya chaap chunks slow cooked in a rich, velvety tomato gravy.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "sigv-6",
    name: "Vietnamese Summer Roll",
    price: 285,
    description: "Fresh, translucent rice paper sheets wrapped around crisp garden vegetables and fresh mint.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "sigv-7",
    name: "Palak Patta Chat — Live on Table",
    price: 195,
    description: "Crispy spinach fritters topped with sweet yogurt and chutneys, assembled live at your table.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian",
    isChefSpecial: true
  },
  {
    id: "sigv-8",
    name: "Masala Cheese Ball",
    price: 249,
    description: "Deep-fried golden potato spheres filled with gooey cheese and Indian spices.",
    category: "signature",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  // Non-Veg Signatures
  {
    id: "signv-1",
    name: "Green Chilli Chicken",
    price: 325,
    description: "A fiery Indo-Chinese stir-fry of tender chicken tossed with fresh green chillies and garlic.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "signv-2",
    name: "Pan Fried Chilli Fish",
    price: 345,
    description: "Soft fish fillets pan-seared and coated in a savoury, spicy chili glaze.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "signv-3",
    name: "Southall Fish & Chips",
    price: 385,
    description: "Classic British-style batter-fried crispy fish served with golden fries and tartar dip.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "signv-4",
    name: "BBQ Chicken Wings",
    price: 340,
    description: "Juicy, tender chicken wings coated in a sweet, smoky barbecue sauce glaze.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "signv-5",
    name: "Butterfly Prawn",
    price: 425,
    description: "Perfectly flattened prawns coated in panko breadcrumbs and deep-fried golden.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian",
    isChefSpecial: true
  },
  {
    id: "signv-6",
    name: "Bhuna Mutton",
    price: 390,
    description: "Succulent pieces of mutton slow-cooked in a dry-roasted blend of Indian spices.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "signv-7",
    name: "Mix Grilled Platter",
    price: 765,
    description: "A premium sharing platter loaded with our chef's finest tandoori chicken, kebabs and prawns.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian",
    isChefSpecial: true
  },
  {
    id: "signv-8",
    name: "Crispy Fried Chicken Strips",
    price: 325,
    description: "Golden-brown, extra-crunchy chicken tenders served with a zesty garlic dip.",
    category: "signature",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },

  // --- MAIN COURSE (INDIAN) ---
  {
    id: "mcv-1",
    name: "Dal Fry",
    price: 235,
    description: "Yellow lentils boiled to soft perfection and fried with onions, tomatoes, and cumin.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-2",
    name: "Dal Tadka",
    price: 245,
    description: "Wholesome yellow dal finished with a dramatic, aromatic tempering of pure ghee and dry red chillies.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-3",
    name: "Dal Makhani",
    price: 275,
    description: "Creamy, slow-cooked black lentils simmered overnight with butter, tomato puree and fresh cream.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian",
    isChefSpecial: true
  },
  {
    id: "mcv-4",
    name: "Tawa Masala",
    price: 265,
    description: "A semi-dry, boldly spiced combination of assorted garden vegetables cooked on a iron griddle.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-5",
    name: "Choice of Veg (Kolhapuri / Mix / Kadhai)",
    price: 265,
    description: "A medley of garden-fresh vegetables prepared in your preferred Indian cooking style.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-6",
    name: "Choice of Paneer (Butter Masala / Kadhai / Do Pyaza)",
    price: 315,
    description: "Succulent cottage cheese cubes prepared in your choice of rich Indian gravy.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-7",
    name: "Malai Kofta",
    price: 295,
    description: "Deep-fried paneer dumplings swimming in a rich, velvety cashew nut gravy.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-8",
    name: "Corn Palak",
    price: 265,
    description: "Sweet, tender golden corn kernels simmered in a smooth, velvety puree of fresh spinach.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-9",
    name: "Mushroom Palak",
    price: 265,
    description: "Button mushroom sautéed and simmered in a smooth, velvety puree of fresh spinach.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "mcv-10",
    name: "Choice of Mushroom (Masala / Matar / Do Pyaza)",
    price: 295,
    description: "Fresh, plump button mushrooms cooked to perfection in your choice of thick gravy.",
    category: "main-indian",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  // Indian Non-Veg
  {
    id: "mcnv-1",
    name: "Choice of Chicken (Kassa / Butter Masala / Tikka Masala / Bharta / Kadhai / Do Pyaza)",
    price: 355,
    description: "Juicy chicken prepared in your favourite style, from spicy kassa to rich butter masala.",
    category: "main-indian",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "mcnv-2",
    name: "Butter Chicken",
    price: 385,
    description: "Succulent chicken pieces simmered in a velvety tomato-butter gravy with aromatic spices.",
    category: "main-indian",
    diet: "non-veg",
    subCategory: "Non-Vegetarian",
    isChefSpecial: true
  },
  {
    id: "mcnv-3",
    name: "Choice of Egg (Kassa / Curry / Masala)",
    price: 165,
    description: "Hard-boiled eggs prepared in your preferred style of comforting Indian gravy.",
    category: "main-indian",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "mcnv-4",
    name: "Choice of Mutton (Rogan Josh / Kassa / Masala / Curry)",
    price: 380,
    description: "Tender, juicy mutton slow-cooked over hours in your choice of traditional gravy.",
    category: "main-indian",
    diet: "non-veg",
    subCategory: "Non-Vegetarian",
    isChefSpecial: true
  },
  {
    id: "mcnv-5",
    name: "Choice of Fish (Sarsowala / Kaliya)",
    price: 245,
    description: "Fresh fish steaks cooked in a pungent mustard paste or a rich onion-ginger gravy.",
    category: "main-indian",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },

  // --- WRAPS, BURGERS & BAO ---
  {
    id: "wb-1",
    name: "Classic Lebanese Falafel Wrap",
    price: 225,
    description: "Golden chickpea falafels wrapped in soft flatbread with creamy hummus and pickles.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "wb-2",
    name: "Oriental Wrap",
    price: 225,
    description: "A flavour-packed wrap filled with high-heat stir-fried vegetables and Asian sauces.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "wb-3",
    name: "Garlic Bread (Classic / Cheese)",
    price: 175,
    priceNote: "Classic ₹175 / Cheese ₹195",
    description: "Toasted artisan bread slices rubbed with rich garlic butter and mozzarella cheese.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "wb-4",
    name: "Mexican Quesadillas",
    price: 280,
    description: "Grilled flour tortillas folded over a gooey filling of melted cheese and spiced beans.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "wb-5",
    name: "Classic Veg Burger",
    price: 195,
    description: "A traditional veg patty layered with lettuce, tomatoes, cheese, and house dressing.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "wb-6",
    name: "Farmhouse Fresh Sandwich",
    price: 195,
    description: "A wholesome multi-layered sandwich packed with fresh, crisp garden vegetables.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Vegetarian"
  },
  {
    id: "wb-7",
    name: "American Crispy Chicken Burger",
    price: 245,
    description: "An extra-crunchy, golden fried chicken breast fillet served inside a soft brioche bun.",
    category: "wraps-burgers",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "wb-8",
    name: "Grill Chicken Sandwich",
    price: 225,
    description: "Toasted bread holding perfectly grilled, herb-marinated chicken breasts.",
    category: "wraps-burgers",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "wb-9",
    name: "Classic Chicken Club Sandwich",
    price: 280,
    description: "A triple-decker sandwich loaded with layers of seasoned chicken, fried egg, and cheese.",
    category: "wraps-burgers",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  {
    id: "wb-10",
    name: "Classic Chicken Burger",
    price: 225,
    description: "A traditional juicy chicken patty layered with lettuce, tomatoes, and house dressing.",
    category: "wraps-burgers",
    diet: "non-veg",
    subCategory: "Non-Vegetarian"
  },
  // Bao
  {
    id: "wb-11",
    name: "Asparagus & Cottage Cheese Bao",
    price: 235,
    description: "Cloud-soft steamed lotus buns stuffed with seasoned paneer and fresh asparagus.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Bao",
    isChefSpecial: true
  },
  {
    id: "wb-12",
    name: "Paneer Makhni Bao",
    price: 235,
    description: "Pillowy, soft steamed buns oozing with rich, sweet, and creamy Paneer Makhani.",
    category: "wraps-burgers",
    diet: "veg",
    subCategory: "Bao"
  },
  {
    id: "wb-13",
    name: "Gochujang Chicken Bao",
    price: 275,
    description: "Soft steamed bao buns packed with juicy chicken tossed in a fiery Korean glaze.",
    category: "wraps-burgers",
    diet: "non-veg",
    subCategory: "Bao",
    isChefSpecial: true
  },

  // --- PAN ASIAN ---
  {
    id: "pa-1",
    name: "Hakka Noodles (Veg / Chicken / Prawn)",
    price: 220,
    priceNote: "Veg ₹220 / Chicken ₹235 / Prawn ₹255",
    description: "Classic, quick-tossed stir-fried Chinese noodles with julienned vegetables.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Rice and Noodles"
  },
  {
    id: "pa-2",
    name: "Spicy Green Noodles (Veg / Chicken)",
    price: 220,
    priceNote: "Veg ₹220 / Chicken ₹245",
    description: "Flavourful, fiery noodles tossed in a signature spicy paste made from fresh green herbs.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Rice and Noodles"
  },
  {
    id: "pa-3",
    name: "Panfried Noodles (Veg / Chicken)",
    price: 225,
    priceNote: "Veg ₹225 / Chicken ₹245",
    description: "Crispy-based pan-seared noodles topped with a rich, colourful gravy.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Rice and Noodles"
  },
  {
    id: "pa-4",
    name: "Mongolian Noodles (Veg / Chicken)",
    price: 275,
    priceNote: "Veg ₹275 / Chicken ₹295",
    description: "Thick, savoury noodles tossed in a slightly sweet, rich soy-and-garlic based sauce.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Rice and Noodles"
  },
  {
    id: "pa-5",
    name: "Wok Fried Exotic Rice (Veg / Chicken / Prawn)",
    price: 195,
    priceNote: "Veg ₹195 / Chicken ₹215 / Prawn ₹225",
    description: "Fragrant basmati rice wok-fried with premium, crisp exotic vegetables.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Rice and Noodles"
  },
  {
    id: "pa-6",
    name: "Burnt Garlic Jasmine Rice (Veg / Chicken)",
    price: 299,
    priceNote: "Veg ₹299 / Chicken ₹345",
    description: "Aromatic, premium jasmine rice tossed with a heavy infusion of smoky burnt garlic.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Rice and Noodles",
    isChefSpecial: true
  },
  {
    id: "pa-7",
    name: "Oriental Rice Chicken",
    price: 345,
    description: "A special street-style savoury fried rice loaded with eggs, chicken, and Asian seasonings.",
    category: "pan-asian",
    diet: "non-veg",
    subCategory: "Rice and Noodles"
  },
  {
    id: "pa-8",
    name: "Vegetable Manchurian",
    price: 249,
    description: "Deep-fried minced vegetable balls smothered in a sweet, tangy brown soy gravy.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Asian Food"
  },
  {
    id: "pa-9",
    name: "Stir Fried Green Vegetable",
    price: 265,
    description: "Crisp, healthy green vegetables quick-tossed in a wok with garlic and soy sauce.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Asian Food"
  },
  {
    id: "pa-10",
    name: "Paneer in Hot Garlic Sauce",
    price: 325,
    description: "Soft cottage cheese cubes simmered in a bold, pungent, and spicy red garlic sauce.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Asian Food"
  },
  {
    id: "pa-11",
    name: "Thai Curry — Green / Red (Veg / Chicken / Prawn)",
    price: 300,
    priceNote: "Veg ₹300 / Chicken ₹310 / Prawn ₹340",
    description: "A deeply aromatic, coconut-milk based authentic Thai curry with your choice of protein.",
    category: "pan-asian",
    diet: "veg",
    subCategory: "Asian Food",
    isChefSpecial: true
  },
  {
    id: "pa-12",
    name: "Diced Chicken of Your Choice (Black Bean / Hot Garlic / Szechuan)",
    price: 345,
    description: "Tender cubes of chicken prepared in your favourite style of savoury oriental sauce.",
    category: "pan-asian",
    diet: "non-veg",
    subCategory: "Asian Food"
  },
  {
    id: "pa-13",
    name: "Sliced Fish of Your Choice (Chilli Basil / Hot Garlic / Black Bean)",
    price: 365,
    description: "Delicate, soft fish slices wok-cooked in a robust East Asian sauce of your choosing.",
    category: "pan-asian",
    diet: "non-veg",
    subCategory: "Asian Food",
    isChefSpecial: true
  },

  // --- CONTINENTAL & SIZZLERS ---
  {
    id: "cnt-1",
    name: "Peri Peri Veg Sizzler",
    price: 425,
    description: "A smoking hot iron platter featuring peri-peri tossed veggies, fries, and herb rice.",
    category: "continental",
    diet: "veg",
    subCategory: "Sizzler"
  },
  {
    id: "cnt-2",
    name: "Grilled Cottage Cheese Veg Sizzler",
    price: 475,
    description: "Grilled paneer steaks served over a sizzling bed of exotic vegetables and pepper sauce.",
    category: "continental",
    diet: "veg",
    subCategory: "Sizzler",
    isChefSpecial: true
  },
  {
    id: "cnt-3",
    name: "Peri Peri Chicken Sizzler",
    price: 475,
    description: "Juicy, seasoned grilled chicken breasts slathered in spicy peri-peri sauce.",
    category: "continental",
    diet: "non-veg",
    subCategory: "Sizzler"
  },
  {
    id: "cnt-4",
    name: "Kung Pao Chicken Sizzler",
    price: 475,
    description: "Sizzling hot platter serving oriental chicken tossed in a sweet-spicy Kung Pao sauce.",
    category: "continental",
    diet: "non-veg",
    subCategory: "Sizzler"
  },
  {
    id: "cnt-5",
    name: "Queen Margherita Pizza",
    price: 325,
    description: "The classic Italian thin-crust pizza topped with rich tomato sauce, fresh tomato slice & mozzarella.",
    category: "continental",
    diet: "veg",
    subCategory: "Pizza — Vegetarian"
  },
  {
    id: "cnt-6",
    name: "Farm Fresh Pizza",
    price: 405,
    description: "A colourful veggie pizza loaded with sweet corn, onions, capsicum, and sliced olives.",
    category: "continental",
    diet: "veg",
    subCategory: "Pizza — Vegetarian"
  },
  {
    id: "cnt-7",
    name: "Wild Mushroom Pizza",
    price: 405,
    description: "An earthy, aromatic pizza topped with a gourmet selection of sautéed mushrooms & herbs.",
    category: "continental",
    diet: "veg",
    subCategory: "Pizza — Vegetarian"
  },
  {
    id: "cnt-8",
    name: "Spicy Chicken Pizza",
    price: 449,
    description: "A hot pizza topped with shredded chicken tossed in spicy hot sauce and red onions.",
    category: "continental",
    diet: "non-veg",
    subCategory: "Pizza — Non-Vegetarian"
  },
  {
    id: "cnt-9",
    name: "Chicken Dominator Pizza",
    price: 495,
    description: "A meat lover's ultimate dream loaded with multiple varieties of spiced chicken toppings.",
    category: "continental",
    diet: "non-veg",
    subCategory: "Pizza — Non-Vegetarian",
    isChefSpecial: true
  },
  {
    id: "cnt-10",
    name: "Chicken Tikka Pizza",
    price: 449,
    description: "An incredible fusion pizza topped with smoky Indian tandoori chicken tikka chunks.",
    category: "continental",
    diet: "non-veg",
    subCategory: "Pizza — Non-Vegetarian"
  },

  // --- HEALTH, SOUPS & SALADS ---
  {
    id: "hd-1",
    name: "Roasted Tomato Basil Soup",
    price: 165,
    description: "A comforting, velvety smooth soup made from slow-roasted tomatoes and fresh basil.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups"
  },
  {
    id: "hd-2",
    name: "Almond Broccoli Soup",
    price: 165,
    description: "A healthy, creamy broth combining broccoli with the richness of crushed almonds.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups",
    isChefSpecial: true
  },
  {
    id: "hd-3",
    name: "Mushroom Cappuccino",
    price: 165,
    description: "An earthy, creamy mushroom soup whipped into a light foam, cappuccino style.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups"
  },
  {
    id: "hd-4",
    name: "Tom Yum Soup (Veg / Chicken / Prawn)",
    price: 150,
    priceNote: "Veg ₹150 / Chicken ₹170 / Prawn ₹190",
    description: "A classic hot, sour, and fragrant Thai clear broth infused with lemongrass.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups"
  },
  {
    id: "hd-5",
    name: "Manchow Soup (Veg / Chicken)",
    price: 150,
    priceNote: "Veg ₹150 / Chicken ₹170",
    description: "A popular Indo-Chinese dark soup packed with garlic and topped with crispy noodles.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups"
  },
  {
    id: "hd-6",
    name: "Hot & Sour Soup (Veg / Chicken)",
    price: 150,
    priceNote: "Veg ₹150 / Chicken ₹170",
    description: "A sharp, peppery, and tangy broth filled with finely julienned vegetables.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups"
  },
  {
    id: "hd-7",
    name: "Lemon Coriander Soup (Veg / Chicken)",
    price: 150,
    priceNote: "Veg ₹150 / Chicken ₹170",
    description: "A light, refreshing clear vitamin-rich soup brightened with fresh lemon juice.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups"
  },
  {
    id: "hd-8",
    name: "Oh-No Khow Suey (Veg / Chicken)",
    price: 285,
    priceNote: "Veg ₹285 / Chicken ₹305",
    description: "An authentic Burmese noodle dish served in a fragrant coconut milk curry broth.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Soups",
    isChefSpecial: true
  },
  {
    id: "hd-9",
    name: "Watermelon Feta Salad",
    price: 250,
    description: "A refreshing summer medley of sweet watermelon cubes and salty crumbled feta.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Salads"
  },
  {
    id: "hd-10",
    name: "BBQ Chicken Salad",
    price: 285,
    description: "Grilled chicken breasts tossed with crisp garden greens and smoky BBQ dressing.",
    category: "health-diet",
    diet: "non-veg",
    subCategory: "Salads"
  },
  {
    id: "hd-11",
    name: "Wok Tossed Water Chestnut Corn & Lettuce",
    price: 250,
    description: "A crunchy, high-heat stir-fry of water chestnuts and sweet corn over lettuce.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Salads"
  },
  {
    id: "hd-12",
    name: "Cheese Cherry Pineapple",
    price: 250,
    description: "A sweet-and-savoury cold starter threading cheese, glazed cherries, and pineapples.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Salads"
  },
  {
    id: "hd-13",
    name: "Chef's Special Chicken Salad",
    price: 280,
    description: "The chef's signature recipe featuring juicy chicken pieces and exotic greens.",
    category: "health-diet",
    diet: "non-veg",
    subCategory: "Salads",
    isChefSpecial: true
  },
  {
    id: "hd-14",
    name: "Classic Caesar Salad (Veg / Chicken)",
    price: 220,
    priceNote: "Veg ₹220 / Chicken ₹280",
    description: "Crisp romaine lettuce and croutons tossed in a garlic-infused Caesar dressing.",
    category: "health-diet",
    diet: "veg",
    subCategory: "Salads"
  }
];
