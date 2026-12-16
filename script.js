const catalog = {
  "Мужские": [
    {"brand": "Giorgio Armani", "name": "Acqua di Giò", "family": "fresh", "notes": "Верхние: лимон, бергамот, нероли, мандарин. Средние: жасмин, розмарин, фиалка, кедр. Базовые: пачули, мускус, амбра, дубовый мох."},
    {"brand": "Azzaro", "name": "Pour Homme", "family": "woody", "notes": "Верхние: лаванда, ананас, бергамот, лимон. Средние: жасмин, гвоздика, сандал, кедр. Базовые: кожа, мускус, бобы тонка, амбра."},
    {"brand": "BVLGARI", "name": "Aqva Pour Homme", "family": "fresh", "notes": "Верхние: мандарин, петитгрейн, апельсин. Средние: водные ноты, лаванда, бальзам. Базовые: мускус, пачули, древесные ноты."},
    {"brand": "BVLGARI", "name": "Aqva Pour Homme Marine", "family": "fresh", "notes": "Верхние: грейпфрут, бергамот, нероли. Средние: морской бриз, розмарин, жасмин. Базовые: кедр, мускус, амбра."},
    {"brand": "BVLGARI", "name": "Tygar", "family": "woody", "notes": "Верхние: грейпфрут, кедр. Средние: пачули, амбра. Базовые: мускус, древесные ноты."},
    {"brand": "BVLGARI", "name": "For Men", "family": "woody", "notes": "Верхние: бергамот, лаванда. Средние: жасмин, кедр. Базовые: мускус, амбра."},
    {"brand": "Chanel", "name": "Allure Homme Sport", "family": "fresh", "notes": "Верхние: апельсин, морской бриз, перец. Средние: нероли, кедр, жасмин. Базовые: мускус, ветивер, бобы тонка."},
    {"brand": "Chanel", "name": "Blue de Chanel", "family": "woody", "notes": "Верхние: грейпфрут, лимон, мята, розовый перец. Средние: имбирь, мускатный орех, жасмин. Базовые: кедр, сандал, ладан, амбра."},
    {"brand": "Chanel", "name": "Egoiste", "family": "amber", "notes": "Верхние: мандарин, кориандр. Средние: роза, жасмин, дамасская роза. Базовые: сандал, амбра, ваниль, кедр."},
    {"brand": "Hugo Boss", "name": "Bottled Intense", "family": "amber", "notes": "Верхние: яблоко, кориандр, бергамот. Средние: корица, кашемировое дерево. Базовые: ваниль, бобы тонка, олибанум."},
    {"brand": "Hugo Boss", "name": "The Scent Intense", "family": "leather", "notes": "Верхние: маракуйя, бергамот. Средние: кожа, имбирь. Базовые: мускус, бобы тонка."},
    {"brand": "Hugo Boss", "name": "For Men", "family": "woody", "notes": "Верхние: яблоко, бергамот, мята. Средние: гвоздика, лаванда, корица. Базовые: сандал, оливковое дерево, мускус."},
    {"brand": "Hermès", "name": "Terre d'Hermès", "family": "woody", "notes": "Верхние: апельсин, грейпфрут. Средние: перец, флёрдоранж. Базовые: ветивер, кедр, пачули, бензоин."},
    {"brand": "Lacoste", "name": "Blanc (White)", "family": "fresh", "notes": "Верхние: мандарин, кардамон, бергамот. Средние: жасмин, имбирь. Базовые: кедр, мускус, ваниль."},
    {"brand": "Paco Rabanne", "name": "1 Million", "family": "amber", "notes": "Верхние: мандарин, грейпфрут, мята. Средние: корица, роза, специи. Базовые: кожа, пачули, амбра."},
    {"brand": "Paco Rabanne", "name": "Invictus", "family": "fresh", "notes": "Верхние: грейпфрут, морской бриз, мандарин. Средние: лавр, жасмин, амбра. Базовые: пачули, дубовый мох, гуаяк."},
    {"brand": "Paco Rabanne", "name": "Black XS", "family": "amber", "notes": "Верхние: лимон, тамаринд. Средние: корица, пачули. Базовые: кедр, мускус, ваниль."},
    {"brand": "Shaikh", "name": "70", "family": "amber", "notes": "Верхние: бергамот, шалфей мускатный, апельсин, лимон. Средние: жасмин, ландыш. Базовые: кедр, мускус, ветивер, сандал, пачули."},
    {"brand": "Shaikh", "name": "77", "family": "leather", "notes": "Верхние: лаванда, бергамот, лимон, базилик. Средние: яблоко, корица, гвоздика, герань. Базовые: мускус, пачули, дубовый мох, кедр, ваниль, лабданум."},
    {"brand": "Trussardi", "name": "My Land", "family": "leather", "notes": "Верхние: бергамот, лаванда. Средние: кедр, мускатный орех. Базовые: кожа, амбра, ветивер."},
    {"brand": "Trussardi", "name": "Uomo", "family": "leather", "notes": "Верхние: лимон, бергамот, можжевельник. Средние: жасмин, кедр. Базовые: кожа, мускус, амбра."},
    {"brand": "Versace", "name": "Eros", "family": "fresh", "notes": "Верхние: мята, зелёное яблоко, лимон. Средние: бобы тонка, амброксан, жасмин. Базовые: ваниль, ветивер, кедр, мускус."},
    {"brand": "Versace", "name": "fresh", "family": "fresh", "notes": "Верхние: лимон, нероли. Средние: жасмин, лаванда. Базовые: мускус, кедр."},
    {"brand": "Dior", "name": "Homme Sport", "family": "fresh", "notes": "Верхние: апельсин, грейпфрут, перец. Средние: жасмин, имбирь. Базовые: кедр, мускус, амбра."},
    {"brand": "Dior", "name": "Sauvage", "family": "fresh", "notes": "Верхние: калабрийский бергамот, перец. Средние: лаванда, розовый перец, ветивер. Базовые: амброксан, кедр, лабданум."},
    {"brand": "Dior", "name": "Fahrenheit", "family": "leather", "notes": "Верхние: мандарин, боярышник, фиалка. Средние: фиалковый лист, мускатный орех, кедр. Базовые: кожа, бензоин, мускус."},
    {"brand": "Carolina Herrera", "name": "212 VIP", "family": "amber", "notes": "Верхние: грейпфрут, абсент, мята. Средние: мускатный орех, амбра, жасмин. Базовые: кедр, пачули, мускус."},
    {"brand": "Kenzo", "name": "For men", "family": "fresh", "notes": "Верхние: бергамот, лаванда, мята. Средние: жасмин, кедр, шалфей. Базовые: мускус, ветивер, амбра."},
    {"brand": "Creed", "name": "Creed Aventus", "family": "fruity", "notes": "Верхние: ананас, бергамот, чёрная смородина, яблоко. Средние: берёза, пачули, жасмин, роза. Базовые: мускус, дубовый мох, амбра, ваниль."},
    {"brand": "Antonio Banderas", "name": "Blue Seduction", "family": "fresh", "notes": "Верхние: грейпфрут, мята, лаванда. Средние: жасмин, мускатный орех, кедр. Базовые: амбра, мускус, дубовый мох."},
    {"brand": "Givenchy", "name": "Pour Homme Blue Label", "family": "woody", "notes": "Верхние: грейпфрут, бергамот. Средние: давана, кардамон, чёрный перец. Базовые: кедр, ветивер, олибанум (ладан)."}
  ],
  "Женские": [
    {"brand": "Parade of Stars", "name": "1001 Nights Sharazad", "family": "amber", "notes": "Верхние: бергамот, персик, чёрная смородина. Средние: малина, пион, роза. Базовые: ваниль, пралине."},
    {"brand": "Al Rehab", "name": "AI Rehab Dalal", "family": "gourmand", "notes": "Ваниль, карамель, сандал, амбра."},
    {"brand": "Al Rehab", "name": "AI Rehab Soft", "family": "floral", "notes": "Мускус, пудровые ноты, ваниль."},
    {"brand": "Al Rehab", "name": "Choco Musk", "family": "gourmand", "notes": "Шоколад, ваниль, мускус, специи."},
    {"brand": "DKNY", "name": "Be Delicious", "family": "fruity", "notes": "Яблоко, грейпфрут, огурeц, магнолия, тубероза, сандал, амбра."},
    {"brand": "Alexandre.J", "name": "Black Muscs", "family": "floral", "notes": "Верхние: чёрный перец. Средние: ирис, мускус. Базовые: амбра, пачули, ваниль."},
    {"brand": "Attar Collection", "name": "Hayati", "family": "amber", "notes": "Верхние: шафран, роза. Средние: уд, амбра. Базовые: мускус, сандал."},
    {"brand": "Burberry", "name": "Weekends", "family": "floral", "notes": "Верхние: мандарин, апельсин. Средние: жасмин, роза. Базовые: мускус, сандал."},
    {"brand": "Britney Spears", "name": "Midnight Fantasy", "family": "fruity", "notes": "Верхние: вишня, слива. Средние: роза, фрезия. Базовые: мускус, ваниль, сандал."},
    {"brand": "Carolina Herrera", "name": "Good Girl", "family": "gourmand", "notes": "Верхние: миндаль, кофе. Средние: жасмин, тубероза. Базовые: какао, бобы тонка, сандал."},
    {"brand": "Carolina Herrera", "name": "212 VIP Rose", "family": "floral", "notes": "Верхние: шампанское, розовый перец. Средние: роза, пион. Базовые: мускус, ваниль, амбра."},
    {"brand": "Chanel", "name": "Chance Fresh", "family": "fresh", "notes": "Верхние: лимон, жасмин. Средние: ананас, розовый перец. Базовые: мускус, пачули, ветивер."},
    {"brand": "Chanel", "name": "Coco Mademoiselle", "family": "floral", "notes": "Верхние: апельсин, бергамот. Средние: роза, жасмин. Базовые: пачули, ветивер, мускус."},
    {"brand": "Chanel", "name": "Tender", "family": "floral", "notes": "Верхние: мандарин. Средние: роза, жасмин. Базовые: мускус, ирис, кедр."},
    {"brand": "Christian Richard", "name": "White Chocolate", "family": "gourmand", "notes": "Верхние: кокос, ваниль. Средние: шоколад, пралине. Базовые: мускус, сандал."},
    {"brand": "Escada", "name": "Cherry", "family": "fruity", "notes": "Верхние: вишня, мандарин. Средние: жасмин, гардения. Базовые: ваниль, мускус."},
    {"brand": "Escada", "name": "Sexy Graffiti", "family": "fruity", "notes": "Верхние: малина, личи. Средние: роза, пион. Базовые: мускус, ваниль."},
    {"brand": "Escada", "name": "Moon Sparkle", "family": "fruity", "notes": "Верхние: мандарин, груша. Средние: жасмин, фрезия. Базовые: мускус, кедр."},
    {"brand": "Lanvin", "name": "Éclat d'Arpège", "family": "floral", "notes": "Верхние: лимон, зелёный чай. Средние: пион, жасмин. Базовые: мускус, кедр."},
    {"brand": "D&G", "name": "L'Impératrice 3", "family": "fruity", "notes": "Верхние: арбуз, мандарин. Средние: жасмин, роза. Базовые: мускус, ваниль."},
    {"brand": "Givenchy", "name": "Ange ou Démon", "family": "floral", "notes": "Верхние: мандарин, шафран. Средние: жасмин, лилия. Базовые: пачули, мускус, амбра."},
    {"brand": "Giorgio Armani", "name": "Si", "family": "floral", "notes": "Верхние: чёрная смородина, гвоздика. Средние: роза, жасмин. Базовые: пачули, мускус, ваниль."},
    {"brand": "Giorgio Armani", "name": "my way", "family": "floral", "notes": "Верхние: бергамот, апельсин. Средние: жасмин, тубероза. Базовые: мускус, кедр, ваниль."},
    {"brand": "Gucci", "name": "Flora", "family": "floral", "notes": "Верхние: пион, мандарин. Средние: роза, османтус. Базовые: сандал, мускус."},
    {"brand": "Kenzo", "name": "Pour Femme", "family": "floral", "notes": "Верхние: мандарин, лимон. Средние: жасмин, роза. Базовые: мускус, ваниль, кедр."},
    {"brand": "Paco Rabanne", "name": "Lady Million", "family": "floral", "notes": "Верхние: малина, нероли. Средние: жасмин, гардения. Базовые: пачули, мускус, амбра."},
    {"brand": "Lacoste", "name": "Pour Femme", "family": "floral", "notes": "Верхние: мандарин, грейпфрут. Средние: жасмин, роза. Базовые: мускус, кедр, амбра."},
    {"brand": "Miss Dior", "name": "Cherie Blooming", "family": "floral", "notes": "Верхние: апельсин, мандарин. Средние: пион, жасмин. Базовые: мускус, пачули."},
    {"brand": "Miss Dior", "name": "Cherry", "family": "fruity", "notes": "Верхние: вишня, мандарин. Средние: роза, жасмин. Базовые: мускус, ваниль."},
    {"brand": "Miss Dior", "name": "J'adore", "family": "floral", "notes": "Верхние: груша, дыня. Средние: жасмин, роза, иланг-иланг. Базовые: мускус, кедр, ваниль."},
    {"brand": "Montale", "name": "Chocolate", "family": "gourmand", "notes": "Верхние: шоколад. Средние: ваниль, кофе. Базовые: мускус, сандал."},
    {"brand": "Montale", "name": "Mukhallat", "family": "amber", "notes": "Верхние: роза, уд. Средние: специи, амбра. Базовые: мускус, сандал."},
    {"brand": "Montale", "name": "Roses Musk", "family": "floral", "notes": "Верхние: роза. Средние: мускус. Базовые: сандал, амбра."},
    {"brand": "Montale", "name": "Vanilla Absolute", "family": "gourmand", "notes": "Верхние: ваниль. Средние: бобы тонка. Базовые: мускус, сандал."},
    {"brand": "Nina Ricci", "name": "Nina Rose", "family": "floral", "notes": "Верхние: роза, мандарин. Средние: пион, жасмин. Базовые: мускус, кедр."},
    {"brand": "Victoria's Secret", "name": "Bombshell", "family": "fruity", "notes": "Верхние: грейпфрут, мандарин. Средние: пион, жасмин. Базовые: мускус, ваниль."},
    {"brand": "Victoria's Secret", "name": "So Sexy", "family": "floral", "notes": "Верхние: мандарин, нероли. Средние: жасмин, роза. Базовые: мускус, ваниль."},
    {"brand": "Versace", "name": "Eros Pour Femme", "family": "floral", "notes": "Верхние: лимон, гранат. Средние: пион, жасмин. Базовые: мускус, сандал, амбра."},
    {"brand": "Versace", "name": "Bright Crystal", "family": "floral", "notes": "Верхние: гранат, юзу. Средние: пион, магнолия. Базовые: мускус, амбра, кедр."},
    {"brand": "Yara (Lattafa)", "name": "Yara", "family": "gourmand", "notes": "Верхние: апельсин, мандарин. Средние: жасмин, гардения. Базовые: ваниль, мускус, сандал."},
    {"brand": "YSL", "name": "Black Opium", "family": "gourmand", "notes": "Верхние: кофе, груша. Средние: жасмин, корица. Базовые: ваниль, пачули, кедр."},
    {"brand": "Pheromone", "name": "Cleopatra", "family": "fruity", "notes": "Верхние: персик, мандарин, арбуз. Средние: малина, жасмин, роза. Базовые: ваниль, сандал, мускус."},
    {"brand": "Killian", "name": "Princess", "family": "gourmand", "notes": "Верхние: зелёный чай. Средние: жасмин, имбирь. Базовые: ваниль, мускус."},
    {"brand": "Killian", "name": "Good Girl Gonna Be Bad", "family": "gourmand", "notes": "Верхние: кофе, миндаль. Средние: жасмин, роза. Базовые: ваниль, бобы тонка."},
    {"brand": "Trussardi", "name": "Donna", "family": "floral", "notes": "Верхние: мандарин, нероли. Средние: жасмин, роза. Базовые: мускус, кедр."},
    {"brand": "Initio", "name": "Narcotic Delight", "family": "amber", "notes": "Верхние: шафран. Средние: роза, уд. Базовые: амбра, мускус."},
    {"brand": "Initio", "name": "Musk Therapy", "family": "floral", "notes": "Мускус, сандал, ваниль."},
    {"brand": "Lancome", "name": "La vie est bella", "family": "gourmand", "notes": "Верхние: чёрная смородина, груша. Средние: ирис, жасмин. Базовые: ваниль, пачули, пралине."}
  ],
  "Унисекс": [
    {"brand": "Ajmal", "name": "Amber Wood", "family": "amber", "notes": "Верхние: шафран, роза. Средние: амбра, уд. Базовые: мускус, сандал."},
    {"brand": "Amouage", "name": "Interlude Man", "family": "amber", "notes": "Верхние: ладан, перец. Средние: роза, амбра. Базовые: кожа, мускус, пачули."},
    {"brand": "Amouage", "name": "Library Collection", "family": "amber", "notes": "Верхние: ладан. Средние: роза, амбра. Базовые: сандал, мускус."},
    {"brand": "Giorgio Armani", "name": "Because It's You", "family": "floral", "notes": "Верхние: мандарин, жасмин. Средние: роза, мускус. Базовые: сандал, ваниль."},
    {"brand": "Giorgio Armani", "name": "Stronger with you", "family": "amber", "notes": "Верхние: мандарин, розовый перец. Средние: шалфей, корица. Базовые: ваниль, амбра, кашемир."},
   {"brand": "Byredo", "name": "Mango Skin", "family": "fruity", "notes": "Манго, чёрная смородина, фиалка, жасмин, ваниль, пачули, мускус."},
    {"brand": "Baccarat", "name": "Rouge 540", "family": "amber", "notes": "Верхние: шафран, жасмин. Средние: амбра, кедр. Базовые: мускус, ваниль."},
    {"brand": "Byredo", "name": "Bal D'Afrique", "family": "floral", "notes": "Верхние: бергамот, лимон. Средние: жасмин, фиалка. Базовые: мускус, ветивер."},
    {"brand": "Ex Nihilo Blue", "name": "Fleur Narcotique", "family": "floral", "notes": "Верхние: личи, бергамот. Средние: жасмин, пион. Базовые: мускус, кедр."},
    {"brand": "Ex Nihilo Blue", "name": "Talisman", "family": "amber", "notes": "Верхние: перец. Средние: роза, амбра. Базовые: мускус, сандал."},
    {"brand": "Kajal", "name": "Kajal Dahal", "family": "amber", "notes": "Верхние: шафран, роза. Средние: уд, амбра. Базовые: мускус, сандал."},
    {"brand": "L.V.", "name": "Bois Imperial", "family": "woody", "notes": "Верхние: кардамон. Средние: кедр, амбра. Базовые: мускус."},
    {"brand": "L.V.", "name": "l'immensité", "family": "fresh", "notes": "Верхние: грейпфрут, имбирь. Средние: кедр, амбра. Базовые: мускус."},
    {"brand": "L.V.", "name": "Nuit De Feu", "family": "amber", "notes": "Верхние: ладан, перец. Средние: роза, амбра. Базовые: уд, кожа."},
    {"brand": "L.V.", "name": "Pacific chill", "family": "fresh", "notes": "Верхние: мандарин, мята. Средние: жасмин, кедр. Базовые: мускус."},
    {"brand": "L.V.", "name": "Symphony", "family": "fresh", "notes": "Верхние: грейпфрут, бергамот. Средние: жасмин, амбра. Базовые: мускус."},
    {"brand": "L.V.", "name": "Imagination", "family": "fresh", "notes": "Верхние: мандарин, имбирь. Средние: жасмин, амбра. Базовые: мускус."},
    {"brand": "Madawi", "name": "40 Years Gold Edition", "family": "amber", "notes": "Верхние: кардамон, красные фрукты, чёрный перец. Средние: ананас, бобы тонка, жасмин. Базовые: ваниль, пачули, амбра."},
    {"brand": "Mancera", "name": "Cedrat Boise", "family": "woody", "notes": "Верхние: лимон, кедр. Средние: кожа, мускус. Базовые: сандал, амбра."},
    {"brand": "Mancera", "name": "Roses Vanille", "family": "floral", "notes": "Верхние: роза. Средние: ваниль. Базовые: мускус, сандал."},
    {"brand": "Molecules", "name": "Molecule 01", "family": "woody", "notes": "ISO E Super. Древесный, мускусный."},
    {"brand": "Molecules", "name": "01 + Black Tea", "family": "woody", "notes": "ISO E Super, чёрный чай."},
    {"brand": "Molecules", "name": "Molecule 02", "family": "amber", "notes": "Амброксан. Древесный, амбровый."},
    {"brand": "Molecules", "name": "Molecule 09", "family": "amber", "notes": "Амброксан, мускус."},
    {"brand": "Molecules", "name": "02 Black", "family": "amber", "notes": "Амброксан, чёрный перец."},
    {"brand": "Roja Dove", "name": "Oligarch", "family": "amber", "notes": "Верхние: шафран. Средние: роза, уд. Базовые: амбра, мускус."},
    {"brand": "Shaikh", "name": "AI Sheyukh", "family": "amber", "notes": "Верхние: роза, шафран. Средние: мёд, роза, жасмин. Базовые: амбра, мускус, сандал."},
    {"brand": "Sospero", "name": "Erba Pura", "family": "fruity", "notes": "Верхние: цитрусы. Средние: фрукты. Базовые: мускус, амбра."},
    {"brand": "Sospero", "name": "Accento", "family": "floral", "notes": "Верхние: цитрусы. Средние: цветы. Базовые: мускус, амбра."},
    {"brand": "Orto Parisi", "name": "Megamare", "family": "fresh", "notes": "Морская соль, водоросли, амбра, мускус, кедр."},
    {"brand": "Tilia Parfums", "name": "TILIA", "family": "floral", "notes": "Верхние: липовый цвет, ракитник. Средние: жасмин самбак, гелиотроп. Базовые: ветивер, кедр, амброксан."},
    {"brand": "Tom Ford", "name": "Ambre Leather", "family": "leather", "notes": "Верхние: кардамон. Средние: кожа, амбра. Базовые: сандал, мускус."},
    {"brand": "Tom Ford", "name": "Cherry Smoke", "family": "fruity", "notes": "Верхние: вишня, дым. Средние: уд, роза. Базовые: амбра, мускус."},
    {"brand": "Tom Ford", "name": "Electric Cherry", "family": "fruity", "notes": "Верхние: вишня, перец. Средние: роза, уд. Базовые: амбра, мускус."},
    {"brand": "Tom Ford", "name": "Lost Cherry", "family": "fruity", "notes": "Верхние: вишня, миндаль. Средние: роза, жасмин. Базовые: бобы тонка, сандал."},
    {"brand": "Tom Ford", "name": "Tobacco Vanille", "family": "gourmand", "notes": "Верхние: табак, специи. Средние: ваниль, какао. Базовые: бобы тонка, сандал."},
    {"brand": "Tom Ford", "name": "Oud Wood", "family": "woody", "notes": "Верхние: уд, кардамон. Средние: сандал, палисандр. Базовые: мускус, амбра."},
    {"brand": "Tiziana Terenzi", "name": "Gumin", "family": "fresh", "notes": "Верхние: цитрусы. Средние: цветы. Базовые: мускус, амбра."},
    {"brand": "Tiziana Terenzi", "name": "Kirke", "family": "fruity", "notes": "Верхние: цитрусы. Средние: цветы. Базовые: мускус, амбра."},
    {"brand": "Zielinski Black", "name": "Pepper Amber", "family": "amber", "notes": "Верхние: перец. Средние: амбра. Базовые: мускус, сандал."},
    {"brand": "Zielinski Black", "name": "Vanilla", "family": "gourmand", "notes": "Верхние: ваниль. Средние: бобы тонка. Базовые: мускус, сандал."},
    {"brand": "Cedre Atlas", "name": "Absolue", "family": "woody", "notes": "Верхние: кедр. Средние: амбра. Базовые: мускус."},
    {"brand": "Attar Collection", "name": "Musk Kashimir", "family": "floral", "notes": "Верхние: мускус. Средние: кашемировое дерево. Базовые: сандал, амбра."},
    {"brand": "Entrigue Parfums", "name": "Entrigue Devil's", "family": "amber", "notes": "Верхние: яблоко, корица. Средние: карамель, кофе, специи. Базовые: ваниль, бобы тонка, амбра."},
    {"brand": "Chabrawichi", "name": "Nefertity", "family": "floral", "notes": "Верхние: гальбанум, альдегиды, лайм, лемонграсс, бергамот. Средние: лотос, мёд, специи, лилия, роза, иланг-иланг, слива. Базовые: амбра, мускус, олибанум, мирра, дубовый мох, смолы, кожа, лабданум, сандал, бензоин, пачули, ваниль."},
    {"brand": "Anna Sui", "name": "Lucky Wish / Soblazn", "family": "floral", "notes": "Верхние: ледяной лимон, танжерин, помело. Средние: бамбук, фрезия, орхидея, цветок апельсина. Базовые: мускус, сандал, амбра."},
    {"brand": "Mesk Classic", "name": "Мускус", "family": "floral", "notes": "Мускус."},
    {"brand": "Quartana", "name": "ANDROMEDA", "family": "floral", "notes": "Верхние: бергамот, груша. Средние: жасмин, роза, пион. Базовые: мускус, сандал, амбра."},
    {"brand": "Marc Antoine Barrois", "name": "Ganymede", "family": "fresh", "notes": "Верхние: цитрусы. Средние: цветы. Базовые: мускус, амбра."},
    {"brand": "Nasomatto", "name": "Black Afgano", "family": "woody", "notes": "Верхние: уд, специи. Средние: кожа, смолы. Базовые: мускус, амбра."},
    {"brand": "Pheromone", "name": "Red sea", "family": "amber", "notes": "Восторженный, амбровый. (Точный состав уточняется)"},
    {"brand": "Pheromone", "name": "Hormone", "family": "amber", "notes": "Восторженный, мускусный. (Точный состав уточняется)"},
    {"brand": "ZAM ZAM", "name": "ZAM ZAM Signature", "family": "amber", "notes": "Восторженный, амбровый. (Точный состав уточняется)"},
    {"brand": "Franck Boclet", "name": "Cocaine", "family": "leather", "notes": "Верхние: перец. Средние: роза, уд. Базовые: мускус, амбра."},
    {"brand": "GABA", "name": "Hormone", "family": "amber", "notes": "Верхние: итальянский мандарин, апельсин, лаванда. Средние: османтус, жасмин самбак. Базовые: акигалавуд, мускус, амброксан."},
    {"brand": "Thomas Kosmala", "name": "No 4 Après l'Amour", "family": "fresh", "notes": "Верхние: цитрусы. Средние: цветы. Базовые: мускус, амбра."},
    {"brand": "Genyum", "name": "Painter", "family": "amber", "notes": "Ключевые ноты: чёрный перец, ламинария (морские водоросли), ветивер, белая амбра, мускус."},
    {"brand": "Vilhelm Parfumerie", "name": "Chimilka", "family": "fruity", "notes": "Верхние: бархатный персик, итальянский мандарин, кардамон. Средние: кожа, фиалка, шафран, дубовый мох, бессмертник, османтус. Базовые: пачули, янтарный аккорд, розовый сахар, мускус."},
    {"brand": "Tom Ford", "name": "Black Orchid", "family": "leather", "notes": "Верхние: чёрный трюфель, горький апельсин, иланг-иланг, бергамот. Средние: чёрная орхидея, чёрная слива, ром. Базовые: пачули, ваниль."},
    {"brand": "Marc Antoine Barrois", "name": "Encelade", "family": "leather", "notes": "Верхние: ревень. Средние: кожаный аккорд, ветивер. Базовые: атласский кедр, бобы тонка, сандал."}
  ]
};

