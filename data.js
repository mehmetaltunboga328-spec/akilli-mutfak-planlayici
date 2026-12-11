// Türkiye'deki 5 aktif marketin (ŞOK, BİM, A101, Migros, Çağdaş) temel ürün fiyatları (TL)
const MARKET_CATALOG = {
    pirinc: { name: "Pirinç (1 kg)", cat: "Bakliyat & Tahıl", prices: { SOK: 49, BIM: 48, A101: 50, MIGROS: 62, CAGDAS: 58 } },
    bulgur: { name: "Pilavlık Bulgur (1 kg)", cat: "Bakliyat & Tahıl", prices: { SOK: 29, BIM: 28, A101: 29, MIGROS: 36, CAGDAS: 34 } },
    makarna: { name: "Makarna (500 g)", cat: "Bakliyat & Tahıl", prices: { SOK: 18, BIM: 17, A101: 18, MIGROS: 24, CAGDAS: 22 } },
    mercimek: { name: "Kırmızı Mercimek (1 kg)", cat: "Bakliyat & Tahıl", prices: { SOK: 42, BIM: 41, A101: 42, MIGROS: 52, CAGDAS: 49 } },
    nohut: { name: "Nohut (1 kg)", cat: "Bakliyat & Tahıl", prices: { SOK: 54, BIM: 52, A101: 55, MIGROS: 68, CAGDAS: 64 } },
    un: { name: "Buğday Unu (1 kg)", cat: "Bakliyat & Tahıl", prices: { SOK: 24, BIM: 23, A101: 24, MIGROS: 31, CAGDAS: 29 } },
    yulaf: { name: "Yulaf Ezmesi (500 g)", cat: "Bakliyat & Tahıl", prices: { SOK: 34, BIM: 32, A101: 35, MIGROS: 44, CAGDAS: 42 } },

    patates: { name: "Patates (1 kg)", cat: "Sebze & Meyve", prices: { SOK: 19, BIM: 18, A101: 19, MIGROS: 24, CAGDAS: 21 } },
    sogan: { name: "Kuru Soğan (1 kg)", cat: "Sebze & Meyve", prices: { SOK: 16, BIM: 15, A101: 16, MIGROS: 21, CAGDAS: 18 } },
    havuc: { name: "Havuç (1 kg)", cat: "Sebze & Meyve", prices: { SOK: 22, BIM: 21, A101: 22, MIGROS: 28, CAGDAS: 25 } },
    domates: { name: "Domates (1 kg)", cat: "Sebze & Meyve", prices: { SOK: 34, BIM: 32, A101: 35, MIGROS: 42, CAGDAS: 38 } },
    biber: { name: "Yeşil / Kapya Biber (500 g)", cat: "Sebze & Meyve", prices: { SOK: 28, BIM: 27, A101: 29, MIGROS: 35, CAGDAS: 32 } },
    kabak: { name: "Kabak (1 kg)", cat: "Sebze & Meyve", prices: { SOK: 26, BIM: 25, A101: 27, MIGROS: 33, CAGDAS: 30 } },
    sarimsak: { name: "Sarımsak (250 g)", cat: "Sebze & Meyve", prices: { SOK: 35, BIM: 34, A101: 36, MIGROS: 42, CAGDAS: 39 } },

    tavuk_gogus: { name: "Tavuk Göğsü (1 kg)", cat: "Et, Tavuk & Şarküteri", prices: { SOK: 185, BIM: 182, A101: 188, MIGROS: 215, CAGDAS: 199 } },
    kiyma: { name: "Dana Kıyma (500 g)", cat: "Et, Tavuk & Şarküteri", prices: { SOK: 235, BIM: 229, A101: 239, MIGROS: 265, CAGDAS: 249 } },
    ton_baligi: { name: "Ton Balığı (2x160 g)", cat: "Et, Tavuk & Şarküteri", prices: { SOK: 95, BIM: 92, A101: 96, MIGROS: 118, CAGDAS: 110 } },
    yumurta: { name: "Yumurta (15'li)", cat: "Et, Tavuk & Şarküteri", prices: { SOK: 72, BIM: 69, A101: 71, MIGROS: 84, CAGDAS: 79 } },

    yogurt: { name: "Yoğurt (1 kg)", cat: "Süt Ürünleri & Kahvaltılık", prices: { SOK: 44, BIM: 42, A101: 43, MIGROS: 54, CAGDAS: 49 } },
    sut: { name: "Süt (1 L)", cat: "Süt Ürünleri & Kahvaltılık", prices: { SOK: 31, BIM: 29, A101: 30, MIGROS: 38, CAGDAS: 35 } },
    kasar: { name: "Taze Kaşar (400 g)", cat: "Süt Ürünleri & Kahvaltılık", prices: { SOK: 115, BIM: 112, A101: 116, MIGROS: 135, CAGDAS: 128 } },
    tereyagi: { name: "Tereyağı (250 g)", cat: "Süt Ürünleri & Kahvaltılık", prices: { SOK: 92, BIM: 89, A101: 94, MIGROS: 110, CAGDAS: 102 } },

    salca: { name: "Domates Salçası (830 g)", cat: "Temel Yağ & Sos", prices: { SOK: 42, BIM: 39, A101: 41, MIGROS: 52, CAGDAS: 48 } },
    zeytinyagi: { name: "Zeytinyağı / Ayçiçek Yağı (1 L)", cat: "Temel Yağ & Sos", prices: { SOK: 78, BIM: 75, A101: 77, MIGROS: 92, CAGDAS: 86 } },
    tortilla: { name: "Lavaş / Tortilla Ekmeği (8'li)", cat: "Bakliyat & Tahıl", prices: { SOK: 36, BIM: 34, A101: 35, MIGROS: 45, CAGDAS: 42 } },
    cikolata: { name: "Bitter / Sütlü Çikolata (80 g)", cat: "Tatlı Malzemeleri", prices: { SOK: 32, BIM: 29, A101: 31, MIGROS: 39, CAGDAS: 36 } },
    seker: { name: "Toz Şeker (1 kg)", cat: "Tatlı Malzemeleri", prices: { SOK: 36, BIM: 35, A101: 36, MIGROS: 44, CAGDAS: 41 } }
};

