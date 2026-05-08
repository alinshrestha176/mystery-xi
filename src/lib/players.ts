export interface Player {
  name: string;
  nationality: string;
  age: number;
  position: "FW" | "MF" | "DF" | "GK";
  trophies: number;
  clubs: string[];
}

export interface ComparisonResult {
  name: { value: string; correct: boolean };
  nationality: { value: string; flag: string; correct: boolean };
  position: { value: string; correct: boolean };
  age: { value: number; correct: boolean; direction: "up" | "down" | null; close: boolean };
  trophies: { value: number; correct: boolean; direction: "up" | "down" | null; close: boolean };
  clubs: { value: string[]; shared: string[]; allMatch: boolean };
  teammate: boolean;
}

export const PLAYERS: Player[] = [
  { name: "Lionel Messi", nationality: "Argentina", age: 38, position: "FW", trophies: 46, clubs: ["Barcelona", "PSG", "Inter Miami"] },
  { name: "Cristiano Ronaldo", nationality: "Portugal", age: 41, position: "FW", trophies: 35, clubs: ["Sporting CP", "Manchester United", "Real Madrid", "Juventus", "Al Nassr"] },
  { name: "Kylian Mbappé", nationality: "France", age: 27, position: "FW", trophies: 18, clubs: ["Monaco", "PSG", "Real Madrid"] },
  { name: "Erling Haaland", nationality: "Norway", age: 25, position: "FW", trophies: 9, clubs: ["Molde", "RB Salzburg", "Borussia Dortmund", "Manchester City"] },
  { name: "Mohamed Salah", nationality: "Egypt", age: 33, position: "FW", trophies: 14, clubs: ["Basel", "Chelsea", "Roma", "Liverpool"] },
  { name: "Kevin De Bruyne", nationality: "Belgium", age: 34, position: "MF", trophies: 19, clubs: ["Genk", "Chelsea", "Werder Bremen", "Wolfsburg", "Manchester City", "Napoli"] },
  { name: "Vinicius Junior", nationality: "Brazil", age: 25, position: "FW", trophies: 14, clubs: ["Flamengo", "Real Madrid"] },
  { name: "Jude Bellingham", nationality: "England", age: 22, position: "MF", trophies: 6, clubs: ["Birmingham City", "Borussia Dortmund", "Real Madrid"] },
  { name: "Rodri", nationality: "Spain", age: 29, position: "MF", trophies: 16, clubs: ["Atletico Madrid", "Villarreal", "Manchester City"] },
  { name: "Harry Kane", nationality: "England", age: 32, position: "FW", trophies: 4, clubs: ["Tottenham", "Bayern Munich"] },
  { name: "Robert Lewandowski", nationality: "Poland", age: 37, position: "FW", trophies: 31, clubs: ["Lech Poznan", "Borussia Dortmund", "Bayern Munich", "Barcelona"] },
  { name: "Karim Benzema", nationality: "France", age: 38, position: "FW", trophies: 27, clubs: ["Lyon", "Real Madrid", "Al-Ittihad"] },
  { name: "Luka Modric", nationality: "Croatia", age: 40, position: "MF", trophies: 28, clubs: ["Dinamo Zagreb", "Tottenham", "Real Madrid", "AC Milan"] },
  { name: "Toni Kroos", nationality: "Germany", age: 36, position: "MF", trophies: 34, clubs: ["Bayern Munich", "Bayer Leverkusen", "Real Madrid"] },
  { name: "Sergio Ramos", nationality: "Spain", age: 40, position: "DF", trophies: 26, clubs: ["Sevilla", "Real Madrid", "PSG"] },
  { name: "Virgil van Dijk", nationality: "Netherlands", age: 34, position: "DF", trophies: 9, clubs: ["Groningen", "Celtic", "Southampton", "Liverpool"] },
  { name: "Neymar", nationality: "Brazil", age: 34, position: "FW", trophies: 35, clubs: ["Santos", "Barcelona", "PSG", "Al-Hilal"] },
  { name: "Luis Suarez", nationality: "Uruguay", age: 39, position: "FW", trophies: 28, clubs: ["Nacional", "Groningen", "Ajax", "Liverpool", "Barcelona", "Atletico Madrid", "Gremio", "Inter Miami"] },
  { name: "Antoine Griezmann", nationality: "France", age: 35, position: "FW", trophies: 11, clubs: ["Real Sociedad", "Atletico Madrid", "Barcelona"] },
  { name: "Bruno Fernandes", nationality: "Portugal", age: 31, position: "MF", trophies: 7, clubs: ["Novara", "Udinese", "Sampdoria", "Sporting CP", "Manchester United"] },
  { name: "Bernardo Silva", nationality: "Portugal", age: 31, position: "MF", trophies: 17, clubs: ["Benfica", "Monaco", "Manchester City"] },
  { name: "Joao Cancelo", nationality: "Portugal", age: 31, position: "DF", trophies: 14, clubs: ["Benfica", "Valencia", "Inter Milan", "Juventus", "Manchester City", "Bayern Munich", "Barcelona", "Al-Hilal"] },
  { name: "Bukayo Saka", nationality: "England", age: 24, position: "FW", trophies: 1, clubs: ["Arsenal"] },
  { name: "Phil Foden", nationality: "England", age: 25, position: "MF", trophies: 17, clubs: ["Manchester City"] },
  { name: "Declan Rice", nationality: "England", age: 27, position: "MF", trophies: 2, clubs: ["West Ham", "Arsenal"] },
  { name: "Marcus Rashford", nationality: "England", age: 28, position: "FW", trophies: 5, clubs: ["Manchester United", "Aston Villa", "Barcelona"] },
  { name: "Jadon Sancho", nationality: "England", age: 25, position: "FW", trophies: 5, clubs: ["Manchester City", "Borussia Dortmund", "Manchester United", "Chelsea"] },
  { name: "Trent Alexander-Arnold", nationality: "England", age: 27, position: "DF", trophies: 8, clubs: ["Liverpool", "Real Madrid"] },
  { name: "Jordan Pickford", nationality: "England", age: 31, position: "GK", trophies: 0, clubs: ["Sunderland", "Everton"] },
  { name: "Thibaut Courtois", nationality: "Belgium", age: 33, position: "GK", trophies: 17, clubs: ["Genk", "Chelsea", "Atletico Madrid", "Real Madrid"] },
  { name: "Manuel Neuer", nationality: "Germany", age: 39, position: "GK", trophies: 33, clubs: ["Schalke", "Bayern Munich"] },
  { name: "Alisson Becker", nationality: "Brazil", age: 33, position: "GK", trophies: 9, clubs: ["Internacional", "Roma", "Liverpool"] },
  { name: "Marc-Andre ter Stegen", nationality: "Germany", age: 33, position: "GK", trophies: 17, clubs: ["Borussia Monchengladbach", "Barcelona"] },
  { name: "Andrew Robertson", nationality: "Scotland", age: 31, position: "DF", trophies: 8, clubs: ["Queen's Park", "Dundee United", "Hull City", "Liverpool"] },
  { name: "Joshua Kimmich", nationality: "Germany", age: 30, position: "MF", trophies: 19, clubs: ["RB Leipzig", "Bayern Munich"] },
  { name: "Leroy Sane", nationality: "Germany", age: 29, position: "FW", trophies: 14, clubs: ["Schalke", "Manchester City", "Bayern Munich"] },
  { name: "Marquinhos", nationality: "Brazil", age: 31, position: "DF", trophies: 30, clubs: ["Corinthians", "Roma", "PSG"] },
  { name: "Casemiro", nationality: "Brazil", age: 33, position: "MF", trophies: 25, clubs: ["Sao Paulo", "Real Madrid", "Porto", "Manchester United"] },
  { name: "Thiago Silva", nationality: "Brazil", age: 41, position: "DF", trophies: 23, clubs: ["RS Futebol", "Juventude", "Porto", "Dynamo Moscow", "Fluminense", "AC Milan", "PSG", "Chelsea"] },
  { name: "Riyad Mahrez", nationality: "Algeria", age: 34, position: "FW", trophies: 14, clubs: ["Le Havre", "Quimper", "Leicester City", "Manchester City", "Al-Ahli"] },
  { name: "Sadio Mane", nationality: "Senegal", age: 33, position: "FW", trophies: 13, clubs: ["Metz", "RB Salzburg", "Southampton", "Liverpool", "Bayern Munich", "Al Nassr"] },
  { name: "Achraf Hakimi", nationality: "Morocco", age: 27, position: "DF", trophies: 12, clubs: ["Real Madrid", "Borussia Dortmund", "Inter Milan", "PSG"] },
  { name: "Heung-min Son", nationality: "South Korea", age: 33, position: "FW", trophies: 1, clubs: ["Hamburg", "Bayer Leverkusen", "Tottenham", "LAFC"] },
  { name: "Pedri", nationality: "Spain", age: 23, position: "MF", trophies: 6, clubs: ["Las Palmas", "Barcelona"] },
  { name: "Gavi", nationality: "Spain", age: 21, position: "MF", trophies: 5, clubs: ["Barcelona"] },
  { name: "Lamine Yamal", nationality: "Spain", age: 18, position: "FW", trophies: 4, clubs: ["Barcelona"] },
  { name: "Florian Wirtz", nationality: "Germany", age: 22, position: "MF", trophies: 3, clubs: ["Bayer Leverkusen", "Liverpool"] },
  { name: "Jamal Musiala", nationality: "Germany", age: 22, position: "MF", trophies: 8, clubs: ["Bayern Munich"] },
  { name: "Federico Valverde", nationality: "Uruguay", age: 27, position: "MF", trophies: 14, clubs: ["Penarol", "Real Madrid Castilla", "Deportivo La Coruna", "Real Madrid"] },
  { name: "Eduardo Camavinga", nationality: "France", age: 23, position: "MF", trophies: 11, clubs: ["Rennes", "Real Madrid"] },
  { name: "Aurelien Tchouameni", nationality: "France", age: 25, position: "MF", trophies: 11, clubs: ["Bordeaux", "Monaco", "Real Madrid"] },
];