const familyColors = {
  "fresh": "#2563eb",     // Синий
  "floral": "#db2777",    // Розовый
  "amber": "#451a03",     // Темно-коричневый (амбра)
  "woody": "#4d7c3a",     // Моховой зелёный (древесный)    
  "gourmand": "#d97706",  // Золотисто-карамельный
  "fruity": "#b91c1c",    // Ярко-красный (ягоды)
  "leather": "#6b21a8"    // Фиолетовый
};
const familyNames = {
  "fresh": "Свежий / Морской",
  "floral": "Цветочный",
  "amber": "Амбровый / Восточный",
  "woody": "Древесный",
  "gourmand": "Гурманский / Сладкий",
  "fruity": "Фруктовый",
  "leather": "Кожаный / Шипровый"
};

const allProducts = Object.entries(catalog).flatMap(([category, items]) =>
  items.map(item => ({...item, category}))
);

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const genderFilter = document.getElementById("genderFilter");
const brandFilter = document.getElementById("brandFilter");
const expandWrapper = document.getElementById("expandWrapper");
const expandBtn = document.getElementById("expandBtn");
const originalParentOfBtn = expandWrapper ? expandWrapper.parentNode : null;

const toTop = document.getElementById("toTop");
const scrollIcon = document.getElementById("scrollIcon");

