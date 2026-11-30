export interface JerseyItem {
  id: number;
  league: string;
  club: string;
  name: string;
  price: number; // dalam satuan ribu (misal: 100 = Rp 100.000)
  image?: string;
}

export const JERSEYS: JerseyItem[] = [
  // Liga Amerika Serikat (MLS) (3)
  { id: 500101, league: "Liga Amerika Serikat (MLS)", club: "Inter Miami", name: "Miami Home", price: 95 },
  { id: 500102, league: "Liga Amerika Serikat (MLS)", club: "Inter Miami", name: "Miami Away", price: 105 },
  { id: 500103, league: "Liga Amerika Serikat (MLS)", club: "Inter Miami", name: "Miami 3rd", price: 100 },

  // Liga Arab Saudi (Saudi Pro League) (2)
  { id: 310101, league: "Liga Arab Saudi (Saudi Pro League)", club: "Al Hilal", name: "Al Hilal Home", price: 105 },
  { id: 310201, league: "Liga Arab Saudi (Saudi Pro League)", club: "Al Nassr", name: "Al Nassr Home", price: 100 },

  // Liga Argentina (2)
  { id: 210101, league: "Liga Argentina", club: "Boca Juniors", name: "Boca Home", price: 105, image: "/jerseys/210101.webp", },
  { id: 210102, league: "Liga Argentina", club: "Boca Juniors", name: "Boca Away", price: 105, image: "/jerseys/210102.webp", },

  // Liga Belanda (Eredivisie) (3)
  { id: 140101, league: "Liga Belanda (Eredivisie)", club: "Ajax", name: "Ajax Home", price: 100, image: "/jerseys/140101.webp", },
  { id: 140102, league: "Liga Belanda (Eredivisie)", club: "Ajax", name: "Ajax Away", price: 100, image: "/jerseys/140102.webp", },
  { id: 140103, league: "Liga Belanda (Eredivisie)", club: "Ajax", name: "Ajax 3rd", price: 100, image: "/jerseys/140103.webp", },

  // Liga Brasil (Brasileirão Série A) (5)
  { id: 200101, league: "Liga Brasil (Brasileirão Série A)", club: "Corinthians", name: "Corinthians Home", price: 100, image: "/jerseys/200101.webp", },
  { id: 200102, league: "Liga Brasil (Brasileirão Série A)", club: "Corinthians", name: "Corinthians Away", price: 100 },
  { id: 200201, league: "Liga Brasil (Brasileirão Série A)", club: "Santos", name: "Santos Home (polos)", price: 100, image: "/jerseys/200201.webp", },
  { id: 200211, league: "Liga Brasil (Brasileirão Série A)", club: "Santos", name: "Santos Home (Sponsor)", price: 110 },
  { id: 200301, league: "Liga Brasil (Brasileirão Série A)", club: "Sao Paulo", name: "Sao Paolo Home", price: 110, image: "/jerseys/200301.webp", },

  // Liga Indonesia (4)
  { id: 300102, league: "Liga Indonesia", club: "Bali United", name: "Bali Away", price: 110 },
  { id: 300103, league: "Liga Indonesia", club: "Bali United", name: "Bali 3rd", price: 110 },
  { id: 300201, league: "Liga Indonesia", club: "Persija", name: "Persija Home", price: 105, image: "/jerseys/300201.webp",  },
  { id: 300202, league: "Liga Indonesia", club: "Persija", name: "Persija Away", price: 105 },

  // Liga Inggris (Premier League) (36)
  { id: 100101, league: "Liga Inggris (Premier League)", club: "Arsenal", name: "Arsenal Home", price: 95 },
  { id: 100102, league: "Liga Inggris (Premier League)", club: "Arsenal", name: "Arsenal Away", price: 100 },
  { id: 100103, league: "Liga Inggris (Premier League)", club: "Arsenal", name: "Arsenal 3rd", price: 100 },
  { id: 100110, league: "Liga Inggris (Premier League)", club: "Arsenal", name: "Arsenal GK", price: 100 },
  { id: 100201, league: "Liga Inggris (Premier League)", club: "Aston Villa", name: "Aston Villa Home (polos)", price: 95 },
  { id: 100221, league: "Liga Inggris (Premier League)", club: "Aston Villa", name: "Aston Villa Home (Sponsor)", price: 105 },
  { id: 100301, league: "Liga Inggris (Premier League)", club: "Bournemouth", name: "Bournemouth Home", price: 100 },
  { id: 100401, league: "Liga Inggris (Premier League)", club: "Brighton", name: "Brighton Home", price: 95 },
  { id: 100501, league: "Liga Inggris (Premier League)", club: "Chelsea", name: "Chelsea Home", price: 95 },
  { id: 100502, league: "Liga Inggris (Premier League)", club: "Chelsea", name: "Chelsea Away", price: 100 },
  { id: 100503, league: "Liga Inggris (Premier League)", club: "Chelsea", name: "Chelsea 3rb", price: 100 },
  { id: 100602, league: "Liga Inggris (Premier League)", club: "Crystal Palace", name: "Crystal Palace Away", price: 95 },
  { id: 100701, league: "Liga Inggris (Premier League)", club: "Everton", name: "Everton Home", price: 100 },
  { id: 100801, league: "Liga Inggris (Premier League)", club: "Hull City", name: "Hull City Home", price: 100 },
  { id: 100901, league: "Liga Inggris (Premier League)", club: "Ipswich Town", name: "Ipswich Town Home", price: 100 },
  { id: 101002, league: "Liga Inggris (Premier League)", club: "Leeds United", name: "Leeds United Away", price: 115 },
  { id: 101001, league: "Liga Inggris (Premier League)", club: "Leeds United", name: "Leeds United Home", price: 100 },
  { id: 101101, league: "Liga Inggris (Premier League)", club: "Liverpool", name: "Liverpool Home", price: 100 },
  { id: 101102, league: "Liga Inggris (Premier League)", club: "Liverpool", name: "Liverpool Away", price: 100 },
  { id: 101103, league: "Liga Inggris (Premier League)", club: "Liverpool", name: "Liverpool 3rd", price: 105 },
  { id: 101201, league: "Liga Inggris (Premier League)", club: "Manchester City", name: "City Home", price: 95 },
  { id: 101202, league: "Liga Inggris (Premier League)", club: "Manchester City", name: "City Away", price: 95 },
  { id: 101203, league: "Liga Inggris (Premier League)", club: "Manchester City", name: "City 3rd", price: 100 },
  { id: 101204, league: "Liga Inggris (Premier League)", club: "Manchester City", name: "City 4th", price: 100 },
  { id: 101301, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU Home", price: 95 },
  { id: 101302, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU Away", price: 85 },
  { id: 101303, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU 3rd", price: 90 },
  { id: 101311, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU GK Pink", price: 100 },
  { id: 101312, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU GK Yellow", price: 100 },
  { id: 101313, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU GK Hitam", price: 100 },
  { id: 101401, league: "Liga Inggris (Premier League)", club: "Newcastle", name: "Newcastle Home", price: 100 },
  { id: 101402, league: "Liga Inggris (Premier League)", club: "Newcastle", name: "Newcastle Away", price: 100 },
  { id: 101501, league: "Liga Inggris (Premier League)", club: "Tottenham", name: "Spurs Home", price: 100 },
  { id: 101502, league: "Liga Inggris (Premier League)", club: "Tottenham", name: "Spurs Away", price: 90 },
  { id: 101601, league: "Liga Inggris (Premier League)", club: "West Ham", name: "West Ham Home", price: 100 },
  { id: 101701, league: "Liga Inggris (Premier League)", club: "Wolves", name: "Wolves Away", price: 100 },

  // Liga Italia (Serie A) (27)
  { id: 110101, league: "Liga Italia (Serie A)", club: "AC Milan", name: "Milan Home", price: 95 },
  { id: 110102, league: "Liga Italia (Serie A)", club: "AC Milan", name: "Milan Away", price: 95 },
  { id: 110103, league: "Liga Italia (Serie A)", club: "AC Milan", name: "Milan 3rd", price: 95 },
  { id: 110201, league: "Liga Italia (Serie A)", club: "AS Roma", name: "Roma Home", price: 95 },
  { id: 110202, league: "Liga Italia (Serie A)", club: "AS Roma", name: "Roma Away", price: 95 },
  { id: 110222, league: "Liga Italia (Serie A)", club: "AS Roma", name: "Roma Away (Polos)", price: 105 },
  { id: 110301, league: "Liga Italia (Serie A)", club: "Bologna", name: "Bologna Home", price: 110 },
  { id: 110401, league: "Liga Italia (Serie A)", club: "Como", name: "Como Home", price: 110 },
  { id: 110402, league: "Liga Italia (Serie A)", club: "Como", name: "Como Away", price: 120 },
  { id: 110421, league: "Liga Italia (Serie A)", club: "Como", name: "Como Home (Deluxe)", price: 130 },
  { id: 110501, league: "Liga Italia (Serie A)", club: "Fiorentina", name: "Fiorentina Home", price: 100 },
  { id: 110601, league: "Liga Italia (Serie A)", club: "Genoa", name: "Genoa Home", price: 95 },
  { id: 110701, league: "Liga Italia (Serie A)", club: "Inter Milan", name: "Inter Milan Home", price: 95 },
  { id: 110702, league: "Liga Italia (Serie A)", club: "Inter Milan", name: "Inter Milan Away", price: 100 },
  { id: 110703, league: "Liga Italia (Serie A)", club: "Inter Milan", name: "Inter Milan 3rd", price: 100 },
  { id: 110801, league: "Liga Italia (Serie A)", club: "Juventus", name: "Juve Home", price: 90 },
  { id: 110802, league: "Liga Italia (Serie A)", club: "Juventus", name: "Juve Away", price: 95 },
  { id: 110803, league: "Liga Italia (Serie A)", club: "Juventus", name: "Juve 3rd", price: 95 },
  { id: 110901, league: "Liga Italia (Serie A)", club: "Lazio", name: "Lazio Home", price: 100 },
  { id: 111001, league: "Liga Italia (Serie A)", club: "Lecce", name: "Lecce Home", price: 115 },
  { id: 111101, league: "Liga Italia (Serie A)", club: "Napoli", name: "Napoli Home", price: 105 },
  { id: 111102, league: "Liga Italia (Serie A)", club: "Napoli", name: "Napoli Away", price: 105 },
  { id: 111201, league: "Liga Italia (Serie A)", club: "Parma", name: "Parma Home", price: 105 },
  { id: 111202, league: "Liga Italia (Serie A)", club: "Parma", name: "Parma Away", price: 105 },
  { id: 111301, league: "Liga Italia (Serie A)", club: "Torino", name: "Torino Home", price: 115 },
  { id: 111401, league: "Liga Italia (Serie A)", club: "Udinese", name: "Udinese Home", price: 110 },
  { id: 111502, league: "Liga Italia (Serie A)", club: "Venezia", name: "Venezia Away", price: 100 },

  // Liga Jepang (J1 League) (1)
  { id: 320101, league: "Liga Jepang (J1 League)", club: "Yokohama F. Marinos", name: "Yokohama Home", price: 100 },

  // Liga Jerman (Bundesliga) (7)
  { id: 130101, league: "Liga Jerman (Bundesliga)", club: "Bayern Munich", name: "Muenchen Home", price: 95 },
  { id: 130102, league: "Liga Jerman (Bundesliga)", club: "Bayern Munich", name: "Muenchen Away", price: 100 },
  { id: 130103, league: "Liga Jerman (Bundesliga)", club: "Bayern Munich", name: "Muenchen 3rd", price: 100 },
  { id: 130201, league: "Liga Jerman (Bundesliga)", club: "Borussia Dortmund", name: "Dortmund Home", price: 100 },
  { id: 130202, league: "Liga Jerman (Bundesliga)", club: "Borussia Dortmund", name: "Dortmund Away", price: 95 },
  { id: 130301, league: "Liga Jerman (Bundesliga)", club: "Eintracht Frankfurt", name: "Frankfurt Home", price: 95 },
  { id: 130401, league: "Liga Jerman (Bundesliga)", club: "Wolfsburg", name: "Wolfsburg Home", price: 95 },

  // Liga Portugal (Liga Portugal) (1)
  { id: 160102, league: "Liga Portugal (Liga Portugal)", club: "FC Porto", name: "Porto Away", price: 100 },

  // Liga Prancis (Ligue 1) (6)
  { id: 150101, league: "Liga Prancis (Ligue 1)", club: "AS Monaco", name: "AS Monaco Home", price: 100 },
  { id: 150201, league: "Liga Prancis (Ligue 1)", club: "Lyon", name: "Lyon Home", price: 100 },
  { id: 150301, league: "Liga Prancis (Ligue 1)", club: "Marseille", name: "Marseille Home", price: 100 },
  { id: 150302, league: "Liga Prancis (Ligue 1)", club: "Marseille", name: "Marseille Away", price: 100 },
  { id: 150401, league: "Liga Prancis (Ligue 1)", club: "PSG", name: "PSG Home", price: 95 },
  { id: 150402, league: "Liga Prancis (Ligue 1)", club: "PSG", name: "PSG Away", price: 95 },

  // Liga Spanyol (La Liga) (17)
  { id: 120101, league: "Liga Spanyol (La Liga)", club: "Athletic Bilbao", name: "Bilbao Home", price: 105 },
  { id: 120201, league: "Liga Spanyol (La Liga)", club: "Atletico Madrid", name: "ATM Home", price: 100 },
  { id: 120202, league: "Liga Spanyol (La Liga)", club: "Atletico Madrid", name: "ATM Away", price: 100 },
  { id: 120303, league: "Liga Spanyol (La Liga)", club: "Barcelona", name: "Barca 3rd", price: 105 },
  { id: 120304, league: "Liga Spanyol (La Liga)", club: "Barcelona", name: "Barca 4th", price: 95 },
  { id: 120302, league: "Liga Spanyol (La Liga)", club: "Barcelona", name: "Barca Away", price: 105 },
  { id: 120301, league: "Liga Spanyol (La Liga)", club: "Barcelona", name: "Barca Home", price: 105 },
  { id: 120311, league: "Liga Spanyol (La Liga)", club: "Barcelona", name: "Barca GK Grey", price: 95 },
  { id: 120401, league: "Liga Spanyol (La Liga)", club: "Celta Vigo", name: "Celta Vigo Home", price: 110 },
  { id: 120501, league: "Liga Spanyol (La Liga)", club: "Deportivo", name: "Deportivo Home", price: 110 },
  { id: 120601, league: "Liga Spanyol (La Liga)", club: "Levante", name: "Levante Home", price: 100 },
  { id: 120702, league: "Liga Spanyol (La Liga)", club: "Real Betis", name: "Real Betis Away", price: 105 },
  { id: 120701, league: "Liga Spanyol (La Liga)", club: "Real Betis", name: "Real Betis Home", price: 110 },
  { id: 120801, league: "Liga Spanyol (La Liga)", club: "Real Madrid", name: "Madrid Home", price: 105 },
  { id: 120802, league: "Liga Spanyol (La Liga)", club: "Real Madrid", name: "Madrid Away", price: 105 },
  { id: 120803, league: "Liga Spanyol (La Liga)", club: "Real Madrid", name: "Madrid 3rd", price: 105 },
  { id: 120901, league: "Liga Spanyol (La Liga)", club: "Valencia", name: "Valencia Home", price: 100 },

  // Liga Ukraina (1)
  { id: 170101, league: "Liga Ukraina", club: "Shakhtar Donetsk", name: "Shakhtar Home", price: 100 },

  // Retro (2)
  { id: 800101, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU Treble", price: 165 },
  { id: 800106, league: "Liga Inggris (Premier League)", club: "Manchester United", name: "MU Treble LS", price: 190 },
];
