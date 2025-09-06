
    /*********************** Données dynamiques ************************/
    const DISHES = [
    { id: 1, category: "Petit Déjeuner",
      name: "Moussabaha", price: "5000", desc: "Purée de pois chiches et pois chiches tièdes.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 2, category: "Petit Déjeuner", name: "Foul", price: "5000", desc: "Purée de fèves et pois chiches et citron", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 3,category: "Petit Déjeuner", name: "Fateh Homos", price: "5000", desc: "Pain grillé, yaourt et pois chiches.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 4,category: "Petit Déjeuner", name: "Fatéte viande", price: "5500", desc: "Pain grillé, yaourt et pois chiches.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 5,category: "Petit Déjeuner", name: "Omelette nature", price: "3500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 6,category: "Petit Déjeuner", name: "Omelette au fromage", price: "4500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 7,category: "Petit Déjeuner", name: "Omelette aux champignons", price: "4500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 8,category: "Petit Déjeuner", name: "Omelette à la viande", price: "5500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 9,category: "Petit Déjeuner", name: "Omelette espagnole", price: "5500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 10,category: "Petit Déjeuner", name: "Labné", price: "4500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
      

      { id: 11, category: "Starters du Chef", name: "Dynamit Shrimp", price: "5000", desc: "", img: "logo.jpg", accompText: "", accomp: []},
      { id: 12,category: "Starters du Chef", name: "Cheese ball (5 pièces)", price: "4500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
      { id: 13,category: "Starters du Chef", name: "Mozzarela sticks (5 pièces)", price: "5500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
      { id: 14,category: "Starters du Chef", name: "Crevettes panées (5 pièces)", price: "5000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },

/*********************** Données dynamiques ************************
      { id: 3, category: "Plats", name: "Couscous royal", price: 9800,
        img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1200&auto=format&fit=crop",
        desc: "Semoule, légumes, agneau & merguez (part généreuse).",
        accompText: "Accompagnements au choix : semoule fine, semoule moyenne ou riz safrané.",
        accomp: [
          { id:"sem-fine", name:"Semoule fine", img:"https://images.unsplash.com/photo-1514517220038-65f59dba2e31?q=80&w=300&auto=format&fit=crop" },
          { id:"sem-mid", name:"Semoule moyenne", img:"https://images.unsplash.com/photo-1543339494-b4cd30eebdd0?q=80&w=300&auto=format&fit=crop" },
          { id:"riz-saf", name:"Riz safrané", img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=300&auto=format&fit=crop" }
        ] },
*****************************************************************************************************************************************************/

    { id: 15, category: "Manaiches",name: "Manaiche au zaatar", price: "2000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 16,category: "Manaiches", name: "Manaiche Mozzarella", price: "3000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 17,category: "Manaiches", name: "Manaiche Mozzarella et thym", price: "3500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 18, category: "Manaiches", name: "Manaiche Akawi", price: "3500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 19,category: "Manaiches", name: "Manaiche aux deux fromages", price: "3500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 20,category: "Manaiches", name: "Manaiche Mozzarella et Jambon de boeuf", price: "4000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 21,category: "Manaiches", name: "Manaiche à la viande", price: "4000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 22,category: "Manaiches", name: "Manaiche Mozzarella et viande", price: "4000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 23, category: "Manaiches", name: "Manaiche aux légumes", price: "2500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 24,category: "Manaiches", name: "Manaiche kéchéke", price: "2500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 25,category: "Manaiches", name: "Manaiche labné", price: "2000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 26,category: "Manaiches", name: "Manaiche doublex", price: "2000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
     


    { id: 27, category: "MezzeFroid", name: "Homos", price: "4500", desc: "Purée de pois chiches à la crème sésame.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 28,category: "MezzeFroid", name: "Homos orientale", price: "4500", desc: "Purée de pois chiches à la crème sésame.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 29,category: "MezzeFroid", name: "Homos pesto", price: "5000", desc: "Purée de pois chiches à la crème sésame, pesto.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 30,category: "MezzeFroid",  name: "Homos beiruti", price: "4500", desc: "Purée de pois chiches à la crème sésame, persil, épices.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 31,category: "MezzeFroid", name: "Moutabal", price: "4500", desc: "Purée d'aubergines à la crème sésame.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 32,category: "MezzeFroid", name: "Baba ghanouj", price: "4500", desc: "Purée d'aubergines à la crème sésame.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 33,category: "MezzeFroid", name: "Feuilles des vignes", price: "4500", desc: "Farcies aux riz et légumes.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 34,category: "MezzeFroid", name: "Aubergines à la mélasse de grénadine", price: "4500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 35,category: "MezzeFroid", name: "Lahmé madoua", price: "6500", desc: "Tartare de viande", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 36,category: "MezzeFroid", name: "Fraké", price: "6000", desc: "Viande crue pilée, blé concassé.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 37,category: "MezzeFroid", name: "Kibbé niyyé", price: "6000", desc: "Viande crue pilée aux épices.", img: "logo.jpg", accompText: "", accomp: [] },


    { id: 38, category: "MezzeChaud", name: "Sojok", price: "5000", desc: "Saucisses de viande de boeuf épicées.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 39,category: "MezzeChaud", name: "Sojok", price: "5000", desc: "Saucisses de viande de boeuf épicées.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 40,category: "MezzeChaud", name: "Makanik", price: "5000", desc: "Merguez épicées à l'orientale.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 41,category: "MezzeChaud", name: "Roulé au fromage(5 pièces)", price: "5000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 42,category: "MezzeChaud", name: "Fatayer Viande(5 pièces)", price: "4000", desc: "Purée d'aubergines et la crème de sésame.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 43,category: "MezzeChaud", name: "Fatayer épinards(5 pièces)", price: "4500", desc: "Saucisses de viande de boeuf épicées.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 44,category: "MezzeChaud", name: "Batata harra", price: "4000", desc: "Pomme de terre sautées aux épices.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 45,category: "MezzeChaud", name: "Kibbés frits(5 pièces)", price: "4500", desc: "Croquettes de blé concassé à la viande.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 46,category: "MezzeChaud", name: "Homos à la viande", price: "6000", desc: "Purée de pois chiches à la crème sésame et viande hachée.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 47,category: "MezzeChaud", name: "Haloum grillé", price: "6500", desc: "Fromage oriental grillé.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 48,category: "MezzeChaud", name: "Arayés viande", price: "6000", desc: "Pain libanais grillé farci à la viande.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 49,category: "MezzeChaud", name: "Falafels (5 pièces)", price: "4000", desc: "Boulettes de pois chiches et légumes.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 50, category: "Salades", name: "Taboulet", price: "5000", desc: "Iceberg, Persil, Blé concasse, Tomates, Menthe, Oignons, Huile d'olive et Citron.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 51,category: "Salades", name: "Fatouche", price: "5000", desc: "Iceberg de crudités au sumac et pain grillé.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 52,category: "Salades", name: "Salade césar", price: "5500", desc: "Iceberg, poulet, parmesan, croutons, sauce césar aux anchois.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 53,category: "Salades", name: "Salade grecque", price: "5000", desc: "Iceberg, Tomate, Poivrons, Feta, Concombres, olives noires, Sauce vinaigrette.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 54,category: "Salades", name: "Salade avocats aux crevettes", price: "6500", desc: "Iceberg, crevettes, avocats et sauce cocktail.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 56,category: "Salades", name: "Crabe salade", price: "6500", desc: "Iceberg, Concombre, Carotte, Avocat, Champignon, Mangue, Sauce Thai à l'orange.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 57,category: "Salades", name: "Salade orientale", price: "7000", desc: "Iceberg, Quinoa, Poulet grillé, Tomate cerise, Concombre, Avocat, Raisin sec, Roquette, Amendes grillées, Sauce Balsamic.", img: "", accompText: "", accomp: [] },
    { id: 58,category: "Salades", name: "Salade Thai", price: "9000", desc: "Steak viande grillé, Iceberg, Avocat, Carotte, Pomme, Tomate cerise, Sauce Thai.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 59,category: "Salades", name: "Asian salade", price: "9000", desc: "Blanc de poulet, Iceberg, Avocat, Tomate, Cerise, Concombre, Sauce Asian.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 60, category: "Spéciales Wings", name: "Ailes de poulet panées", price: "7000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 61,category: "Spéciales Wings", name: "BBQ Wings", price: "7000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 62,category: "Spéciales Wings", name: "Provencal Wings", price: "7000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 63,category: "Spéciales Wings", name: "Ailes de poulets grillées", price: "7000", desc: "", img: "logo.jpg", accompText: "Servies avec des frites", accomp: [] },

    { id: 64, category: "Riz", name: "Riz à la viande", price: "7000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    
    { id: 65, category: "Riz", name: "Riz au poulet", price: "6000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 66, category: "Pizzas", name: "Reine", price: "6500", desc: "Sauce tomate, Jambon de Boeuf, Champignons, Mozzarella, Olives noires.", img: "logo.jpg", accompText: "", accomp: []},
    { id: 67,category: "Pizzas", name: "Margarita", price: "5500", desc: "Sauce tomate, Mozzarela, Olives noires.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 68,category: "Pizzas", name: "Végétarienne", price: "6000", desc: "Sauce tomate, Champignons, Courgettes, Oignons, Poivres, Mais.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 69,category: "Pizzas", name: "La neptune", price: "6000", desc: "Sauce tomate, thon, Fromage, Capres.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 70,category: "Pizzas", name: "L'Orientale", price: "6500", desc: "Sauce tomate, Sojjok, Tomates, Mozzarela.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 71,category: "Pizzas", name: "La fermière", price: "8000", desc: "Sauce tomate, Poulet, Fromage, Olives.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 72,category: "Pizzas", name: "La crustacée", price: "5500", desc: "Sauce tomate, Crevettes, Oignons, Fromage, Olives.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 73,category: "Pizzas", name: "La 4Fromages", price: "8000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 74,category: "Pizzas", name: "Pizza au brie", price: "9000", desc: "Base crème, Figue sèche, Roquette, Brie, Mozzarela, Miel.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 75,category: "Pizzas", name: "Pizza Burata", price: "10000", desc: "Sauce tomate, Roquette, Burata.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 76,category: "Pizzas", name: "Pizza aux fruits de mer", price: "9000", desc: "Crevette, calamar, Moule, Sauce tomate, Mozzarella.", img: "logo.jpg", accompText: "", accomp: [] },


    { id: 77, category: "Pâtes", name: "Tagliatelles Contadina", price: "7000", desc: "Poulet, Crème fraiche, Champignons, Parmesan.", img: "pâte.jpg", accompText: "", accomp: []},
    { id: 78,category: "Pâtes", name: "Tagliatelles Pescatore", price: "7500", desc: "Poulet, Crème fraiche, Champignons, Parmesan.", img: "pâte.jpg", accompText: "", accomp: [] },
    { id: 79,category: "Pâtes", name: "Penne à l'arrabiata", price: "5000", desc: "Avec sauce tomate piquante, Olives noires, Basilic.", img: "pâte.jpg", accompText: "", accomp: [] },
    { id: 80,category: "Pâtes", name: "Spaghettis Pomodoro", price: "5500", desc: "Tomates fraiches, Ail, Huile d'olive.", img: "pâte.jpg", accompText: "", accomp: [] },
    { id: 81,category: "Pâtes", name: "Spaghettis Bolognaise", price: "6000", desc: "Viande de boeuf et légumes.", img: "pâte.jpg", accompText: "", accomp: [] },
    { id: 82,category: "Pâtes", name: "Lasagnes", price: "6000", desc: "", img: "pâte.jpg", accompText: "", accomp: [] },
    { id: 83,category: "Pâtes", name: "Spaghettis", price: "6000", desc: "Sauce tomate, crevettes, Gambas, Moule, Calamar.", img: "pâte.jpg", accompText: "", accomp: [] },


    { id: 84, category: "Burgers du Chef", name: "Truffle Burger", price: "7000", desc: "Viande hachée pur boeuf 130 G, Sauce Mayo à la truffe, Laitue, Cheddar.", img: "burger.jpg", accompText: "", accomp: [] },
    { id: 85,category: "Burgers du Chef", name: "Swiss Burger", price: "7000", desc: "Viande hachée pur boeuf 130G, Champignons frais, Oignons caramélisé, Fromage Swiss.", img: "burger.jpg", accompText: "", accomp: [] },
    { id: 86,category: "Burgers du Chef", name: "Smoked Turkey Burger", price: "6500", desc: "Viande hachée pur boeuf 130G, Mayonnaise, Laitue, Tomate, Dinde fumé, Cheddar.", img: "burger.jpg", accompText: "", accomp: [] },
    { id: 87,category: "Burgers du Chef", name: "Crispy Spicy Burger", price: "6500", desc: "Blanc de poulet pané, Mayonnaise épicé, Moutarde au miel, Laitue, Cheddar.", img: "burger.jpg", accompText: "", accomp: [] },
    { id: 88,category: "Burgers du Chef", name: "Chicken Mexican Burger", price: "6500", desc: "Blanc de poulet grillé, Mayonnaise, Laitue, Tomate, Avocat, Cheddar, Jalapenos.", img: "burger.jpg", accompText: "", accomp: [] },

    { id: 89, category: "Burgers à l'assiette", name: "American Cheese", price: "5000", desc: "Viande, Mayonnaise, Oeuf, Cornichons, Tomate, Oignons, Sauce Cocktail, Salade.", img: "burger.jpg", accompText: "", accomp: []},
    { id: 90,category: "Burgers à l'assiette" , name: "Burger complet", price: "5000", desc: "Viande, Mayonnaise, Oeuf, Cornichons, Tomate, Oignons, Sauce Cocktail, Salade.", img: "burger.jpg", accompText: "", accomp: [] },

    { id: 91, category: "Plats volailles", name: "1/2 Poulet Desossé", price: "7500", desc: "", img: "logo.jpg", accompText: "", accomp: [
      { id:"riz_id", name:"Riz", img:"riz.jpg" },
      { id:"frite_id", name:"Frites", img:"frite.jpg" },
      { id:"legume_id", name:"Légumes sautés", img:"legume.jpg" },
      { id:"pomme_id", name:"Pommes sautées", img:"pomme.jpg" }
    ] },
    { id: 92,category: "Plats volailles", name: "Poulet Desossé Entier", price: "14000", desc: "", img: "logo.jpg", accompText: "", accomp: [
      { id:"riz_id", name:"Riz", img:"riz.jpg" },
      { id:"frite_id", name:"Frites", img:"frite.jpg" },
      { id:"legume_id", name:"Légumes sautés", img:"legume.jpg" },
      { id:"pomme_id", name:"Pommes sautées", img:"pomme.jpg" }
    ] },
    { id: 93,category: "Plats volailles", name: "Poulet Florida", price: "7500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 94,category: "Plats volailles", name: "Poulet Mexicain", price: "7500", desc: "Blanc de poulet, Poivrons, Oignons au grill, Fromage.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 95,category: "Plats volailles", name: "Poulet Crispy", price: "7500", desc: "Escalope de poulet pané, Salade de choux, Cornichons, Sauce cocktail.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 96,category: "Plats volailles", name: "Poulet Francisco", price: "7500", desc: "Escalope de poulet, Salade de choux, Salade, Tomates, Fromage, Mayonnaise.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 97,category: "Plats volailles", name: "Poulet Fajita", price: "7500", desc: "Escalope de poulet, Salade, Sauce Avocat, Fromage.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 98, category: "Plats viandes", name: "Steak Sab", price: "7500", desc: "Emincé de Boeuf, Champignons, Mozzarela.", img: "logo.jpg", accompText: "", accomp: []  },
    { id: 99,category: "Plats viandes", name: "Steak Florida", price: "7500", desc: "Emincé de boeuf, Crème fraiche, Oignons, Cheddar.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 100,category: "Plats viandes", name: "Steak Philadelphia", price: "7500", desc: "Emincé de boeuf, Poivrons, Oignons, Tomates au grill, Fromage.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 101,category: "Plats viandes", name: "Chawarma viande", price: "7500", desc: "Persil, Oignons, Tomates, Sauce toractor.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 102,category: "Plats viandes", name: "Filet de boeuf au grill", price: "12000", desc: "Emincé de boeuf, Poivrons, Oignons, Tomates au grill, Fromage.", img: "logo.jpg", accompText: "", accomp: [
      { id:"riz_id", name:"Riz", img:"riz.jpg" },
      { id:"frite_id", name:"Frites", img:"frite.jpg" },
      { id:"legume_id", name:"Légumes sautés", img:"legume.jpg" },
      { id:"pomme_id", name:"Pommes sautées", img:"pomme.jpg" }
    ] },
    { id: 103,category: "Plats viandes", name: "Quessadillas Cheese Steak", price: "7000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 104,category: "Plats viandes", name: "Tomahauwk", price: "45000", desc: "Côte de boeuf importée, légumes sautés, Widges, Sauce champignons.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 105,category: "Plats viandes", name: "L'entrecôte", price: "40000", desc: "Entrecôte de boeuf importée, légumes sautés, Widges, Sauce aux poivres.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 106,category: "Plats viandes", name: "Lahme Fakhara", price: "9000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 107, category: "Grillades", name: "Brochette de viande", price: "8500", desc: "", img: "logo.jpg", accompText: "", accomp: []},
    { id: 108,category: "Grillades", name: "Brochette Taouk", price: "8500", desc: "Poulet mariné aux épices et citron.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 109,category: "Grillades", name: "Brochette Kafta", price: "7500", desc: "Viande hachée aux persils et oignons.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 110,category: "Grillades", name: "Brochette Mixte", price: "8500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 111,category: "Grillades", name: "1/2 Poulet au feu de bois", price: "7500" , desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 112,category: "Grillades", name: "Poulet entier au feu de bois", price: "14000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 113,category: "Grillades", name: "Poulet à la broche", price: "14000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 114, category: "Poissons et Crustacés", name: "Filet de poisson au grill", price: "12000", desc: "", img: "filet_poisson.jpg", accompText: "", accomp: [
      { id:"riz_id", name:"Riz", img:"riz.jpg" },
      { id:"frite_id", name:"Frites", img:"frite.jpg" },
      { id:"legume_id", name:"Légumes sautés", img:"legume.jpg" },
      { id:"pomme_id", name:"Pommes sautées", img:"pomme.jpg" }
    ] },
    { id: 115,category: "Poissons et Crustacés", name: "Gambas au grill", price: "12000", desc: "", img: "logo.jpg", accompText: "", accomp: [
      { id:"riz_id", name:"Riz", img:"riz.jpg" },
      { id:"frite_id", name:"Frites", img:"frite.jpg" },
      { id:"legume_id", name:"Légumes sautés", img:"legume.jpg" },
      { id:"pomme_id", name:"Pommes sautées", img:"pomme.jpg" }
    ] },

    { id: 116, category: "Sandwiches à l'assiette", name: "L'oriental", price: "5500", desc: "Poulet pané, Dinde, Fromage, Salade verte, Champignons, Cheddar, Tomates.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 117,category: "Sandwiches à l'assiette", name: "Le Florida Poulet", price: "5000", desc: "Poulet, Crème fraiche, Oignons grillés, Cheddar.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 118,category: "Sandwiches à l'assiette", name: "Le Florida Viande", price: "5000", desc: "Viande, Crème fraiche, Oignons grillés, Cheddar.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 119,category: "Sandwiches à l'assiette", name: "Le Fajita Poulet", price: "5000", desc: "Poulet, Oignons, Poivres grillés, Champignons, Fromage, Pain français.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 120,category: "Sandwiches à l'assiette", name: "Le Steak Sab", price: "5000", desc: "Viande, Champignons, Oignons grillés, Fromage.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 121,category: "Sandwiches à l'assiette", name: "Le maria poulet", price: "5000", desc: "Poulet, Oignons, Poivrons grillés, Mozzarella, Cheddar, Pain tortilla.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 122,category: "Sandwiches à l'assiette", name: "Le maria viande", price: "5000", desc: "Viande, Oignons, Poivrons grillés, Mozzarella, Cheddar, Pain tortilla.", img: "sandwinche.jpg", accompText: "", accomp: [] },
    { id: 123,category: "Sandwiches à l'assiette", name: "Le Boucher", price: "6000", desc: "Filet de boeuf, Salade, Tomates, Oeuf, Mozzarella, Dinde, Sauce cocktail et sauce avocat.", img: "sandwinche.jpg", accompText: "", accomp: [] },

    { id: 124, category: "Desserts", name: "Assiette de profitéroles (4pcs)", price: "4000", desc: "Crème patisserie à la glace, Nutella, pistache, Choco blanc.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 125,category: "Desserts", name: "Assiette à partager", price: "8000", desc: "2 pcs profitérole à la crème fraiche, 4 pcs Brownie, 4 pcs mini pain perdu, mini gauffre, nutella.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 126,category: "Desserts", name: "Brownie sticks", price: "4000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 127,category: "Desserts", name: "Croissant glacé", price: "5500", desc: "Croissant glacé, Sauce vanille, Sauce pistache, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 128,category: "Desserts", name: "Pain perdu", price: "4000", desc: "Sauce vanille, Caramel, 1 boule de glace.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 129,category: "Desserts", name: "Spéciale orientale", price: "6500", desc: "Crêpe, profitérole à la crème chantilly, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 130,category: "Desserts", name: "Fondant au chocolat", price: "5000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 131,category: "Desserts", name: "Fondant au caramel", price: "5000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 132, category: "Gauffres", name: "Gauffre aux snickers", price: "5500", desc: "Crème chantilly, Cacahuète, Caramel, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 133, category: "Pancakes", name: "Pancake gourmand", price: "6000", desc: "Crème chantilly, cacahuète, Caramel, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 134, category: "Crêpes", name: "Crêpe gourmand", price: "6000", desc: "", img: "logo.jpg", accompText: "", accomp: []},
    { id: 135,category: "Crêpes", name: "Brownie crêpe", price: "5500", desc: "Brownie, Nutella, Choco noir et blanc.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 136,category: "Crêpes", name: "New Fettucini", price: "6000", desc: "Crêpe, 3 chocos, Marshmallow, Brownie, Chantilly, Noisette, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 137,category: "Crêpes", name: "Fettucini au cacao", price: "5500", desc: "Crêpe au cacao, brownie, Chantilly, Noisette, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 138,category: "Crêpes", name: "Crêpe glacée à la pistache", price: "5500", desc: "Crêpe au cacao, Glace à la pistache, Nutella, Pistache.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 139,category: "Crêpes", name: "Crêpe aux cookies", price: "6000", desc: "crêpe, Cookies concassés, Nutella.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 140, category: "Milkshakes", name: "Classique", price: "3000", desc: "Vanille, Chocolat ou Fraise.", img: "milkshake.jpg", accompText: "", accomp: []  },
    { id: 141,category: "Milkshakes", name: "Banane", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },
    { id: 142,category: "Milkshakes", name: "Nutella", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },
    { id: 143,category: "Milkshakes", name: "Kinder", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },
    { id: 144,category: "Milkshakes", name: "Oréo", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },
    { id: 145,category: "Milkshakes", name: "Mars", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },
    { id: 146,category: "Milkshakes", name: "Bounty", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },
    { id: 147,category: "Milkshakes", name: "Protéiné", price: "3500", desc: "", img: "milkshake.jpg", accompText: "", accomp: [] },

    { id: 148, category: "Cocktails du Chef", name: "Le Pink Banana", price: "4500", desc: "Mangue, Fraise, Banane et Lait.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 149,category: "Cocktails du Chef", name: "Salade de fruits frais", price: "4000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 150,category: "Cocktails du Chef", name: "Fresh Fruits Cocktails", price: "5000", desc: "Jus de mangue, Fraise, Achta, Pistache et Miel.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 151,category: "Cocktails du Chef", name: "L’avocado", price: "5500", desc: "Avocat, Achata, Amandes, Miel et Pistaches.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 152,category: "Cocktails du Chef", name: "Le Banana", price: "4000", desc: "Banane, Lait et Miel.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 153,category: "Cocktails du Chef", name: "L’Oriental", price: "5500", desc: "Jus de fraises, Morceaux de fruits frais, Achta et Miel.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 154, category: "Mocktails", name: "Le Hot Litchi", price: "3500", desc: "Pomme verte, Litchi et Piment.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 155,category: "Mocktails", name: "Bloody Marry", price: "3500", desc: "Tomate, Piment, Poivre et Sel.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 156,category: "Mocktails", name: "Le Passion", price: "4000", desc: "Purée de passion, Fraise, Orange et Citron.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 157,category: "Mocktails", name: "Le Fresh", price: "4000", desc: "RedBull, Mangue et Passion.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 158,category: "Mocktails", name: "SunRise", price: "4000", desc: "Grenadine, Pamplemousse, Orange et Ananas.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 159,category: "Mocktails", name: "Strawberry Gum", price: "4000", desc: "Sirop de Chewing-Gum, Fraise et RedBull.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 160,category: "Mocktails", name: "Frozen Margarita", price: "4000", desc: "Orange, Citron, Grenadine et Pamplemousse.", img: "", accompText: "logo.jpg", accomp: [] },
    { id: 161,category: "Mocktails", name: "Virgin Mojito", price: "4000", desc: "Sprite, Sucre brun, Menthe fraiche, Citron et Sirop de canne.", img: "logo.jpg", accompText: "", accomp: [] },

   { id: 162, category: "Smoothies", name: "Peach on the beach", price: "4000", desc: "Jus d'orange, purée de pêche, Pamplemousse et Grenadine.", img: "logo.jpg", accompText: "", accomp: []},
   { id: 163,category: "Smoothies", name: "Virgin Pina Colada", price: "4000", desc: "Ananas, Vanille et Coco.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 164,category: "Smoothies", name: "Le Blue Hawaien", price: "4000", desc: "Jus de citron, Coco, Purée d'ananas et curacao.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 165,category: "Smoothies", name: "Le Tutti Frutti", price: "4000", desc: "Jus d'orange, Jus d'ananas, purée de Myrtilles et Fruits rouges.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 167,category: "Smoothies", name: "Le Tropical", price: "4000", desc: "Purée de mangue, Ananas, Passion et Coco.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 168,category: "Smoothies", name: "Le Exotique", price: "4000", desc: "Purée de mangue, Ananas et Passion.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 169,category: "Smoothies",  name: "Le Solo", price: "4000", desc: "Pêche, Mangue, Fraise ou Passion au choix.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 170,category: "Smoothies", name: "Funky Monkey", price: "4000", desc: "Coco, Chocolat et Banane.", img: "logo.jpg", accompText: "", accomp: [] },
   { id: 171,category: "Smoothies", name: "Summer Peach", price: "4000", desc: "Mangue, Passion et pêche.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 172, category: "Soft Drinks", name: "Coca", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 173,category: "Soft Drinks", name: "Fanta", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 174,category: "Soft Drinks", name: "Sprite", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 175,category: "Soft Drinks", name: "Vimto", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 176,category: "Soft Drinks", name: "Coca Zéro", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 177,category: "Soft Drinks", name: "Schwepps Agrume", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 178,category: "Soft Drinks", name: "Schwepps Citron", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 179,category: "Soft Drinks", name: "Pepsi", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 180,category: "Soft Drinks", name: "Pepsi Max", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 181,category: "Soft Drinks", name: "Seven Up", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 182,category: "Soft Drinks", name: "Thé glacé maison Pêche", price: "2500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 183,category: "Soft Drinks", name: "Thé glacé maison Citron", price: "2500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 184,category: "Soft Drinks", name: "Perrier", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 185,category: "Soft Drinks", name: "RedBull", price: "2000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 186,category: "Soft Drinks", name: "Eau Kirène PM", price: "1000", desc: "", img: "logo.jpg" ,accompText: "", accomp: [] },
    { id: 187,category: "Soft Drinks", name: "Eau Kirène GM", price: "1500", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 188,category: "Soft Drinks", name: "Eau Pierval PM", price: "1000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 189,category: "Soft Drinks", name: "Eau Pierval GM", price: "1000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 190,category: "Soft Drinks", name: "Eau Gazeuse", price: "2000", desc: "", img: "logo.jpg", accompText: "", accomp: [] },


    { id: 191, category: "Hot Drinks", name: "Expresso", price: "2000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 192,category: "Hot Drinks",name: "Double Expresso", price: "3000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 193,category: "Hot Drinks",name: "Café turc", price: "2500", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 194,category: "Hot Drinks",name: "Chocolat Chaud", price: "2500", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 195,category: "Hot Drinks",name: "Café Latté", price: "3000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 196,category: "Hot Drinks",name: "Moka Latté", price: "3500", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 197,category: "Hot Drinks",name: "Cappuccino", price: "3000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 198,category: "Hot Drinks",name: "Thé au choix", price: "2000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 199,category: "Hot Drinks",name: "Thé arabe", price: "2000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 200,category: "Hot Drinks",name: "Caramel Macchiato", price: "3500", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 201,category: "Hot Drinks",name: "American Coffee", price: "3000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 202,category: "Hot Drinks",name: "Nescafé", price: "2500", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 203,category: "Hot Drinks",name: "Gingembre au miel", price: "2000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 204,category: "Hot Drinks",name: "Théière (4 Tasses)", price: "4000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },
    { id: 205,category: "Hot Drinks",name: "Théière (6 Tasses)", price: "6000", desc: "", img: "hot_drink.jpg", accompText: "", accomp: [] },

    { id: 206, category: "Les Frappés", name: "Frappicino classique", price: "3000", desc: "Lait, Café, Vanille, Glaçons et Chantilly.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 207,category: "Les Frappés", name: "Ice Coffee", price: "3000", desc: "Café, Lait, Glaçons et Sirop de sucre.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 208,category: "Les Frappés", name: "Frappicino classique", price: "3000", desc: "Lait, Café, Vanille, Glaçons et Chantilly.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 209,category: "Les Frappés", name: "Moka frappé", price: "3500", desc: "Chocolat noir, Café, Lait, Glaçons et Chantilly.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 210,category: "Les Frappés", name: "Caramel frappé", price: "3500", desc: "Sucre, Caramel, Café, Lait, Glaçons et Chantilly.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 211,category: "Les Frappés", name: "Café Latté", price: "3500", desc: "", img: "", accompText: "", accomp: [] },
    { id: 212,category: "Les Frappés", name: "Hazelnut Frappé", price: "3500", desc: "Sirop d'amande, Sirop de noisettes, Lait et café.", img: "logo.jpg", accompText: "", accomp: [] },

    { id: 213, category: "Jus de Fruits Frais", name: "Orange pressé", price: "3000", desc: "", img: "jus_frais.jpg", accompText: "", accomp: []},
    { id: 214,category: "Jus de Fruits Frais", name: "Citron pressé", price: "3000", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },
    { id: 215,category: "Jus de Fruits Frais", name: "Pamplemousse pressé", price: "3000", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },
    { id: 216,category: "Jus de Fruits Frais", name: "Jus de mangue", price: "3500", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },
    { id: 217,category: "Jus de Fruits Frais", name: "Jus de Fraise", price: "3500", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },
    { id: 218,category: "Jus de Fruits Frais", name: "Citronnade à la menthe", price: "3500", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },
    { id: 219,category: "Jus de Fruits Frais", name: "Jus de Pomme", price: "3000", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },
    { id: 220,category: "Jus de Fruits Frais", name: "Jus de Carotte", price: "3000", desc: "", img: "jus_frais.jpg", accompText: "", accomp: [] },

    { id: 221, category: "Jus locaux", name: "Jus de bissap", price: "1500", desc: "Frais et naturel, fait maison.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 222,category: "Jus locaux", name: "Jus de bouye", price: "1500", desc: "Frais et naturel, fait maison.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 223,category: "Jus locaux", name: "Jus de ditakh", price: "1500", desc: "Frais et naturel, fait maison.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 224,category: "Jus locaux", name: "Jus de tamarin", price: "1500", desc: "Frais et naturel, fait maison.", img: "logo.jpg", accompText: "", accomp: [] },
    { id: 225,category: "Jus locaux", name: "Jus de gingembre", price: "1500", desc: "Frais et naturel, fait maison.", img: "logo.jpg", accompText: "", accomp: [] }
       
    ];

    /*********************** Éléments ************************/
const $ = sel => document.querySelector(sel);
const filtersEl = $('#filters');
const gridEl = $('#grid');
const overlay = $('#overlay');

// Panier
const countEl = $('#cartCount');
const drawer = $('#cartDrawer');
const cartList = $('#cartList');
const totalPriceEl = $('#totalPrice');
const closeCartBtn = $('#closeCart');
const openCartBtn = $('#openCart');
const addMoreBtn = $('#addMore');
const cancelBtn = $('#cancelOrder');
const validateBtn = $('#validateOrder');
const accompBlock = $('#accompBlock');
const accompTitle = $('#accompTitle');
const accompGrid = $('#accompGrid');

// Commandes en cours
const openOrdersBtn = $('#openOrders');
const ordersDrawer = $('#ordersDrawer');
const closeOrdersBtn = $('#closeOrders');
const ordersList = $('#ordersList');
const ordersCountEl = $('#ordersCount');
const newOrderBtn = $('#newOrderBtn');


/*********************** Utils ************************/
const formatPrice = n => `${n.toLocaleString('fr-FR')} F CFA`;
const isResumeOpen = () => (document.getElementById('popup-resume')?.style.display === 'flex');
const isCartOpen = () => drawer?.classList.contains('open');
const isOrdersOpen = () => ordersDrawer?.classList.contains('open');
const syncOverlay = () => {
  if (isCartOpen() || isOrdersOpen() || isResumeOpen()) overlay.classList.add('show');
  else overlay.classList.remove('show');
};

// (2) Remonter et fiabiliser openResume/closeResume + overlay
function openResume(){
  const popup = document.getElementById("popup-resume");
  if (!popup) return;
  popup.style.display = "flex";
  syncOverlay();
}
function closeResume(){
  const popup = document.getElementById("popup-resume");
  if (!popup) return;
  popup.style.display = "none";
  syncOverlay();
}

// URL query util
function getQueryParam(param){
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/*********************** État ************************/
// (1) Variable unique pour la table (QR) avec fallback
let numeroTable = (getQueryParam('t') || '00').trim();

// Répartir la valeur dans le HTML si présent
const tableNumberEl = document.getElementById("table-number");
if (tableNumberEl) tableNumberEl.textContent = numeroTable;
const tableInfoEl = document.getElementById("table-info");
if (tableInfoEl) tableInfoEl.textContent = "Table N° " + numeroTable;

// cart item: {id, name, unitPrice, qty, hasAccomp, accompChoice:{id,name,tag}|null, accompOptions:[], comment:'', commentOpen?:bool}
let cart = [];
let selectedCartIndex = null;
let activeOrders = []; // {id, table, items[], total, statusIndex, steps[], timer}

/*********************** Ouverture/Fermeture panneaux ************************/
function openCart(){ drawer.classList.add('open'); syncOverlay(); }
function closeCart(){ drawer.classList.remove('open'); selectedCartIndex=null; accompBlock.style.display='none'; syncOverlay(); }
function openOrders(){ ordersDrawer.classList.add('open'); syncOverlay(); }
function closeOrders(){ ordersDrawer.classList.remove('open'); syncOverlay(); }

overlay.addEventListener('click', ()=>{ closeCart(); closeOrders(); closeResume(); });
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ closeCart(); closeOrders(); closeResume(); }});

closeCartBtn?.addEventListener('click', closeCart);
openCartBtn?.addEventListener('click', openCart);
closeOrdersBtn?.addEventListener('click', closeOrders);
openOrdersBtn?.addEventListener('click', openOrders);
newOrderBtn?.addEventListener('click', ()=>{ closeOrders(); window.scrollTo({top:0, behavior:'smooth'}); });

/*********************** Filtres ************************/
function buildFilters(){
  const cats = ['Tous', ...Array.from(new Set(DISHES.map(d=>d.category)))];
  filtersEl.innerHTML='';
  cats.forEach(cat=>{
    const b = document.createElement('button');
    b.className = 'filter-btn' + (cat===activeCategory?' active':'');
    b.textContent = cat;
    b.addEventListener('click', ()=>{ activeCategory=cat; buildFilters(); renderGrid(); });
    filtersEl.appendChild(b);
  });
}
let activeCategory = 'Tous';

/*********************** Grille de plats ************************/
function renderGrid(){
  gridEl.innerHTML='';
  const list = activeCategory==='Tous'? DISHES : DISHES.filter(d=>d.category===activeCategory);
  list.forEach(d=>{
    const card = document.createElement('article');
    card.className='card';
    card.innerHTML = `
      <img src="${d.img}" alt="${d.name}"/>
      <div class="card-body">
        <div class="title">${d.name}</div>
        <p class="desc">${d.desc}</p>
        ${d.accompText ? `<p class="accomp-hint">${d.accompText}</p>` : ''}
        <div class="price">${formatPrice(d.price)}</div>
        <button class="add" aria-label="Ajouter ${d.name} au panier">
          <span>+ Ajouter au panier</span>
        </button>
      </div>`;
    card.querySelector('.add').addEventListener('click', ()=> addToCart(d));
    gridEl.appendChild(card);
  });
}

/*********************** Panier ************************/
// (4) UX: n’ouvre le panier automatiquement que si l’accompagnement est requis
function addToCart(dish){
  const needsAccomp = Array.isArray(dish.accomp) && dish.accomp.length>0;
  const idx = cart.findIndex(it => it.id===dish.id && !it.hasAccomp);
  if(idx>-1 && !needsAccomp){
    cart[idx].qty += 1;
  }else{
    cart.push({
      id:dish.id, name:dish.name, unitPrice:dish.price, qty:1,
      hasAccomp: needsAccomp,
      accompChoice:null,
      accompOptions: dish.accomp || [],
      comment: '',
      commentOpen: false
    });
  }
  updateCartUI();
  // Ouvrir seulement si besoin d’un choix d’accompagnement
  if(needsAccomp){
    openCart();
    // Sélectionner la dernière ligne ajoutée pour forcer l’affichage du sélecteur
    selectItemForAccomp(cart.length - 1);
  }
}

function removeAt(i){ cart.splice(i,1); updateCartUI(); }
function inc(i){ cart[i].qty += 1; updateCartUI(); }
function dec(i){ cart[i].qty = Math.max(1, cart[i].qty - 1); updateCartUI(); }

function selectItemForAccomp(i){
  selectedCartIndex = i;
  const item = cart[i];
  if(item.hasAccomp && item.accompOptions.length){
    accompBlock.style.display='block';
    accompTitle.innerHTML = '🍽️ Accompagnements à choisir <span class="accomp-sub">(cliquez une image pour sélectionner – 1 seul)</span>';
    accompGrid.innerHTML='';
    item.accompOptions.forEach(opt=>{
      const card = document.createElement('div');
      card.className='accomp-card' + (item.accompChoice?.id===opt.id ? ' active':'');
      card.title = opt.name;
      card.dataset.tag = opt.name; // identifiant développeur
      card.innerHTML = `<img src="${opt.img}" alt="${opt.name}"><div class="dev-tag">${opt.name}</div>`;
      card.addEventListener('click', ()=>{
        item.accompChoice = {id:opt.id, name:opt.name, tag:opt.name};
        selectItemForAccomp(i);
        updateCartUI(false); // pas de rebuild pour éviter flicker
      });
      accompGrid.appendChild(card);
    });
  }else{
    accompBlock.style.display='none';
  }
}

function updateCartUI(rebuild=true){
  // Compteur
  const count = cart.reduce((s,it)=>s+it.qty,0);
  countEl.textContent = count;

  // (5) Avant de rebuild, persister les commentaires et l’état « ouvert » des éditeurs
  if(rebuild){
    const currentRows = cartList.querySelectorAll('.cart-row');
    currentRows.forEach((row, idx)=>{
      const ta = row.querySelector('.comment-input');
      if (ta && cart[idx]) cart[idx].comment = ta.value;
      const opened = row.querySelector('.comment-edit')?.classList.contains('open');
      if (typeof opened === 'boolean' && cart[idx]) cart[idx].commentOpen = opened;
    });

    cartList.innerHTML='';
    cart.forEach((it,i)=>{
      const row = document.createElement('div');
      row.className='cart-row';
      row.innerHTML = `
        <div class="row-main">
          <div class="row-title">${it.name}</div>
          <div class="row-meta">${it.accompChoice? 'Accompagnement : '+it.accompChoice.tag : (it.hasAccomp? 'Accompagnement : à choisir 🍚🧅🥔🥦🥬' : 'Sans accompagnement')}</div>

          <div class="comment-edit ${it.commentOpen ? 'open':''}">
            <button class="comment-toggle" data-act="toggleComment">📝 Commentaire</button>
            <textarea class="comment-input" placeholder="Précision pour ce plat...">${it.comment || ''}</textarea>
          </div>

          <div class="qty">
            <button aria-label="Diminuer" data-act="dec">−</button>
            <div class="count">${it.qty}</div>
            <button aria-label="Augmenter" data-act="inc">+</button>
            <button class="remove" data-act="rm">Retirer</button>
          </div>
        </div>
        <div class="row-actions">
          <div class="price-tag">${formatPrice(it.unitPrice * it.qty)}</div>
        </div>`;

      // listeners quantités/suppression
      row.querySelector('[data-act="dec"]').addEventListener('click', (e)=>{ e.stopPropagation(); dec(i); });
      row.querySelector('[data-act="inc"]').addEventListener('click', (e)=>{ e.stopPropagation(); inc(i); });
      row.querySelector('[data-act="rm"]').addEventListener('click', (e)=>{ e.stopPropagation(); removeAt(i); });

      // commentaire par plat (préserver l’état ouvert/fermé)
      row.querySelector('[data-act="toggleComment"]').addEventListener('click', (e)=>{
        e.stopPropagation();
        const ed = row.querySelector('.comment-edit');
        ed.classList.toggle('open');
        cart[i].commentOpen = ed.classList.contains('open');
        row.querySelector('.comment-input').focus();
      });
      row.querySelector('.comment-input').addEventListener('input', (e)=>{
        cart[i].comment = e.target.value;
      });

      // clic ligne → ouvrir sélecteur d’accompagnements (UX conservée)
      row.addEventListener('click', (e)=>{
        if(e.target.closest('button') || e.target.tagName==='TEXTAREA') return;
        selectItemForAccomp(i);
      });

      cartList.appendChild(row);
    });
  }

  // Total
  const total = cart.reduce((s,it)=> s + it.unitPrice * it.qty, 0);
  totalPriceEl.textContent = formatPrice(total);

  // Sélecteur d’accomp pour l’élément sélectionné
  if(selectedCartIndex!==null){ selectItemForAccomp(selectedCartIndex); }
}

// Actions footer
addMoreBtn?.addEventListener('click', ()=>{ closeCart(); });

// (6) Annulations clarifiées :
// - Bouton du panier = vider le panier (comportement immédiat)
// - Annuler dans le résumé (popup) = juste fermer le résumé et revenir au panier (ne pas vider)
cancelBtn?.addEventListener('click', ()=>{ cart=[]; updateCartUI(); closeCart(); });

validateBtn?.addEventListener('click', ()=>{
  if(cart.length===0){ alert('Votre panier est vide.'); return; }

  // Construire le résumé complet
  const detailsEl = document.getElementById("resume-details");
  detailsEl.innerHTML = '';
  let total = 0;

  cart.forEach(item=>{
    const sub = item.unitPrice * item.qty;
    total += sub;
    const line = document.createElement('div');
    line.className='resume-line';
    line.innerHTML = `
      <div><b>${item.name}</b> — ${formatPrice(item.unitPrice)} x ${item.qty} = <b>${formatPrice(sub)}</b></div>
      <div class="resume-meta">
        Accompagnement : ${item.accompChoice?.tag || 'Aucun'}<br>
        Commentaire : ${item.comment?.trim() || 'Aucun'}
      </div>`;
    detailsEl.appendChild(line);
  });

  const totalLine = document.createElement('div');
  totalLine.style="padding-top:10px;font-weight:800;text-align:right";
  totalLine.textContent = `Total : ${formatPrice(total)}`;
  detailsEl.appendChild(totalLine);

  const tn = document.getElementById("table-number");
  if (tn) tn.innerText = numeroTable;

  openResume();
  closeCart(); // ferme le panier pour laisser place au résumé
});

// Annuler dans le popup résumé
function cancelCommande() {
  closeResume();            // revenir au panier
  openCart();               // garder le panier pour corrections
}

/*********************** CONFIRMATION COMMANDE ************************/
async function confirmCommande() {
  const commande = {
    table_numero: numeroTable,
    items: cart.map(item => ({
      plat_id: item.id,
      plat_nom: item.name,
      quantite: item.qty,
      prix_unitaire: item.unitPrice,
      prix_total: item.unitPrice * item.qty,
      accompagnements: item.accompChoice ? item.accompChoice.name : null,
      commentaire: item.comment || ""
    }))
  };

  console.log("📦 Envoi commande :", commande);

  try {
    const res = await fetch("http://192.168.54.202:3000/confirmCommande", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(commande)
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("❌ Erreur HTTP :", res.status, errText);
      alert("❌ Erreur serveur lors de la confirmation !");
      return;
    }

    const data = await res.json();
    if (data.success) {
      alert("✅ Commande confirmée !");

      // Créer un objet complet pour le suivi
      const orderForTracking = {
        id: data.orderId || Date.now(), // ID renvoyé par serveur ou timestamp
        table: commande.table_numero,
        items: commande.items.map(it => ({
          name: it.plat_nom,
          qty: it.quantite,
          accomp: it.accompagnements,
          comment: it.commentaire
        })),
        total: commande.items.reduce((sum, it) => sum + it.prix_total, 0),
        steps: ["En attente", "En préparation", "Prête", "Servie"],
        statusIndex: 0,
        timer: null
      };

      activeOrders.push(orderForTracking);

      // Mettre à jour le badge, panel et ouvrir le popup
      updateOrdersBadge();
      renderOrdersPanel();
      openOrders();

      // ✅ Lancer uniquement le suivi réel (pas la simulation)
      startProgressPolling(commande.table_numero, orderForTracking.id);

      // Vider panier et mettre à jour UI
      cart = [];
      updateCartUI();

      // Bloquer rechargement si commandes actives
      window.onbeforeunload = activeOrders.length
        ? (e) => {
            e.preventDefault();
            e.returnValue = "Des commandes sont en cours.";
            return "Des commandes sont en cours.";
          }
        : null;

      closeResume();
    } else {
      alert("❌ Erreur serveur : " + (data.error || "inconnue"));
    }
  } catch (err) {
    console.error("❌ Erreur réseau confirmCommande :", err);
    alert("❌ Erreur réseau : impossible de contacter le serveur.");
  }
}

// --- Gestion anneau SVG ---
function initRing(el) {
  if (!el || el._circumference) return el;
  const r = parseFloat(el.getAttribute('r')) || 52;
  const C = 2 * Math.PI * r;
  el._circumference = C;
  el.style.strokeDasharray = `${C}`;
  el.style.strokeDashoffset = `${C}`; // 0% (vide)
  return el;
}

function setRingProgress(el, percent01) {
  if (!el) return;
  initRing(el);
  const p = Math.max(0, Math.min(1, percent01));
  const offset = el._circumference * (1 - p);
  el.style.strokeDashoffset = `${offset}`;
}

// --- Animation continue pendant PREPARING ---
const progressAnim = new Map(); // orderId -> {percent, timer}

function updateProgressByStatus(orderId, status) {
  const ringOrder = document.getElementById(`ring-order-${orderId}`);
  const ringMain  = document.getElementById('progress-ring');
  [ringOrder, ringMain].forEach(initRing);

  const state = progressAnim.get(orderId) || { percent: 0, timer: null };
  const stop = () => { if (state.timer) { clearInterval(state.timer); state.timer = null; } };

  // helpers pour setter simultanément les 2 anneaux (carte + popup central si visible)
  const setBoth = (p) => {
    state.percent = p;
    setRingProgress(ringOrder, p);
    setRingProgress(ringMain,  p);
  };

  // Nettoie style danger si besoin
  [ringOrder, ringMain].forEach(el => el && el.classList.remove('is-danger'));

  if (status === 'RECEIVED') {
    // Snap à 15% mini
    stop();
    setBoth(Math.max(state.percent, 0.15));
  } 
  else if (status === 'PREPARING') {
    // Démarre une progression linaire continue jusqu'à 95%
    if (state.percent < 0.35) 
      setBoth(0.35); // on démarre au tiers
    if (!state.timer) {
      state.timer = setInterval(() => {
        const next = Math.min(0.75, (state.percent + 0.002)); // +0.5% toutes 300ms ≈ 2.5%/s
        setBoth(next);
        //[ringOrder, ringMain].forEach(el => el && el.classList.add('is-preparation'));
        if (next >= 0.75) { /* on reste à 95% jusqu'au prochain statut */ }
      }, 800);
    }
  } 
  else if (status === 'COMPLETED') {
    // Fin à 100%
    stop();
    setBoth(1);
     [ringOrder, ringMain].forEach(el => el && el.classList.add('is-done'));
  } 
  else if (status === 'OUT_OF_STOCK') {
    // Fin à 100% mais en rouge
    stop();
    setBoth(1);
    [ringOrder, ringMain].forEach(el => el && el.classList.add('is-danger'));
  }

  progressAnim.set(orderId, state);
}

// Exemple d’intégration (à mettre après la confirmation dans le Menu)
const API_BASE = "http://192.168.54.202:3000"; // même host que dans le dashboard

function startProgressPolling(numeroTable, orderId) {
  const textEl = document.getElementById(`order-${orderId}-text`) || document.getElementById('progress-text');
  const msgEl = document.getElementById('message');

  // (Optionnel) montrer la barre centrale si tu veux
  const progressWrap = document.getElementById('progress');
  if (progressWrap) progressWrap.style.display = 'block';

  // init anneaux à 0
  initRing(document.getElementById('progress-ring'));
  initRing(document.getElementById(`ring-order-${orderId}`));

  const int = setInterval(async () => {
    try {
      const r = await fetch(`${API_BASE}/order-status?table=${encodeURIComponent(numeroTable)}`);
      if (!r.ok) return;
      const data = await r.json();
      if (data.empty) return;

      // Texte au centre
      if (textEl) {
        textEl.textContent = ({
          RECEIVED: 'Commande reçue',
          PREPARING: 'En préparation',
          COMPLETED: 'Commande prête',
          OUT_OF_STOCK: 'Commande indisponible, veuillez commander autre chose.'
        })[data.status] || '—';
      }
      if (msgEl) msgEl.textContent = data.message || '';

      // 🔁 Animation de l’anneau
      updateProgressByStatus(orderId, data.status);
      checkOrderForHistory(orderId, data.status);

      if (data.status === 'COMPLETED' || data.status === 'OUT_OF_STOCK') {
        clearInterval(int);
      }
    } catch (e) {
      console.error("❌ Erreur polling :", e);
    }
  }, 4000);
}

// --- Variables globales pour l'historique ---
const historyOrders = []; // commandes prêtes
const historyCountEl = document.getElementById('historyCount');

// --- Création du popup ---
let historyPopup = document.getElementById('history-popup');
if (!historyPopup) {
  historyPopup = document.createElement('div');
  historyPopup.id = 'history-popup';
  historyPopup.className = 'popup';
  historyPopup.innerHTML = `
    <div class="popup-content">
      <div class="popup-header">
        <h3>Historique des commandes prêtes</h3>
        <button class="close-btn" onclick="closeHistoryPopup()">Fermer</button>
      </div>
      <div id="history-list"></div>
      <div style="margin-top:10px; font-weight:bold;">Total à payer : <span id="history-total">0</span> FCFA</div>
    </div>
  `;
  document.body.appendChild(historyPopup);
}

// --- Ouvrir / fermer le popup ---
function openHistoryPopup() {
  console.log("Ouverture popup historique"); // pour debug
  historyPopup.style.display = 'flex';
  renderHistory(); // actualise le contenu
}
function closeHistoryPopup() {
  historyPopup.style.display = 'none';
}

// --- Ajouter commande prête à l'historique ---
function addToHistory(order) {
  // On ajoute seulement si status COMPLETED
  if (order && order.status === 'COMPLETED') {
    historyOrders.push(order);
    updateHistoryCount();
  }
}

// --- Mise à jour du compteur dans l'icône ---
function updateHistoryCount() {
  historyCountEl.textContent = historyOrders.length;
}

// --- Rendu du popup ---
function renderHistory() {
  const listEl = document.getElementById('history-list');
  const totalEl = document.getElementById('history-total');
  listEl.innerHTML = '';

  let total = 0;

  historyOrders.forEach(order => {
    const orderHTML = document.createElement('div');
    orderHTML.style.marginBottom = '10px';
    orderHTML.innerHTML = `
      <div>Commande #${order.id} — Table ${order.table}</div>
      <div>${order.items.map(it => `• ${it.name} x${it.qty}${it.accomp ? ` — ${it.accomp}` : ''}${it.comment ? ` — « ${it.comment} »` : ''}`).join('<br>')}</div>
      <div>Total commande : ${order.total.toFixed(2)} FCFA</div>
    `;
    listEl.appendChild(orderHTML);
    total += order.total;
  });

  totalEl.textContent = total.toFixed(2);
}

// --- Intégration dans confirmCommande / suivi ---
function checkOrderForHistory(orderId, status) {
  if (status === 'COMPLETED') {
    const order = activeOrders.find(o => o.id === orderId);
    if (order) {
      // Marque le statut pour que addToHistory fonctionne correctement
      order.status = 'COMPLETED';
      // Ajoute seulement si ce n’est pas déjà dans l’historique
      if (!historyOrders.some(o => o.id === order.id)) {
        addToHistory(order);
      }
    }
  }
}

// --- Ajouter écouteur icône historique ---
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('openHistory').addEventListener('click', openHistoryPopup);
});


/*********************** SUIVI COMMANDES ************************/

function updateOrdersBadge() {
  ordersCountEl.textContent = activeOrders.length;
}

function renderOrdersPanel() {
  ordersList.innerHTML = '';
  activeOrders.forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card';

    card.innerHTML = `
  <div class="order-head">
    <div>#${order.id}</div>
    <div>Table ${order.table}</div>
  </div>
  <div class="order-sub">Total : ${formatPrice(order.total)}</div>

  <div class="circle">
    <svg class="progress-ring" viewBox="0 0 120 120" aria-hidden="true">
      <circle class="ring-bg" cx="60" cy="60" r="52"></circle>
      <circle class="ring-fg" id="ring-order-${order.id}" cx="60" cy="60" r="52"></circle>
    </svg>
    <div class="circle-text" id="order-${order.id}-text">${order.steps[order.statusIndex]}</div>
  </div>
  <div class="order-items">
    ${order.items.map(it => 
      `• ${it.name} x${it.qty} — ${it.accomp ? `Accomp : ${it.accomp}` : ''}${it.comment ? ` — Commentaire « ${it.comment} »` : ''}`
    ).join('<br>')}
  </div>
`;
    ordersList.appendChild(card);
    const ringEl = card.querySelector(`#ring-order-${order.id}`);
    initRing(ringEl);
    setRingProgress(ringEl, 0); // départ à 0%

  });
}



/*********************** Init ************************/
function buildInitial(){
  buildFilters();
  renderGrid();
  updateCartUI();
}
buildInitial();

// Expose global functions si utilisées par tes boutons du résumé
window.cancelCommande = cancelCommande;
window.confirmCommande = confirmCommande;