let activeGender = [];
let activeBrand = "Все";
let activeFamily = "Все"; // <-- добавили фильтр по семейству
let activeNotes = new Set();
let draftNotes = new Set();

function extractPerfumeNotes(value) {
  return String(value || "")
    .replace(/(?:Верхние|Средние|Базовые|Ключевые|Основные)(?:\s+ароматические)?(?:\s+ноты)?\s*:/gi, "")
    .replace(/Ноты\s+сердца\s*:/gi, "")
    .replace(/\([^)]*точный состав[^)]*\)/gi, "")
    .split(/[,،;.]+/)
    .map(note => note.trim().replace(/[.!?]+$/, ""))
    .filter(note => note && !/^(точный состав уточняется|информация о нотах временно отсутствует)$/i.test(note));
}

function normalizePerfumeNote(value) {
  return String(value || "").trim().toLocaleLowerCase("ru");
}

let currentLimit = 12;
let isExpanded = false;

// ==========================================
// БЛОКИРОВКА СКРОЛЛА
// ==========================================
function lockScroll() {
  document.body.classList.add("no-scroll");
}

function unlockScroll() {
  document.body.classList.remove("no-scroll");
}

// Универсальный открыватель/закрыватель модалок с плавной анимацией
function openModalEl(el) {
  if (!el) return;
  el.style.display = "flex";
  void el.offsetWidth;          // форсируем reflow
  requestAnimationFrame(() => {
    el.classList.add("active");
  });
  lockScroll();
}

