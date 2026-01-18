export const RESTAURANTS = [
  // --- 1. BURGER KING ---
  {
    id: "1",
    name: "Burger King",
    image: { uri: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80" },
    description: "Flame-grilled burgers & fries.",
    aiHack: { 
      name: "The Double-Protein Hack",
      cals: 480,
      protein: "32g",
      orderScript: "Ask for a Double Cheeseburger. REMOVE pickles/ketchup. ADD lettuce/tomato. Swap top bun for lettuce wrap.",
      why: "Double the beef (muscle fuel) without the sugar from ketchup or empty carbs from the extra bun."
    },
    menu: [
      { id: "bk1", name: "Whopper Jr. (No Mayo)", cals: 240, protein: "13g", price: "$2.99" },
      { id: "bk2", name: "Whopper (No Mayo)", cals: 660, protein: "28g", price: "$5.49" },
      { id: "bk3", name: "Double Whopper (No Mayo)", cals: 850, protein: "48g", price: "$6.89" },
      { id: "bk4", name: "Bacon King (Single)", cals: 920, protein: "57g", price: "$7.29" },
      { id: "bk5", name: "Original Chicken Sandwich", cals: 660, protein: "28g", price: "$5.49" },
      { id: "bk8", name: "Chicken Fries (9pc)", cals: 390, protein: "15g", price: "$4.49" },
      { id: "bk9", name: "Chicken Jr. Sandwich", cals: 450, protein: "12g", price: "$1.99" },
      { id: "bk11", name: "Value Fries (Small)", cals: 320, protein: "4g", price: "$1.89" },
      { id: "bk15", name: "Oreo Shake (Med)", cals: 720, protein: "12g", price: "$4.29" }
    ]
  },

  // --- 2. TACO BELL ---
  {
    id: "2",
    name: "Taco Bell",
    image: { uri: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=800&q=80" },
    description: "Live Mas. Tacos & burritos.",
    aiHack: { 
      name: "The 'Fresco' Muscle Bowl",
      cals: 510,
      protein: "45g",
      orderScript: "Order a Cantina Chicken Power Bowl. ASK FOR: 'Double Chicken', 'No Sour Cream', and 'Easy Beans'.",
      why: "Doubling the chicken is the cheapest way to hit 45g of protein. Cutting sour cream saves 60 calories."
    },
    menu: [
      { id: "tb1", name: "Soft Taco (Beef)", cals: 180, protein: "9g", price: "$1.89" },
      { id: "tb2", name: "Soft Taco (Chicken)", cals: 160, protein: "12g", price: "$2.19" },
      { id: "tb3", name: "Crunchy Taco", cals: 170, protein: "8g", price: "$1.89" },
      { id: "tb5", name: "Chicken Quesadilla", cals: 510, protein: "27g", price: "$5.49" },
      { id: "tb10", name: "Cheesy Gordita Crunch", cals: 500, protein: "20g", price: "$4.99" },
      { id: "tb13", name: "Power Menu Bowl (Chicken)", cals: 460, protein: "27g", price: "$6.89" },
      { id: "tb16", name: "Baja Blast Zero", cals: 0, protein: "0g", price: "$2.29" }
    ]
  },

  // --- 3. MCDONALDS ---
  {
    id: "3",
    name: "McDonalds",
    image: { uri: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80" },
    description: "Classic burgers and fries.",
    aiHack: { 
      name: "The Poor Man's Big Mac",
      cals: 380,
      protein: "22g",
      orderScript: "Order a McDouble. ASK FOR: 'No Ketchup', 'No Mustard', ADD 'Mac Sauce' and 'Lettuce'. Toss the top bun.",
      why: "Tastes exactly like a Big Mac but costs $3 less and saves 150 calories of bread."
    },
    menu: [
      { id: "md1", name: "Big Mac", cals: 550, protein: "25g", price: "$5.29" },
      { id: "md2", name: "Quarter Pounder w/ Cheese", cals: 520, protein: "30g", price: "$5.49" },
      { id: "md3", name: "McDouble", cals: 400, protein: "22g", price: "$2.79" },
      { id: "md5", name: "McChicken", cals: 400, protein: "14g", price: "$2.39" },
      { id: "md9", name: "McNuggets (10pc)", cals: 420, protein: "23g", price: "$4.99" },
      { id: "md10", name: "Medium Fries", cals: 320, protein: "5g", price: "$2.99" },
      { id: "md15", name: "Oreo McFlurry", cals: 510, protein: "12g", price: "$3.89" }
    ]
  },

  // --- 4. CHIPOTLE (UPDATED) ---
  {
    id: "4",
    name: "Chipotle",
    // New, reliable Bowl image
    image: { uri: "https://images.unsplash.com/photo-1619860860774-1e7e1732e440?w=800&q=80" },
    description: "Fresh Mexican grill.",
    aiHack: { 
      name: "The Infinite Protein Glitch",
      cals: 620,
      protein: "65g",
      orderScript: "Bowl with HALF Chicken and HALF Steak. Ask for 'Light Rice', 'Extra Fajita Veggies', and 'Guac on side'.",
      why: "The 'half and half' trick usually results in 30% more meat than asking for double."
    },
    menu: [
      { id: "ch1", name: "Chicken Burrito", cals: 950, protein: "50g", price: "$10.50" },
      { id: "ch3", name: "Chicken Bowl", cals: 650, protein: "45g", price: "$10.50" },
      { id: "ch4", name: "Steak Bowl", cals: 600, protein: "40g", price: "$11.50" },
      { id: "ch9", name: "High Protein Bowl", cals: 820, protein: "72g", price: "$14.00" },
      { id: "ch11", name: "Chips & Guac", cals: 770, protein: "8g", price: "$4.95" }
    ]
  },

  // --- 5. CHICK-FIL-A ---
  {
    id: "5",
    name: "Chick-fil-A",
    image: { uri: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80" },
    description: "Chicken sandwiches & nuggets.",
    aiHack: { 
      name: "The Grilled Club Hack",
      cals: 410,
      protein: "42g",
      orderScript: "Order the Grilled Chicken Club. REMOVE the bun and eat it with a fork. Keep the bacon and cheese.",
      why: "Bacon and cheese add flavor and protein, but the bun is just 200 calories of empty sugar."
    },
    menu: [
      { id: "cf1", name: "Chick-fil-A Sandwich", cals: 440, protein: "29g", price: "$5.29" },
      { id: "cf2", name: "Spicy Chicken Sandwich", cals: 460, protein: "28g", price: "$5.69" },
      { id: "cf5", name: "Grilled Club Sandwich", cals: 520, protein: "38g", price: "$8.29" },
      { id: "cf7", name: "Nuggets (12pc)", cals: 380, protein: "40g", price: "$7.09" },
      { id: "cf9", name: "Grilled Nuggets (12pc)", cals: 200, protein: "38g", price: "$8.29" },
      { id: "cf11", name: "Waffle Fries (Med)", cals: 420, protein: "5g", price: "$2.69" }
    ]
  },

  // --- 6. PANDA EXPRESS ---
  {
    id: "6",
    name: "Panda Express",
    image: { uri: "https://images.unsplash.com/photo-1525164286253-04e68b9d94c6?w=800&q=80" },
    description: "American Chinese food.",
    aiHack: { 
      name: "The Super Green Power Plate",
      cals: 490,
      protein: "45g",
      orderScript: "Bowl with Super Greens (Instead of Rice) and Teriyaki Chicken. Ask for sauce on the side.",
      why: "Rice kills your calorie limit. Super greens have fiber. Teriyaki chicken is their leanest meat option."
    },
    menu: [
      { id: "pe1", name: "Orange Chicken", cals: 490, protein: "25g", price: "$5.20" },
      { id: "pe2", name: "Teriyaki Chicken", cals: 300, protein: "36g", price: "$5.20" },
      { id: "pe3", name: "Beijing Beef", cals: 470, protein: "13g", price: "$5.20" },
      { id: "pe9", name: "Honey Walnut Shrimp", cals: 360, protein: "13g", price: "$6.70" },
      { id: "pe10", name: "Chow Mein (Side)", cals: 510, protein: "13g", price: "$4.40" },
      { id: "pe11", name: "Fried Rice (Side)", cals: 520, protein: "11g", price: "$4.40" }
    ]
  },

  // --- 7. WENDYS ---
  {
    id: "7",
    name: "Wendys",
    image: { uri: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800&q=80" },
    description: "Fresh beef, square burgers.",
    aiHack: { 
      name: "The Chili Potato Pump",
      cals: 480,
      protein: "22g",
      orderScript: "Order a small Chili and a Plain Baked Potato. Pour the chili ONTO the potato.",
      why: "One of the few fast food meals with complex carbs (potato), fiber, and decent protein that isn't fried."
    },
    menu: [
      { id: "we1", name: "Dave's Single", cals: 590, protein: "29g", price: "$5.99" },
      { id: "we3", name: "Baconator", cals: 960, protein: "58g", price: "$8.49" },
      { id: "we5", name: "Spicy Chicken Sandwich", cals: 500, protein: "28g", price: "$5.49" },
      { id: "we9", name: "Small Chili", cals: 240, protein: "16g", price: "$2.49" },
      { id: "we11", name: "Baked Potato (Plain)", cals: 270, protein: "7g", price: "$3.29" },
      { id: "we15", name: "Chocolate Frosty (Med)", cals: 470, protein: "13g", price: "$2.99" }
    ]
  },

  // --- 8. SUBWAY (UPDATED) ---
  {
    id: "8",
    name: "Subway",
    // Super reliable Sandwich image
    image: { uri: "https://images.unsplash.com/photo-1621800043295-a73fe2f76e2c?w=800&q=80" },
    description: "Eat Fresh sandwiches.",
    aiHack: { 
      name: "The 'Double Meat' Salad",
      cals: 400,
      protein: "50g",
      orderScript: "Order a Rotisserie Chicken Salad (No Bread). Ask for DOUBLE MEAT. Add spinach, peppers, onions, and vinaigrette.",
      why: "Bread at Subway is hidden sugar. Turning it into a salad with double meat makes it an elite bodybuilding meal."
    },
    menu: [
      { id: "su1", name: "Turkey Breast (6 inch)", cals: 280, protein: "18g", price: "$5.99" },
      { id: "su3", name: "Rotisserie Style Chicken (6 inch)", cals: 350, protein: "29g", price: "$6.99" },
      { id: "su4", name: "Steak & Cheese (6 inch)", cals: 380, protein: "26g", price: "$7.49" },
      { id: "su9", name: "Footlong Pro (Double Protein)", cals: 800, protein: "60g", price: "$11.99" },
      { id: "su10", name: "Protein Bowl (Chicken)", cals: 300, protein: "35g", price: "$8.99" }
    ]
  },

  // --- 9. POPEYES (UPDATED) ---
  {
    id: "9",
    name: "Popeyes",
    // Reliable Fried Chicken image
    image: { uri: "https://images.unsplash.com/photo-1513639776629-7b611d22f654?w=800&q=80" },
    description: "Louisiana Fast Kitchen.",
    aiHack: { 
      name: "The Blackened Tender Hack",
      cals: 280,
      protein: "43g",
      orderScript: "Order the 5-Piece Blackened Chicken Tenders. Do NOT get fries. Ask for a side of Green Beans.",
      why: "Blackened tenders are non-breaded, meaning zero carb crash and pure protein. Green beans are a rare healthy side here."
    },
    menu: [
      { id: "po1", name: "Classic Chicken Sandwich", cals: 700, protein: "28g", price: "$4.99" },
      { id: "po4", name: "Blackened Tenders (5pc)", cals: 280, protein: "43g", price: "$7.49" },
      { id: "po7", name: "Cajun Fries (Reg)", cals: 260, protein: "3g", price: "$2.89" },
      { id: "po10", name: "Homestyle Mac & Cheese", cals: 290, protein: "10g", price: "$3.29" }
    ]
  },

  // --- 10. STARBUCKS ---
  {
    id: "10",
    name: "Starbucks",
    image: { uri: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800&q=80" },
    description: "Coffee & Breakfast.",
    aiHack: { 
      name: "The Low-Cal Caffeine Bomb",
      cals: 90,
      protein: "1g",
      orderScript: "Order a Grande Cold Brew. Ask for '2 pumps Sugar-Free Vanilla' and a 'splash of Almond Milk'.",
      why: "Gives you the sweet creamy taste of a latte but saves you 300 calories of milk sugar and syrup."
    },
    menu: [
      { id: "sb1", name: "Turkey Bacon Egg White Sandwich", cals: 230, protein: "17g", price: "$4.75" },
      { id: "sb2", name: "Spinach Feta Wrap", cals: 290, protein: "20g", price: "$4.95" },
      { id: "sb3", name: "Egg Bites (Bacon & Gruyere)", cals: 300, protein: "19g", price: "$5.25" },
      { id: "sb10", name: "Caffe Latte (Grande)", cals: 190, protein: "13g", price: "$4.65" },
      { id: "sb11", name: "Caramel Macchiato (Grande)", cals: 250, protein: "10g", price: "$5.45" }
    ]
  },

  // --- 11. DOMINOS ---
  {
    id: "11",
    name: "Dominos",
    image: { uri: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80" },
    description: "Pizza Delivery.",
    aiHack: { 
      name: "The 'Thin & Crispy' Saver",
      cals: 220,
      protein: "10g",
      orderScript: "Order a Medium Thin Crust Pizza with Light Cheese, Chicken, and Spinach. (Per 2 Slices).",
      why: "Thin crust cuts carbs in half. Chicken is the leanest meat topping. Light cheese saves grease."
    },
    menu: [
      { id: "do1", name: "Pepperoni Pizza (Large Slice)", cals: 300, protein: "12g", price: "$2.50" },
      { id: "do2", name: "Cheese Pizza (Large Slice)", cals: 290, protein: "11g", price: "$2.00" },
      { id: "do6", name: "Boneless Chicken (8pc)", cals: 360, protein: "24g", price: "$7.99" },
      { id: "do7", name: "Hot Buffalo Wings (8pc)", cals: 380, protein: "25g", price: "$8.99" }
    ]
  },

  // --- 12. KFC (UPDATED) ---
  {
    id: "12",
    name: "KFC",
    // Reliable Fried Chicken
    image: { uri: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=800&q=80" },
    description: "Kentucky Fried Chicken.",
    aiHack: { 
      name: "The Famous Bowl Cut",
      cals: 270,
      protein: "30g",
      orderScript: "Order a 'Kentucky Fried Chicken Sandwich' but ask for it WITHOUT the bun or mayo. Eat with a fork.",
      why: "The breading is enough carbs. You don't need the bun. It basically becomes a giant chicken tender."
    },
    menu: [
      { id: "kf1", name: "Classic Chicken Sandwich", cals: 650, protein: "26g", price: "$4.99" },
      { id: "kf3", name: "Original Recipe Breast (1pc)", cals: 390, protein: "39g", price: "$3.49" },
      { id: "kf6", name: "Chicken Tenders (3pc)", cals: 400, protein: "32g", price: "$5.49" },
      { id: "kf7", name: "Famous Bowl", cals: 720, protein: "28g", price: "$5.99" },
      { id: "kf9", name: "Mashed Potatoes & Gravy", cals: 130, protein: "2g", price: "$2.69" }
    ]
  },

  // --- 13. IN-N-OUT ---
  {
    id: "13",
    name: "In-N-Out",
    image: { uri: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=80" },
    description: "California classic burgers.",
    aiHack: {
      name: "Flying Dutchman (4x4)",
      cals: 800,
      protein: "72g",
      orderScript: "Ask for a '4x4 Flying Dutchman'. This is 4 beef patties and 4 slices of cheese with NO bun and NO lettuce wrap.",
      why: "Pure carnivore power. It's the highest protein-to-volume item on the entire menu. Zero carbs."
    },
    menu: [
      { id: "in1", name: "Double-Double", cals: 670, protein: "37g", price: "$4.85" },
      { id: "in2", name: "Cheeseburger", cals: 480, protein: "22g", price: "$3.50" },
      { id: "in4", name: "French Fries", cals: 395, protein: "6g", price: "$2.30" },
      { id: "in5", name: "Protein Style Double-Double", cals: 520, protein: "37g", price: "$4.85" },
      { id: "in6", name: "Flying Dutchman", cals: 380, protein: "30g", price: "$3.00" },
      { id: "in8", name: "Chocolate Shake", cals: 590, protein: "10g", price: "$2.95" }
    ]
  },

  // --- 14. FIVE GUYS ---
  {
    id: "14",
    name: "Five Guys",
    image: { uri: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=80" },
    description: "Handcrafted burgers & fries.",
    aiHack: {
      name: "The Bowl-Less Salad",
      cals: 600,
      protein: "48g",
      orderScript: "Order a Bacon Cheeseburger 'In a Bowl'. Add grilled mushrooms, green peppers, and onions.",
      why: "Five Guys gives unlimited toppings. The bowl saves you from the greasy bun and lets you load up on high-fiber veggies."
    },
    menu: [
      { id: "fg1", name: "Hamburger", cals: 840, protein: "39g", price: "$8.19" },
      { id: "fg3", name: "Bacon Cheeseburger", cals: 1060, protein: "52g", price: "$10.19" },
      { id: "fg5", name: "Little Fry", cals: 526, protein: "8g", price: "$4.49" },
      { id: "fg6", name: "Cajun Fries (Little)", cals: 530, protein: "8g", price: "$4.49" },
      { id: "fg8", name: "Milkshake", cals: 670, protein: "12g", price: "$5.29" }
    ]
  },

  // --- 15. DUNKIN (UPDATED) ---
  {
    id: "15",
    name: "Dunkin",
    // Reliable Coffee/Donut
    image: { uri: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80" },
    description: "Coffee and donuts.",
    aiHack: {
      name: "The Wake-Up Call",
      cals: 180,
      protein: "14g",
      orderScript: "Order two 'Wake-Up Wraps' with Turkey Sausage and Egg. Skip the cheese if you want to be extra strict.",
      why: "The wraps are tiny but protein-dense. Turkey sausage is much leaner than the bacon or pork sausage options."
    },
    menu: [
      { id: "dk1", name: "Sausage Egg & Cheese Sand", cals: 530, protein: "21g", price: "$4.29" },
      { id: "dk3", name: "Wake-Up Wrap (Turkey)", cals: 180, protein: "13g", price: "$2.09" },
      { id: "dk6", name: "Glazed Donut", cals: 240, protein: "3g", price: "$1.39" },
      { id: "dk8", name: "Munchkins (5pc)", cals: 300, protein: "4g", price: "$1.50" },
      { id: "dk9", name: "Iced Coffee (Medium)", cals: 15, protein: "0g", price: "$2.99" }
    ]
  },

  // --- 16. ARBY'S ---
  {
    id: "16",
    name: "Arby's",
    image: { uri: "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?w=800&q=80" },
    description: "We have the meats.",
    aiHack: {
      name: "Roast Beef Max",
      cals: 350,
      protein: "38g",
      orderScript: "Order a Classic Roast Beef Sandwich but remove the bun top. Dip the meat in Arby's Sauce.",
      why: "Roast beef is surprisingly lean compared to fried chicken. Ditching half the bun saves you 100 calories of pure flour."
    },
    menu: [
      { id: "ar1", name: "Classic Roast Beef", cals: 360, protein: "23g", price: "$4.29" },
      { id: "ar2", name: "Double Roast Beef", cals: 510, protein: "38g", price: "$5.79" },
      { id: "ar3", name: "Beef 'n Cheddar Classic", cals: 450, protein: "23g", price: "$5.19" },
      { id: "ar4", name: "Curly Fries (Med)", cals: 410, protein: "4g", price: "$2.69" },
      { id: "ar5", name: "Mozzarella Sticks (4pc)", cals: 440, protein: "16g", price: "$3.49" }
    ]
  },

  // --- 17. DAIRY QUEEN ---
  {
    id: "17",
    name: "Dairy Queen",
    image: { uri: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80" },
    description: "Burgers & Blizzards.",
    aiHack: {
      name: "The Mini Blizzard Treat",
      cals: 350,
      protein: "8g",
      orderScript: "Order a 'Mini' Butterfinger Blizzard. Do not get a Small.",
      why: "Satisfy the craving without destroying your week. The Mini size is 350 calories, whereas a Large is 1,200+."
    },
    menu: [
      { id: "dq1", name: "Cheeseburger", cals: 400, protein: "20g", price: "$3.29" },
      { id: "dq2", name: "Chicken Strips (4pc)", cals: 460, protein: "32g", price: "$6.19" },
      { id: "dq3", name: "Oreo Blizzard (Small)", cals: 620, protein: "12g", price: "$4.29" },
      { id: "dq4", name: "Oreo Blizzard (Mini)", cals: 380, protein: "8g", price: "$3.49" },
      { id: "dq6", name: "Cheese Curds (Regular)", cals: 500, protein: "24g", price: "$3.89" }
    ]
  },

  // --- 18. JERSEY MIKE'S (UPDATED) ---
  {
    id: "18",
    name: "Jersey Mike's",
    // Reliable Deli Sandwich
    image: { uri: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80" },
    description: "Sub sandwiches.",
    aiHack: {
      name: "Sub in a Tub",
      cals: 280,
      protein: "26g",
      orderScript: "Order the #7 Turkey Breast as a 'Sub in a Tub'. Ask for Mike's Way but easy on the oil.",
      why: "Saves you 300 calories of thick bread. You get a massive bowl of meat, cheese, and veggies."
    },
    menu: [
      { id: "jm1", name: "#7 Turkey Breast (Reg)", cals: 530, protein: "32g", price: "$8.45" },
      { id: "jm2", name: "#13 The Original Italian (Reg)", cals: 680, protein: "35g", price: "$9.45" },
      { id: "jm3", name: "#17 Famous Philly (Reg)", cals: 710, protein: "40g", price: "$9.25" },
      { id: "jm4", name: "#7 Turkey (Tub)", cals: 230, protein: "32g", price: "$8.45" },
      { id: "jm6", name: "Chips", cals: 280, protein: "2g", price: "$1.65" }
    ]
  },

  // --- 19. SONIC (UPDATED) ---
  {
    id: "19",
    name: "Sonic",
    // Reliable Drive-in Burger
    image: { uri: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80" },
    description: "America's Drive-In.",
    aiHack: {
      name: "Corn Dog Diet",
      cals: 230,
      protein: "6g",
      orderScript: "Order 2 Corn Dogs and a Diet Cherry Limeade.",
      why: "Believe it or not, a Sonic Corn Dog is only 230 calories. Two of them is a filling meal for under 500 cals."
    },
    menu: [
      { id: "sn1", name: "Sonic Cheeseburger", cals: 720, protein: "33g", price: "$4.49" },
      { id: "sn2", name: "Corn Dog", cals: 230, protein: "6g", price: "$1.49" },
      { id: "sn3", name: "Footlong Quarter Pound Coney", cals: 780, protein: "25g", price: "$4.19" },
      { id: "sn4", name: "Mozzarella Sticks (4pc)", cals: 390, protein: "15g", price: "$3.29" },
      { id: "sn5", name: "Tots (Medium)", cals: 360, protein: "3g", price: "$2.69" },
      { id: "sn7", name: "Classic Shake (Medium)", cals: 770, protein: "12g", price: "$3.99" }
    ]
  },

  // --- 20. PANERA BREAD (UPDATED) ---
  {
    id: "20",
    name: "Panera Bread",
    // Reliable Soup & Bread
    image: { uri: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80" },
    description: "Bakery and cafe.",
    aiHack: {
      name: "The 'You Pick Two' Protein Hack",
      cals: 480,
      protein: "35g",
      orderScript: "You Pick Two: Half Turkey Chili and Half Green Goddess Salad with Chicken.",
      why: "The chili is lean beef and beans (high fiber). The salad adds volume without carbs. A perfect split."
    },
    menu: [
      { id: "pb1", name: "Broccoli Cheddar Soup (Cup)", cals: 240, protein: "9g", price: "$5.79" },
      { id: "pb2", name: "Turkey Chili (Cup)", cals: 210, protein: "15g", price: "$6.29" },
      { id: "pb3", name: "Mac & Cheese (Small)", cals: 470, protein: "16g", price: "$6.99" },
      { id: "pb4", name: "Green Goddess Salad (Whole)", cals: 500, protein: "32g", price: "$10.79" },
      { id: "pb5", name: "Chipotle Chicken Avocado Melt", cals: 770, protein: "33g", price: "$10.49" }
    ]
  }
];