export const NATIONALITY_FLAGS: Record<string, string> = {
  Argentina: "🇦🇷", Portugal: "🇵🇹", France: "🇫🇷", Norway: "🇳🇴", Egypt: "🇪🇬",
  Belgium: "🇧🇪", Brazil: "🇧🇷", England: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", Spain: "🇪🇸", Poland: "🇵🇱",
  Croatia: "🇭🇷", Germany: "🇩🇪", Netherlands: "🇳🇱", Uruguay: "🇺🇾", Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  Algeria: "🇩🇿", Senegal: "🇸🇳", Morocco: "🇲🇦", "South Korea": "🇰🇷",
};

export function dailySeed(): number {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

export function todayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function pickDailyPlayer(): Player {
  const seed = dailySeed();
  const h = Math.abs(Math.sin(seed) * 10000);
  const idx = Math.floor((h - Math.floor(h)) * PLAYERS.length);
  return PLAYERS[idx];
}

export function getSharedClubs(a: Player, b: Player): string[] {
  return a.clubs.filter((c) => b.clubs.includes(c));
}

export function areTeammates(a: Player, b: Player): boolean {
  return getSharedClubs(a, b).length > 0;
}

export function compareGuess(guess: Player, target: Player): ComparisonResult {
  const ageDiff = guess.age - target.age;
  const trophyDiff = guess.trophies - target.trophies;
  const sharedClubs = getSharedClubs(guess, target);
  return {
    name: { value: guess.name, correct: guess.name === target.name },
    nationality: {
      value: guess.nationality,
      flag: NATIONALITY_FLAGS[guess.nationality] || "🏳",
      correct: guess.nationality === target.nationality,
    },
    position: { value: guess.position, correct: guess.position === target.position },
    age: {
      value: guess.age,
      correct: ageDiff === 0,
      direction: ageDiff === 0 ? null : ageDiff > 0 ? "down" : "up",
      close: Math.abs(ageDiff) <= 2 && ageDiff !== 0,
    },
    trophies: {
      value: guess.trophies,
      correct: trophyDiff === 0,
      direction: trophyDiff === 0 ? null : trophyDiff > 0 ? "down" : "up",
      close: Math.abs(trophyDiff) <= 3 && trophyDiff !== 0,
    },
    clubs: {
      value: guess.clubs,
      shared: sharedClubs,
      allMatch:
        sharedClubs.length === guess.clubs.length &&
        sharedClubs.length === target.clubs.length,
    },
    teammate: areTeammates(guess, target) && guess.name !== target.name,
  };
}

export function buildEmojiGrid(guesses: ComparisonResult[], won: boolean, seed: number): string {
  const header = `Mystery XI #${seed}`;
  const status = won
    ? `Solved in ${guesses.length}/15 🎉`
    : `X/15 — better luck tomorrow`;

  const rows = guesses.map((g) => {
    const player = g.name.correct ? "🟩" : "⬜";
    const nat = g.nationality.correct ? "🟩" : "⬜";
    const pos = g.position.correct ? "🟩" : "⬜";
    const age = g.age.correct ? "🟩" : g.age.close ? "🟨" : "⬜";
    const trph = g.trophies.correct ? "🟩" : g.trophies.close ? "🟨" : "⬜";
    const clubs = g.clubs.allMatch ? "🟩" : g.clubs.shared.length > 0 ? "🟨" : "⬜";
    return `${player}${nat}${pos}${age}${trph}${clubs}`;
  });

  return [header, status, "", ...rows].join("\n");
}