function closeModalEl(el) {
  if (!el) return;
  el.classList.remove("active");
  unlockScroll();
  setTimeout(() => {
    if (!el.classList.contains("active")) el.style.display = "none";
  }, 300);
}

function updateBrandOptions() {
  if (!brandFilter) return;
  const currentSelected = activeBrand;
  const availableProducts = allProducts.filter(p => activeGender.length === 0 || activeGender.includes(p.category));
  const brands = [...new Set(availableProducts.map(p => p.brand))].sort((a, b) => a.localeCompare(b, 'ru'));
  
  const optionsList = brandFilter.querySelector(".custom-select-options");
  const label = brandFilter.querySelector(".custom-select-label");

  optionsList.innerHTML = '<li class="custom-select-option selected" data-value="Все">Все бренды</li>';
  brands.forEach(brand => {
    const li = document.createElement("li");
    li.className = "custom-select-option";
    li.setAttribute("data-value", brand);
    li.textContent = brand;
    optionsList.appendChild(li);
  });

  if (brands.includes(currentSelected)) {
    brandFilter.setAttribute("data-value", currentSelected);
    label.textContent = currentSelected;
    optionsList.querySelectorAll(".custom-select-option").forEach(o => {
      o.classList.toggle("selected", o.getAttribute("data-value") === currentSelected);
    });
  } else {
    activeBrand = "Все";
    brandFilter.setAttribute("data-value", "Все");
    label.textContent = "Все бренды";
    optionsList.querySelectorAll(".custom-select-option").forEach(o => {
      o.classList.toggle("selected", o.getAttribute("data-value") === "Все");
    });
  }
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, ch =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])
  );
}

function renderProducts() {
  if (!grid || !searchInput || !resultCount || !emptyState) return;

  const query = searchInput.value.trim().toLowerCase();
  
  const products = allProducts.filter(item => {
    const matchGender = activeGender.length === 0 || activeGender.includes(item.category);
    const matchBrand = activeBrand === "Все" || item.brand === activeBrand;
    const matchFamily = activeFamily === "Все" || item.family === activeFamily;
    const itemNotes = new Set(extractPerfumeNotes(item.notes).map(normalizePerfumeNote));
    const matchNotes = [...activeNotes].every(note => itemNotes.has(normalizePerfumeNote(note)));
    const matchQuery = (`${item.brand} ${item.name}`).toLowerCase().includes(query);
    return matchGender && matchBrand && matchFamily && matchNotes && matchQuery;
  });

  resultCount.textContent = `${products.length} ${products.length === 1 ? "аромат" : "ароматов"}`;
  
  emptyState.hidden = products.length !== 0;
  if (products.length === 0) {
    emptyState.innerHTML = "<strong>Таких духов нет</strong><br>Попробуйте изменить категорию или бренд.";
    grid.innerHTML = "";
    if(expandWrapper) {
      expandWrapper.style.display = "none";
      expandWrapper.classList.remove("is-sticky");
    }
    return;
  }

  const visibleProducts = isExpanded ? products : products.slice(0, currentLimit);
// Внутри функции renderProducts, перед grid.innerHTML
const familyIcons = {
  "fresh": "icon-fresh.png",
  "floral": "icon-floral.png",
  "amber": "icon-amber.png",
  "woody": "icon-woody.png",
  "gourmand": "icon-gourmand.png",
  "fruity": "icon-fruity.png",
  "leather": "icon-leather.png"
};

  grid.innerHTML = visibleProducts.map((item) => {
    const brand = item.brand || "Коллекция EGY.RAI";
    const categoryLabel = item.category.toUpperCase();
    const notes = item.notes || "Информация о нотах временно отсутствует.";
    const accentColor = familyColors[item.family] || "#c9a96e";
    const familyName = familyNames[item.family] || "Другой";
       return `<article class="product-card visible" data-brand="${escapeHtml(brand)}" data-name="${escapeHtml(item.name || "—")}">
      <div class="card-inner">
        
        <div class="card-front">
          <span class="card-accent" style="background: ${accentColor};"></span>
          <div class="product-visual">
            <div class="product-category-wrap">
              <span class="product-family-icon" style="background-image: url('${familyIcons[item.family] || 'icon-fresh.png'}');"></span>
              <span class="product-category">${escapeHtml(categoryLabel)}</span>
            </div>
            <div class="mini-perfume" aria-hidden="true">
              <div class="mini-cap"></div>
              <div class="mini-neck"></div>
              <div class="mini-body">
                <div class="mini-liquid"></div>
                <div class="mini-glass-back"></div>
                <div class="mini-label"><span>E</span><i>EGY.RAI</i></div>
                <div class="mini-glass-front"><div class="mini-shine"></div></div>
              </div>
            </div>
          </div>
          <div class="product-info">
            <div class="product-brand">${escapeHtml(brand)}</div>
            <div class="product-name">${escapeHtml(item.name)}</div>
            <button class="card-add-btn" data-brand="${escapeHtml(brand)}" data-name="${escapeHtml(item.name)}">Выбрать аромат</button>
          </div>
        </div>

      </div>
    </article>`;
  }).join("");

  if (expandWrapper && expandBtn) {
    if (products.length > currentLimit || isExpanded) {
      expandWrapper.style.display = "block";
      expandBtn.innerHTML = isExpanded ? "Свернуть каталог" : "Развернуть каталог";
      
      if (isExpanded) {
        if (document.body !== expandWrapper.parentNode) {
          document.body.appendChild(expandWrapper); 
        }
        expandWrapper.classList.add("is-sticky");
      } else {
        if (originalParentOfBtn && expandWrapper.parentNode !== originalParentOfBtn) {
          originalParentOfBtn.appendChild(expandWrapper); 
        }
        expandWrapper.classList.remove("is-sticky");
      }
    } else {
      expandWrapper.style.display = "none";
      if (originalParentOfBtn && expandWrapper.parentNode !== originalParentOfBtn) {
        originalParentOfBtn.appendChild(expandWrapper);
      }
      expandWrapper.classList.remove("is-sticky");
    }
  }
}

if (searchInput) {
  searchInput.addEventListener("input", () => { currentLimit = 12; renderProducts(); });
}
// --- КАСТОМНЫЕ СЕЛЕКТЫ ---
function setupCustomSelect(el, onChange, formatLabel) {
  if (!el) return;
  const trigger = el.querySelector(".custom-select-trigger");
  const label = el.querySelector(".custom-select-label");
  const options = el.querySelector(".custom-select-options");

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    // Закрыть другие открытые селекты
    document.querySelectorAll(".custom-select.open").forEach(sel => {
      if (sel !== el) sel.classList.remove("open");
    });
    el.classList.toggle("open");
  });

  options.addEventListener("click", (e) => {
    const opt = e.target.closest(".custom-select-option");
    if (!opt) return;
    const value = opt.getAttribute("data-value");
    const text = opt.textContent;

    el.setAttribute("data-value", value);
    label.textContent = formatLabel ? formatLabel(value, opt) : text;

    options.querySelectorAll(".custom-select-option").forEach(o => o.classList.remove("selected"));
    opt.classList.add("selected");

    el.classList.remove("open");
    onChange(value);
  });
}

document.addEventListener("click", () => {
  document.querySelectorAll(".custom-select.open").forEach(el => el.classList.remove("open"));
});