const RECIPES = [
    {
        name: "Airfryer / Fırın Baharatlı Tavuk & Sebze Tepsisi",
        style: ["protein", "healthy"],
        equipment: ["firin", "airfryer"],
        desc: "Küp doğranmış tavuk göğsü, patates ve havuçların az yağ ve baharatla kızartıldığı yüksek proteinli fit öğün.",
        items: ["tavuk_gogus", "patates", "havuc", "zeytinyagi", "yogurt"]
    },
    {
        name: "Sebzeli Tavuklu Pirinç Pilavı (Sporcu Tabağı)",
        style: ["protein", "carb"],
        equipment: ["ocak"],
        desc: "Havuç ve soğanla sotelenmiş tavuk göğsü eşliğinde tane tane pirinç pilavı ve yoğurt.",
        items: ["tavuk_gogus", "pirinc", "havuc", "sogan", "tereyagi", "yogurt"]
    },
    {
        name: "Ev Yapımı Çıtır Tavuk Wrap (Fast Food)",
        style: ["fastfood", "protein"],
        equipment: ["ocak", "airfryer", "tost"],
        desc: "Baharatlı tavuk şeritleri, domates, biber ve erimiş kaşar peynirinin lavaş arasında kızartılmış hali.",
        items: ["tavuk_gogus", "tortilla", "kasar", "domates", "biber", "yogurt"]
    },
    {
        name: "Kıymalı Fırın Patates Oturtma",
        style: ["protein", "carb"],
        equipment: ["firin", "ocak"],
        desc: "Halka doğranmış patateslerin üzerine salçalı kavrulmuş kıyma ve domates-biber sosuyla fırınlanan klasik ev yemeği.",
        items: ["kiyma", "patates", "sogan", "domates", "biber", "salca"]
    },
    {
        name: "Kremalı Domates Soslu & Kaşarlı Makarna",
        style: ["carb", "fastfood"],
        equipment: ["ocak"],
        desc: "Salça, sarımsak, süt ve rendelenmiş kaşar peyniriyle kıvam alan pratik ve ekonomik öğrenci klasiği.",
        items: ["makarna", "salca", "sut", "kasar", "sarimsak", "tereyagi"]
    },
    {
        name: "Süzme Kırmızı Mercimek Çorbası & Fırın Mücver",
        style: ["healthy"],
        equipment: ["ocak", "firin", "airfryer"],
        desc: "Havuçlu ve patatesli klasik mercimek çorbası yanında fırında yağsız kabak mücver.",
        items: ["mercimek", "havuc", "patates", "sogan", "kabak", "yumurta", "un"]
    },
    {
        name: "Ton Balıklı & Nohutlu Akdeniz Kasesi",
        style: ["healthy", "protein"],
        equipment: ["ocak"],
        desc: "Pişirme gerektirmeyen, haşlanmış nohut, ton balığı, domates ve zeytinyağlı yüksek proteinli salata kasesi.",
        items: ["ton_baligi", "nohut", "domates", "sogan", "zeytinyagi"]
    },
    {
        name: "Ev Yapımı Çikolatalı Sufle / Islak Kek",
        style: ["dessert"],
        equipment: ["firin", "airfryer", "ocak"],
        desc: "Yumurta, süt, un ve eritilmiş çikolata ile 15 dakikada hazırlanan sıcak çikolatalı tatlı.",
        items: ["yumurta", "sut", "un", "seker", "cikolata", "tereyagi"]
    }
];