if (genderFilter) {
  const genderTrigger = genderFilter.querySelector(".custom-select-trigger");
  const genderLabel = genderFilter.querySelector(".custom-select-label");
  const genderOptions = genderFilter.querySelector(".custom-select-options");

  const updateGenderLabel = () => {
    genderLabel.textContent = activeGender.length === 0
      ? "Все категории"
      : activeGender.length === 1
        ? activeGender[0]
        : "Выбрано: " + activeGender.length;
    genderFilter.dataset.value = activeGender.join("|") || "Все";

    genderOptions.querySelectorAll(".custom-select-option").forEach(option => {
      const value = option.dataset.value;
      const selected = value === "Все"
        ? activeGender.length === 0
        : activeGender.includes(value);
      option.classList.toggle("selected", selected);
      option.setAttribute("aria-checked", String(selected));
    });
  };

  // У фильтра категорий не было обработчика нажатия на саму кнопку-триггер.
  // Поэтому список не открывался вообще. Поведение теперь такое же, как у остальных селектов.
  genderTrigger.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    document.querySelectorAll(".custom-select.open").forEach(select => {
      if (select !== genderFilter) select.classList.remove("open");
    });
    genderFilter.classList.toggle("open");
  });

  const toggleGenderOption = option => {
    if (!option) return;
    const value = option.dataset.value;
    if (value === "Все") {
      activeGender = [];
    } else if (["Мужские", "Женские", "Унисекс"].includes(value)) {
      activeGender = activeGender.includes(value)
        ? activeGender.filter(category => category !== value)
        : [...activeGender, value];
    } else {
      return;
    }

    updateGenderLabel();
    currentLimit = 12;
    updateBrandOptions();
    renderProducts();
  };

  // Список остаётся открытым, пока пользователь выбирает несколько категорий.
  genderOptions.addEventListener("click", event => {
    const option = event.target.closest(".custom-select-option");
    if (!option || !genderOptions.contains(option)) return;
    event.preventDefault();
    event.stopPropagation();
    toggleGenderOption(option);
  });

  genderOptions.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const option = event.target.closest(".custom-select-option");
    if (!option) return;
    event.preventDefault();
    event.stopPropagation();
    toggleGenderOption(option);
  });

  updateGenderLabel();
}

setupCustomSelect(brandFilter, (value) => {
  activeBrand = value;
  currentLimit = 12;
  renderProducts();
});

const familyFilter = document.getElementById("familyFilter");
setupCustomSelect(familyFilter, (value) => {
  activeFamily = value;
  currentLimit = 12;
  renderProducts();
});

// Фильтр по отдельным ароматическим нотам.
const notesFilterOpen = document.getElementById("notesFilterOpen");
const notesFilterModal = document.getElementById("notesFilterModal");
const notesFilterClose = document.getElementById("notesFilterClose");
const notesFilterCancel = document.getElementById("notesFilterCancel");
const notesFilterList = document.getElementById("notesFilterList");
const notesFilterSearch = document.getElementById("notesFilterSearch");
const notesFilterCount = document.getElementById("notesFilterCount");
const notesFilterButtonLabel = document.getElementById("notesFilterButtonLabel");

const availablePerfumeNotes = [...new Map(
  allProducts.flatMap(product => extractPerfumeNotes(product.notes))
    .map(note => [normalizePerfumeNote(note), note])
).values()].sort((a, b) => a.localeCompare(b, "ru"));

function updateNotesFilterLabel() {
  if (notesFilterButtonLabel) {
    notesFilterButtonLabel.textContent = activeNotes.size
      ? "По нотам · " + activeNotes.size
      : "По нотам";
  }
  if (notesFilterOpen) notesFilterOpen.setAttribute("aria-expanded", String(notesFilterModal?.classList.contains("active") || false));
}

function renderNotesFilterList() {
  if (!notesFilterList) return;
  const query = (notesFilterSearch?.value || "").trim().toLocaleLowerCase("ru");
  const filtered = availablePerfumeNotes.filter(note => note.toLocaleLowerCase("ru").includes(query));
  notesFilterList.innerHTML = filtered.map(note => {
    const selected = draftNotes.has(note);
    return '<button type="button" class="notes-filter-option' + (selected ? ' is-selected' : '') +
      '" data-note="' + escapeHtml(note) + '" aria-pressed="' + selected + '">' +
      '<span>' + escapeHtml(note) + '</span><span class="notes-filter-check" aria-hidden="true"></span></button>';
  }).join("");
  if (!filtered.length) {
    notesFilterList.innerHTML = '<p class="notes-filter-empty">Подходящих нот не найдено.</p>';
  }
  if (notesFilterCount) notesFilterCount.textContent = "Выбрано: " + draftNotes.size;
}

function openNotesFilter() {
  draftNotes = new Set(activeNotes);
  if (notesFilterSearch) notesFilterSearch.value = "";
  renderNotesFilterList();
  openModalEl(notesFilterModal);
  notesFilterOpen?.setAttribute("aria-expanded", "true");
  notesFilterClose?.focus();
}

function closeNotesFilter() {
  closeModalEl(notesFilterModal);
  notesFilterOpen?.setAttribute("aria-expanded", "false");
}

notesFilterOpen?.addEventListener("click", openNotesFilter);
notesFilterClose?.addEventListener("click", closeNotesFilter);
notesFilterCancel?.addEventListener("click", closeNotesFilter);
notesFilterSearch?.addEventListener("input", renderNotesFilterList);
notesFilterList?.addEventListener("click", event => {
  const option = event.target.closest(".notes-filter-option");
  if (!option) return;
  const note = option.getAttribute("data-note");
  if (draftNotes.has(note)) draftNotes.delete(note);
  else draftNotes.add(note);
  renderNotesFilterList();
});
document.getElementById("notesFilterReset")?.addEventListener("click", () => {
  draftNotes.clear();
  renderNotesFilterList();
});
document.getElementById("notesFilterApply")?.addEventListener("click", () => {
  activeNotes = new Set(draftNotes);
  currentLimit = 12;
  isExpanded = false;
  renderProducts();
  updateNotesFilterLabel();
  closeNotesFilter();
});
notesFilterModal?.addEventListener("click", event => {
  if (event.target === notesFilterModal) closeNotesFilter();
});
updateNotesFilterLabel();




if (expandBtn) {
  expandBtn.addEventListener("click", () => { 
    isExpanded = !isExpanded; 
    renderProducts(); 
    
    if (!isExpanded) {
      if (expandWrapper) {
        expandWrapper.classList.remove("is-sticky");
        if (originalParentOfBtn && expandWrapper.parentNode !== originalParentOfBtn) {
          originalParentOfBtn.appendChild(expandWrapper);
        }
      }
      const catalogSection = document.getElementById("catalog");
      if (catalogSection) {
        const rect = catalogSection.getBoundingClientRect();
        if (rect.top < 0) {
          catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  });
}

// --- МОДАЛЬНЫЕ ОКНА ---
const modal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModal");
const modalProductName = document.getElementById("modalProductName");
const modalProductBrand = document.getElementById("modalProductBrand");
const modalVolume = document.getElementById("modalVolume");
const modalPriceDisplay = document.getElementById("modalPriceDisplay");

// Отдельное окно цены только отображает сумму. Значение объёма и расчёт заказа не меняются.
function updateModalPrice(volume) {
  if (!modalPriceDisplay) return;

  const numericVolume = Number.parseInt(volume, 10);
  if (!Number.isFinite(numericVolume) || numericVolume <= 0) return;

  // Та же формула, которая уже используется в корзине и данных для Яндекс-формы.
  const price = numericVolume * 100;
  const formattedPrice = price.toLocaleString("ru-RU");
  const digitsContainer = modalPriceDisplay.querySelector(".modal-price-digits");
  if (!digitsContainer) return;

  digitsContainer.innerHTML = Array.from(formattedPrice, character => {
    if (/[0-9]/.test(character)) {
      const digit = Number(character);
      const reel = "0123456789".split("").map(value => "<span>" + value + "</span>").join("");
      return '<span class="modal-price-digit-window"><span class="modal-price-digit-strip" data-digit="' + digit + '">' + reel + '</span></span>';
    }
    return '<span class="modal-price-group">' + character + '</span>';
  }).join("");

  modalPriceDisplay.setAttribute("aria-label", formattedPrice + " рублей");

  // Даем браузеру отрисовать нулевое положение, затем прокручиваем разряды к нужным цифрам.
  void digitsContainer.offsetWidth;
  requestAnimationFrame(() => {
    digitsContainer.querySelectorAll(".modal-price-digit-strip").forEach(strip => {
      const digit = Number(strip.getAttribute("data-digit"));
      strip.style.transform = "translateY(-" + (digit * 1.15) + "em)";
    });
  });
}

// Кастомный селект меняет только визуальную цену. data-value остаётся источником объёма для заказа.
setupCustomSelect(modalVolume, updateModalPrice, value => value + " мл");
updateModalPrice(modalVolume ? modalVolume.getAttribute("data-value") : "5");


// Избранное инициализируется до функций, которые могут открыться по ссылке на аромат.
let favorites = [];
try {
  const savedFavorites = JSON.parse(localStorage.getItem("egi_favorites") || "[]");
  favorites = Array.isArray(savedFavorites) ? savedFavorites.filter(item => item && typeof item.brand === "string" && typeof item.name === "string") : [];
} catch (error) {
  favorites = [];
}

let currentProduct = { brand: "", name: "" };
const modalProductDetails = document.getElementById("modalProductDetails");
const modalFavoriteButton = document.getElementById("modalFavoriteButton");

function syncModalFavoriteButton() {
  if (!modalFavoriteButton) return;
  const active = favorites.some(item => item.brand === currentProduct.brand && item.name === currentProduct.name);
  modalFavoriteButton.classList.toggle("is-favorite", active);
  modalFavoriteButton.setAttribute("aria-pressed", String(active));
  modalFavoriteButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' + (active ? "В избранном" : "В избранное");
}

function buildProductDetails(product) {
  if (!product) return "";
  const notes = String(product.notes || "").trim();
  const family = familyNames[product.family] || "Аромат";
  const familyIcons = {
    fresh: "icon-fresh.png",
    floral: "icon-floral.png",
    amber: "icon-amber.png",
    woody: "icon-woody.png",
    gourmand: "icon-gourmand.png",
    fruity: "icon-fruity.png",
    leather: "icon-leather.png"
  };
  const familyIcon = familyIcons[product.family] || familyIcons.fresh;
  const upper = notes.match(/Верхние(?:\s+ноты)?\s*:\s*([\s\S]*?)(?=\s*(?:Средние(?:\s+ноты)?|Ноты\s+сердца|Базовые(?:\s+ноты)?)\s*:|$)/i);
  const heart = notes.match(/(?:Средние(?:\s+ноты)?|Ноты\s+сердца)\s*:\s*([\s\S]*?)(?=\s*Базовые(?:\s+ноты)?\s*:|$)/i);
  const base = notes.match(/Базовые(?:\s+ноты)?\s*:\s*([\s\S]*?)$/i);
  const keyNotes = notes.match(/(?:Ключевые|Основные)(?:\s+ароматические)?\s+ноты\s*:\s*([\s\S]*?)$/i);
  const sections = [
    ["Верхние ноты", upper && upper[1]],
    ["Ноты сердца", heart && heart[1]],
    ["Базовые ноты", base && base[1]]
  ].filter(([, value]) => value && value.trim());
  if (!sections.length && keyNotes && keyNotes[1].trim()) {
    sections.push(["Основные ноты", keyNotes[1]]);
  }

  let notesMarkup = "";
  if (sections.length) {
    notesMarkup = '<div class="scent-pyramid" aria-label="Ароматическая пирамида">' +
      sections.map(([label, value], index) => '<section class="scent-pyramid-item">' +
        '<div class="scent-note-heading">' +
          '<span class="scent-note-level">0' + (index + 1) + '</span>' +
          '<span class="scent-note-title">' + label + '</span>' +
        '</div>' +
        '<div class="scent-note-content"><div class="scent-note-tags" aria-label="' + label + '">' +
          value.trim().replace(/[.;\s]+$/, "").split(/[,،;]+/).map(note => note.trim()).filter(Boolean).map(note => '<span class="scent-note-tag">' + escapeHtml(note) + '</span>').join("") +
        '</div></div>' +
      '</section>').join("") + '</div>';
  } else {
    notesMarkup = '<div class="modal-note-summary"><span class="modal-detail-label">НОТЫ И ХАРАКТЕР</span><p>' +
      escapeHtml(notes || "Описание аромата пока не добавлено.") + '</p>' +
      '<small>Точное распределение нот по этапам не указано.</small></div>';
  }

  return '<section class="modal-family-card"><span class="modal-detail-label">АРОМАТИЧЕСКОЕ СЕМЕЙСТВО</span>' +
    '<span class="modal-family-chip"><img class="modal-family-icon" src="' + familyIcon + '" alt="" aria-hidden="true"><span>' + escapeHtml(family) + '</span></span></section>' +
    '<div class="modal-pyramid-heading"><span class="modal-detail-label">АРОМАТИЧЕСКАЯ ПИРАМИДА</span></div>' + notesMarkup;
}

function openProductDetails(brand, name) {
  const product = allProducts.find(item => item.brand === brand && item.name === name);
  currentProduct = { brand, name };
  syncModalFavoriteButton();
  if (modalProductName) modalProductName.textContent = name;
  if (modalProductBrand) modalProductBrand.textContent = brand;
  if (modalProductDetails) modalProductDetails.innerHTML = buildProductDetails(product);
  if (modalVolume) {
    modalVolume.setAttribute("data-value", "5");
    const volLabel = modalVolume.querySelector(".custom-select-label");
    if (volLabel) volLabel.textContent = "5 мл";
    modalVolume.querySelectorAll(".custom-select-option").forEach(option => {
      option.classList.toggle("selected", option.getAttribute("data-value") === "5");
    });
    modalVolume.classList.remove("open");
    updateModalPrice("5");
  }
  openModalEl(modal);
}


function openSharedProductFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const brand = params.get("brand");
  const name = params.get("aroma");
  if (!brand || !name) return;
  const product = allProducts.find(item => item.brand === brand && item.name === name);
  if (product) openProductDetails(product.brand, product.name);
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", openSharedProductFromUrl, { once: true });
} else {
  openSharedProductFromUrl();
}

// Ноты в карточке аромата отображаются сразу, без дополнительного раскрытия.

if (grid) {
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (!card) return;


    if (e.target.closest(".card-legend-btn")) {
      e.stopPropagation();
      document.getElementById("colorLegend")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // На сенсорных устройствах карточка не должна открываться от случайного касания при прокрутке.
    // Подробности открываются только явным нажатием на кнопку.
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches &&
        !e.target.closest(".card-add-btn")) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    openProductDetails(card.getAttribute("data-brand"), card.getAttribute("data-name"));
  });
}
function closeModal() {
  closeModalEl(modal);
}
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (modalFavoriteButton) {
  modalFavoriteButton.addEventListener("click", () => {
    const index = favorites.findIndex(item => item.brand === currentProduct.brand && item.name === currentProduct.name);
    if (index === -1) favorites.push({ brand: currentProduct.brand, name: currentProduct.name });
    else favorites.splice(index, 1);
    try {
      localStorage.setItem("egi_favorites", JSON.stringify(favorites));
    } catch (error) {
      console.warn("Не удалось сохранить избранное в этом браузере:", error);
    }
    updateFavUI();
    syncModalFavoriteButton();
  });
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// ==========================================
// КОРЗИНА
// ==========================================

// Повреждённые или устаревшие данные корзины не должны останавливать весь script.js.
let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem("egi_cart") || "[]");
  cart = Array.isArray(savedCart) ? savedCart : [];
} catch (error) {
  cart = [];
}

// ==========================================
// ИЗБРАННОЕ
// ==========================================
// favorites объявлен и безопасно загружен выше, до обработчиков модального окна.

const favBtn = document.getElementById("favBtn");
const favModal = document.getElementById("favModal");
const closeFavBtn = document.getElementById("closeFav");
const favItemsList = document.getElementById("favItemsList");
const favEmptyMsg = document.getElementById("favEmptyMsg");
const favCount = document.getElementById("favCount");
const favActions = document.getElementById("favActions");
const shareFavBtn = document.getElementById("shareFavBtn");

// Обновление UI избранного
function updateFavUI() {
  if (favCount) favCount.textContent = favorites.length;
  
  // Показываем кнопку избранного в углу, если есть хоть один аромат
  if (favBtn) {
    favBtn.style.display = favorites.length > 0 ? "flex" : "none";
  }

  if (favorites.length === 0) {
    if (favEmptyMsg) favEmptyMsg.style.display = "block";
    if (favItemsList) favItemsList.innerHTML = "";
    if (favActions) favActions.style.display = "none";
    return;
  }

  if (favEmptyMsg) favEmptyMsg.style.display = "none";
  if (favActions) favActions.style.display = "flex";

  if (favItemsList) {
    favItemsList.innerHTML = favorites.map((item, index) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h5>${escapeHtml(item.name)}</h5>
          <span>${escapeHtml(item.brand)}</span>
        </div>
        <button class="fav-item-remove" data-index="${index}" title="Удалить из избранного" style="background: transparent; border: none; color: var(--muted); font-size: 16px; cursor: pointer; padding: 5px;">✕</button>
      </div>
    `).join("");

    document.querySelectorAll(".fav-item-remove").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const idx = parseInt(e.target.getAttribute("data-index"));
        favorites.splice(idx, 1);
        try {
          localStorage.setItem("egi_favorites", JSON.stringify(favorites));
        } catch (error) {
          console.warn("Не удалось сохранить избранное в этом браузере:", error);
        }
        updateFavUI();
        // Обновляем иконки на карточках
        renderProducts();
      });
    });
  }
}

// Открытие модалки избранного
if (favBtn) {
  favBtn.addEventListener("click", (e) => {
    e.preventDefault();
    updateFavUI();
    openModalEl(favModal);
  });
}
if (closeFavBtn) {
  closeFavBtn.addEventListener("click", () => closeModalEl(favModal));
}
if (favModal) {
  favModal.addEventListener("click", (e) => {
    if (e.target === favModal) closeModalEl(favModal);
  });
}

// Отправка списка избранного в Telegram
if (shareFavBtn) {
  shareFavBtn.addEventListener("click", () => {
    if (favorites.length === 0) return;
    
    let text = "Здравствуйте! Мне понравились эти ароматы из EGY.RAI:\n\n";
    favorites.forEach((item, i) => {
      text += `${i + 1}. ${item.brand} — ${item.name}\n`;
    });
    text += "\nПодскажите, пожалуйста, наличие и способы заказа.";
    
    const tgUrl = `https://t.me/Faputa_void?text=${encodeURIComponent(text)}`;
    window.open(tgUrl, "_blank");
  });
}

// Инициализация при старте
updateFavUI();

const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCartBtn = document.getElementById("closeCart");
const cartCount = document.getElementById("cartCount");
const cartItemsList = document.getElementById("cartItemsList");
const cartEmptyMsg = document.getElementById("cartEmptyMsg");
const cartFormWrapper = document.getElementById("cartFormWrapper");
const addToCartBtn = document.getElementById("addToCartBtn");
 
const cartContactInput = document.getElementById("cartContact");

// Способ получения и зона доставки. Точный адрес на сайте не запрашиваем.
const orderDeliveryPicker = document.getElementById("orderDeliveryPicker");
const orderDeliveryZones = document.getElementById("orderDeliveryZones");
const orderPickupLocations = document.getElementById("orderPickupLocations");
let selectedDeliveryMethod = "pickup";
let selectedDeliveryZone = "";
let selectedPickupLocation = "";

function setDeliveryMethod(method) {
  selectedDeliveryMethod = method === "delivery" ? "delivery" : "pickup";
  if (selectedDeliveryMethod === "pickup") selectedDeliveryZone = "";
  if (orderDeliveryPicker) orderDeliveryPicker.dataset.method = selectedDeliveryMethod;
  if (orderDeliveryZones) orderDeliveryZones.hidden = selectedDeliveryMethod !== "delivery";
  if (orderPickupLocations) orderPickupLocations.hidden = selectedDeliveryMethod !== "pickup";

  if (!orderDeliveryPicker) return;
  orderDeliveryPicker.querySelectorAll("[data-delivery-method]").forEach(button => {
    const active = button.dataset.deliveryMethod === selectedDeliveryMethod;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  syncDeliveryZoneButtons();
  syncPickupLocationButtons();
}

function syncDeliveryZoneButtons() {
  if (!orderDeliveryPicker) return;
  orderDeliveryPicker.dataset.zone = selectedDeliveryZone;
  orderDeliveryPicker.querySelectorAll("[data-delivery-zone]").forEach(button => {
    const active = button.dataset.deliveryZone === selectedDeliveryZone;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function syncPickupLocationButtons() {
  if (!orderPickupLocations) return;
  orderPickupLocations.dataset.location = selectedPickupLocation;
  orderPickupLocations.querySelectorAll("[data-pickup-location]").forEach(button => {
    const active = button.dataset.pickupLocation === selectedPickupLocation;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

if (orderDeliveryPicker) {
  orderDeliveryPicker.addEventListener("click", event => {
    const methodButton = event.target.closest("[data-delivery-method]");
    if (methodButton) {
      setDeliveryMethod(methodButton.dataset.deliveryMethod);
      return;
    }
    const zoneButton = event.target.closest("[data-delivery-zone]");
    if (zoneButton && selectedDeliveryMethod === "delivery") {
      selectedDeliveryZone = zoneButton.dataset.deliveryZone;
      syncDeliveryZoneButtons();
    }
  });
  setDeliveryMethod("pickup");
}

if (orderPickupLocations) {
  orderPickupLocations.addEventListener("click", event => {
    const locationButton = event.target.closest("[data-pickup-location]");
    if (!locationButton || selectedDeliveryMethod !== "pickup") return;
    selectedPickupLocation = locationButton.dataset.pickupLocation;
    syncPickupLocationButtons();
  });
}

if (cartContactInput) {
  function formatPhone(value) {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("8")) digits = "7" + digits.slice(1);
    if (!digits.startsWith("7")) digits = "7" + digits;
    digits = digits.slice(0, 11);

    let result = "+7";
    if (digits.length > 1) result += " (" + digits.slice(1, 4);
    if (digits.length >= 5) result += ") " + digits.slice(4, 7);
    if (digits.length >= 8) result += "-" + digits.slice(7, 9);
    if (digits.length >= 10) result += "-" + digits.slice(9, 11);
    return result;
  }

  cartContactInput.addEventListener("focus", () => {
    if (!cartContactInput.value) cartContactInput.value = "+7 (";
  });
  cartContactInput.addEventListener("input", () => {
    cartContactInput.value = formatPhone(cartContactInput.value);
  });
  cartContactInput.addEventListener("blur", () => {
    if (cartContactInput.value === "+7 (" || cartContactInput.value === "+7") {
      cartContactInput.value = "";
    }
  });
}

function updateCartUI() {
  if (!cartCount) return;
  cartCount.textContent = cart.length;

  const cartTotal = document.getElementById("cartTotal");
  const cartTotalSum = document.getElementById("cartTotalSum");

  if (cart.length === 0) {
    cartEmptyMsg.style.display = "block";
    cartFormWrapper.style.display = "none";
    cartItemsList.innerHTML = "";
    if (cartTotal) cartTotal.style.display = "none";
    return;
  }

  cartEmptyMsg.style.display = "none";
  cartFormWrapper.style.display = "block";
  syncOrderButtonState();
  
  cartItemsList.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h5>${escapeHtml(item.name)}</h5>
        <span>${escapeHtml(item.brand)} | ${item.volume} мл — ${(parseInt(item.volume) * 100).toLocaleString("ru-RU")} ₽</span>
      </div>
      <button class="cart-item-remove" data-index="${index}" title="Удалить">✕</button>
    </div>
  `).join("");

  document.querySelectorAll(".cart-item-remove").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-index"));
      cart.splice(idx, 1);
      localStorage.setItem("egi_cart", JSON.stringify(cart));
      updateCartUI();
    });
  });

  const total = cart.reduce((sum, item) => sum + parseInt(item.volume) * 100, 0);
  if (cartTotal && cartTotalSum) {
    cartTotalSum.textContent = total.toLocaleString("ru-RU") + " ₽";
    cartTotal.style.display = "flex";
  }
}

// ==========================================
// СИНХРОНИЗАЦИЯ ГАЛОЧКИ И КНОПКИ "ОФОРМИТЬ ЗАКАЗ"
// ==========================================
function syncOrderButtonState() {
  const consent = document.getElementById("consentCheckbox");
  const btn = document.getElementById("submitCartOrderLink");
  if (!consent || !btn) return;

  if (consent.checked) {
    btn.classList.remove("is-disabled");
    btn.setAttribute("aria-disabled", "false");
  } else {
    btn.classList.add("is-disabled");
    btn.setAttribute("aria-disabled", "true");
  }
}

const consentEl = document.getElementById("consentCheckbox");
if (consentEl) {
  consentEl.addEventListener("change", syncOrderButtonState);
  // Первичная инициализация
  syncOrderButtonState();
}

function flyToCart(startRect) {
  const flyingEl = document.createElement("div");
  flyingEl.className = "flying-perfume";
  const cartRect = cartBtn.getBoundingClientRect();
  flyingEl.style.left = (startRect.left + startRect.width / 2 - 25) + "px";
  flyingEl.style.top = (startRect.top + startRect.height / 2 - 32) + "px";
  flyingEl.style.opacity = "1";
  document.body.appendChild(flyingEl);
  flyingEl.offsetWidth;

  flyingEl.style.left = (cartRect.left + cartRect.width / 2 - 25) + "px";
  flyingEl.style.top = (cartRect.top + cartRect.height / 2 - 32) + "px";
  flyingEl.style.transform = "scale(0.2) rotate(360deg)";
  flyingEl.style.opacity = "0";

  setTimeout(() => {
    if (flyingEl.parentNode) flyingEl.parentNode.removeChild(flyingEl);
    cartBtn.classList.add("bump");
    setTimeout(() => cartBtn.classList.remove("bump"), 400);
  }, 1000);
}

if (addToCartBtn) {
  addToCartBtn.addEventListener("click", () => {
    const vol = modalVolume.getAttribute("data-value") || "5";
    const cardEl = document.querySelector(`.product-card[data-name="${CSS.escape(currentProduct.name)}"]`);
    if (cardEl) {
      const rect = cardEl.getBoundingClientRect();
      flyToCart(rect);
    }

    cart.push({
      brand: currentProduct.brand,
      name: currentProduct.name,
      volume: vol
    });
    localStorage.setItem("egi_cart", JSON.stringify(cart));
    updateCartUI();
    closeModal();
  });
}



if (cartBtn) {
  cartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    updateCartUI();
    openModalEl(cartModal);
  });
}
if (closeCartBtn) {
  closeCartBtn.addEventListener("click", () => closeModalEl(cartModal));
}
if (cartModal) {
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) closeModalEl(cartModal);
  });
}

const submitCartOrderLink = document.getElementById("submitCartOrderLink");

if (submitCartOrderLink) {
  submitCartOrderLink.addEventListener("click", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("cartName");
    const contactInput = document.getElementById("cartContact");
    const commentInput = document.getElementById("cartComment");

    const name = nameInput ? nameInput.value.trim() : "";
    const contact = contactInput ? contactInput.value.trim() : "";
    const comment = commentInput ? commentInput.value.trim() : "";

    // Проверка согласия
    const consent = document.getElementById("consentCheckbox");
    if (!consent || !consent.checked) {
      alert("Пожалуйста, подтвердите согласие на обработку персональных данных.");
      return;
    }

    // Валидация
    if (name.length < 2) {
      alert("Пожалуйста, введите ваше имя.");
      return;
    }

    const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
    if (!phoneRegex.test(contact)) {
      alert("Пожалуйста, введите номер полностью: +7 (___) ___-__-__");
      return;
    }

    if (selectedDeliveryMethod === "delivery" && !selectedDeliveryZone) {
      alert("Выберите зону доставки: по Москве или за МКАД.");
      return;
    }
    if (selectedDeliveryMethod === "pickup" && !selectedPickupLocation) {
      alert("Выберите адрес, где вам будет удобно забрать заказ.");
      return;
    }

    // Сборка заказа
    let itemsText = "";
    let totalPrice = 0;
    cart.forEach((item, i) => {
      const price = parseInt(item.volume) * 100;
      totalPrice += price;
      itemsText += `${i + 1}. ${item.brand} — ${item.name} (${item.volume} мл) — ${price.toLocaleString("ru-RU")} ₽\n`;
    });

    const pickupAddress = selectedPickupLocation === "novochercassky"
      ? "Новочеркасский бульвар, 20к1"
      : "Прокатная улица, д. 2";
    const deliverySummary = selectedDeliveryMethod === "pickup"
      ? `Самовывоз — ${pickupAddress}`
      : selectedDeliveryZone === "moscow" ? "Доставка по Москве" : "Доставка за МКАД";
    const orderText = itemsText
      + `\nИтого: ${totalPrice.toLocaleString("ru-RU")} ₽`
      + `\nСпособ получения: ${deliverySummary}`
      + (comment ? `\nКомментарий покупателя: ${comment}` : "");

    // Данные вашей формы
    const YANDEX_FORM_URL = "https://forms.yandex.ru/u/6b014f0bc45c070bf62a1d8c";
    const FIELD_NAME = "answer_short_text_9008994506985490";
    const FIELD_PHONE = "answer_phone_9008994503120124";
    const FIELD_ORDER = "answer_long_text_9008994503473832";

    const params = new URLSearchParams();
    params.set(FIELD_NAME, name);
    params.set(FIELD_PHONE, contact);
    params.set(FIELD_ORDER, orderText);

    const finalUrl = `${YANDEX_FORM_URL}?${params.toString()}`;

    // Открываем в новой вкладке через ссылку (менее блокируется браузером)
    const link = document.createElement("a");
    link.href = finalUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();

    // Очистка
    cart = [];
    localStorage.setItem("egi_cart", JSON.stringify(cart));
    updateCartUI();
    closeModalEl(cartModal);
  });
}
// --- Кнопка скролла Вверх / Вниз ---
if (toTop && scrollIcon) {
  const updateScrollButton = () => {
    const scrollY = window.scrollY;
    const scrollable = document.body.scrollHeight - window.innerHeight;
    const half = scrollable / 2;
    const isSecondHalf = scrollY > half;

    if (scrollY > 50) {
      toTop.classList.add("visible");
    } else {
      toTop.classList.remove("visible");
    }

    if (isSecondHalf) {
      scrollIcon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
      toTop.setAttribute("aria-label", "Прокрутить страницу наверх");
      toTop.title = "Наверх";
      toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollIcon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14m-6.5-6.5L12 19l6.5-6.5"/></svg>';
      toTop.setAttribute("aria-label", "Прокрутить страницу вниз");
      toTop.title = "Вниз";
      toTop.onclick = () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };
  window.addEventListener("scroll", updateScrollButton);
  window.addEventListener("resize", updateScrollButton);
  updateScrollButton();
}

// --- Меню ---
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach(link =>
    link.addEventListener("click", () => nav.classList.remove("open"))
  );
}

// --- АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКА "О НАС" ---
const aboutSection = document.querySelector(".about.section");
if (aboutSection) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target); 
      }
    });
  }, { threshold: 0.2 });
  observer.observe(aboutSection);
}

// --- ГЕНЕРАТОР ФОНОВЫХ ЗВЕЗД ---
function createStars() {
  let starsContainer = document.querySelector(".bg-stars");
  if (!starsContainer) {
    starsContainer = document.createElement("div");
    starsContainer.className = "bg-stars";
    document.body.prepend(starsContainer);
  }
  const starCount = 180;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    if (Math.random() > 0.6) star.classList.add("gold");
    const size = Math.random() * 2.6 + 1.2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    star.style.animationDelay = `${Math.random() * 5}s`;
    starsContainer.appendChild(star);
  }
}

// --- ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ (Пейзажный слайдер) ---
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  const overlay = document.createElement("div");
  overlay.className = "theme-overlay";
  document.body.appendChild(overlay);

  let switching = false;

  themeToggle.addEventListener("click", () => {
    if (switching) return;
    switching = true;

    const goingLight = !document.documentElement.classList.contains("light-theme");

    // Настраиваем цвет фона-оверлея
    overlay.classList.remove("light-bg", "dark-bg");
    overlay.classList.add(goingLight ? "light-bg" : "dark-bg");

    // Блокируем кнопку
    themeToggle.classList.add("switching");

    // Включаем оверлей
    requestAnimationFrame(() => {
      overlay.classList.add("active");
    });

    // Меняем тему (чуть позже, чтобы оверлей успел проявиться)
    setTimeout(() => {
      document.documentElement.classList.toggle("light-theme", goingLight);
      localStorage.setItem("theme", goingLight ? "light" : "dark");
    }, 350);

    // Убираем оверлей
    setTimeout(() => {
      overlay.classList.remove("active");
      themeToggle.classList.remove("switching");
      setTimeout(() => {
        overlay.classList.remove("light-bg", "dark-bg");
        switching = false;
      }, 500);
    }, 400);
  });
}

// Акция 3 + 1 временно отключена после завершения.
// Разметка сохранена HTML-комментарием в index.html; обработчик отключён до повторного запуска.

// Мобильные фильтры
document.addEventListener("DOMContentLoaded", () => {
  const mobileFilterBtn = document.getElementById("mobileFilterBtn");
  const filtersContainer = document.getElementById("filtersContainer");
  
  if (mobileFilterBtn && filtersContainer) {
    mobileFilterBtn.addEventListener("click", () => {
      filtersContainer.classList.toggle("active");
    });
  }
});

// Клик по большому флакону — дрожь
const heroBottle = document.querySelector(".hero .bottle");
if (heroBottle) {
  heroBottle.addEventListener("click", () => {
    heroBottle.classList.remove("shake");
    void heroBottle.offsetWidth;
    heroBottle.classList.add("shake");
    setTimeout(() => heroBottle.classList.remove("shake"), 500);
  });
}

// Запуск
createStars();
updateBrandOptions();
renderProducts();
updateCartUI();

// ==========================================
// ПЛАШКА ДОСТАВКИ (КЛИК НА ТЕЛЕФОНЕ)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const deliveryInfo = document.getElementById("deliveryInfo");
  if (deliveryInfo) {
    // Клик по иконке — переключаем активный класс
    deliveryInfo.addEventListener("click", (e) => {
      e.stopPropagation();
      deliveryInfo.classList.toggle("active");
    });

    // Клик в любом другом месте — закрываем
    document.addEventListener("click", (e) => {
      if (!deliveryInfo.contains(e.target)) {
        deliveryInfo.classList.remove("active");
      }
    });
  }
});

// ==========================================
// COOKIE-БАННЕР
// ==========================================
(function initCookieBanner() {
  const banner = document.getElementById("cookieBanner");
  const accept = document.getElementById("cookieAccept");
  
  if (!banner || !accept) return;

  // Если пользователь уже закрывал информационное уведомление — скрываем его.
  if (localStorage.getItem("cookie_accepted")) {
    banner.style.display = "none";
    return;
  }

  // Если не нажимал — показываем баннер
  banner.style.display = "flex";
  banner.hidden = false;

  // Кнопка только закрывает информационное уведомление; выбор рекламных cookie не запрашивается.
  accept.addEventListener("click", () => {
    localStorage.setItem("cookie_accepted", "1");
    banner.style.display = "none";
  });
})();

// ==========================================
// КНОПКА "ПОДЕЛИТЬСЯ" В МОДАЛКЕ
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const shareBtn = document.getElementById("shareProductBtn");
  
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      // Формируем текст для шаринга
      const productName = document.getElementById("modalProductName").textContent;
      const productBrand = document.getElementById("modalProductBrand").textContent;
      
      // Ссылка на главную страницу каталога (можно сделать глубже, если нужно)
      const shareUrlObject = new URL(window.location.href);
      shareUrlObject.searchParams.set("brand", productBrand);
      shareUrlObject.searchParams.set("aroma", productName);
      shareUrlObject.hash = "";
      const shareUrl = shareUrlObject.toString();
      
      const shareText = `Посмотри этот аромат в EGY.RAI: ${productBrand} — ${productName}`;

      // 1. Пробуем Web Share API (телефоны, Safari, некоторые браузеры)
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'EGY.RAI — Ароматы',
            text: shareText,
            url: shareUrl,
          });
          return; // Успешно поделились, выходим
        } catch (err) {
          // Если пользователь отменил — просто игнорируем
          if (err.name !== 'AbortError') {
            console.error('Ошибка при попытке поделиться:', err);
          }
        }
      }

      // 2. Если Web Share API нет (или произошла ошибка) — копируем в буфер обмена
      const fallbackText = `${shareText}\n${shareUrl}`;
      
      try {
        await navigator.clipboard.writeText(fallbackText);
        
        // Визуальный фидбек: меняем иконку на галочку
        const originalHTML = shareBtn.innerHTML;
        shareBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        shareBtn.style.borderColor = "#10b981"; // Зеленый цвет
        shareBtn.style.color = "#10b981";
        
        setTimeout(() => {
          shareBtn.innerHTML = originalHTML;
          shareBtn.style.borderColor = "";
          shareBtn.style.color = "";
        }, 2000);
        
      } catch (err) {
        // Если и буфер обмена недоступен — показываем алерт
        alert(`Скопируйте ссылку вручную:\n${fallbackText}`);
      }
    });
  }
});

// ==========================================
// ПАРАЛЛАКС ПРИ СКРОЛЛЕ: фон и слой звёзд двигаются вниз
// ==========================================
(function initScrollParallax() {
  const starsContainer = document.querySelector(".bg-stars");
  const sandBg = document.querySelector(".sand-bg-image");
  if (!starsContainer || !sandBg) return;

  const isMobile = () => window.matchMedia("(max-width: 720px)").matches;

  // --- Внутренний слой для фона ---
  let sandLayer = sandBg.querySelector(".sand-parallax-layer");
  if (!sandLayer) {
    sandLayer = document.createElement("div");
    sandLayer.className = "sand-parallax-layer";
    sandBg.appendChild(sandLayer);
  }

  let ticking = false;

  function update() {
    ticking = false;

    if (isMobile()) {
      sandLayer.style.transform = "";
      starsContainer.style.transform = "";
      return;
    }

    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // --- ФОН (ПЕСОК) ---
    const docHeight = document.documentElement.scrollHeight - vh;
    const progress = docHeight > 0 ? scrollY / docHeight : 0;
    const bgShift = -progress * vh * 0.18;
    sandLayer.style.transform = `translate3d(0, ${bgShift}px, 0)`;

        // --- СЛОЙ ЗВЁЗД (двигается точно так же, как фон) ---
    const starsShift = bgShift * 0.7; // Берем тот же сдвиг, что и у фона
    starsContainer.style.transform = `translate3d(0, ${starsShift}px, 0)`;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", update);

  update();
})();
