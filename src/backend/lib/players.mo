import Types "../types/players";
import List "mo:core/List";
import Order "mo:core/Order";

module {
  public type Player = Types.Player;
  public type PlayerId = Types.PlayerId;

  let nhlData : [Types.Player] = [
    {
      id = 1; name = "Connor McDavid"; team = "EDM"; position = #Center; jerseyNumber = 97;
      stats = { goals = 32; assists = 67; points = 99; gamesPlayed = 70; plusMinus = 18; penaltyMinutes = 24; powerPlayGoals = 12; powerPlayAssists = 26; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 248; shootingPercentage = 12.9; gameWinningGoals = 6; overtimeGoals = 3 };
    },
    {
      id = 2; name = "Nathan MacKinnon"; team = "COL"; position = #Center; jerseyNumber = 29;
      stats = { goals = 30; assists = 64; points = 94; gamesPlayed = 71; plusMinus = 22; penaltyMinutes = 32; powerPlayGoals = 10; powerPlayAssists = 24; shortHandedGoals = 0; shortHandedAssists = 1; shotsOnGoal = 262; shootingPercentage = 11.5; gameWinningGoals = 7; overtimeGoals = 2 };
    },
    {
      id = 3; name = "Nikita Kucherov"; team = "TBL"; position = #RightWing; jerseyNumber = 86;
      stats = { goals = 28; assists = 62; points = 90; gamesPlayed = 69; plusMinus = 16; penaltyMinutes = 20; powerPlayGoals = 11; powerPlayAssists = 22; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 196; shootingPercentage = 14.3; gameWinningGoals = 5; overtimeGoals = 1 };
    },
    {
      id = 4; name = "Leon Draisaitl"; team = "EDM"; position = #Center; jerseyNumber = 29;
      stats = { goals = 35; assists = 52; points = 87; gamesPlayed = 72; plusMinus = 12; penaltyMinutes = 42; powerPlayGoals = 14; powerPlayAssists = 18; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 230; shootingPercentage = 15.2; gameWinningGoals = 8; overtimeGoals = 2 };
    },
    {
      id = 5; name = "Auston Matthews"; team = "TOR"; position = #Center; jerseyNumber = 34;
      stats = { goals = 40; assists = 44; points = 84; gamesPlayed = 68; plusMinus = 8; penaltyMinutes = 18; powerPlayGoals = 15; powerPlayAssists = 16; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 276; shootingPercentage = 14.5; gameWinningGoals = 9; overtimeGoals = 2 };
    },
    {
      id = 6; name = "David Pastrnak"; team = "BOS"; position = #RightWing; jerseyNumber = 88;
      stats = { goals = 38; assists = 44; points = 82; gamesPlayed = 70; plusMinus = 14; penaltyMinutes = 28; powerPlayGoals = 16; powerPlayAssists = 14; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 258; shootingPercentage = 14.7; gameWinningGoals = 7; overtimeGoals = 3 };
    },
    {
      id = 7; name = "Jason Robertson"; team = "DAL"; position = #LeftWing; jerseyNumber = 21;
      stats = { goals = 34; assists = 46; points = 80; gamesPlayed = 71; plusMinus = 20; penaltyMinutes = 22; powerPlayGoals = 12; powerPlayAssists = 18; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 220; shootingPercentage = 15.5; gameWinningGoals = 6; overtimeGoals = 1 };
    },
    {
      id = 8; name = "Brad Marchand"; team = "BOS"; position = #LeftWing; jerseyNumber = 63;
      stats = { goals = 26; assists = 52; points = 78; gamesPlayed = 69; plusMinus = 17; penaltyMinutes = 54; powerPlayGoals = 8; powerPlayAssists = 20; shortHandedGoals = 2; shortHandedAssists = 1; shotsOnGoal = 184; shootingPercentage = 14.1; gameWinningGoals = 5; overtimeGoals = 2 };
    },
    {
      id = 9; name = "Mikko Rantanen"; team = "COL"; position = #RightWing; jerseyNumber = 96;
      stats = { goals = 32; assists = 44; points = 76; gamesPlayed = 70; plusMinus = 15; penaltyMinutes = 26; powerPlayGoals = 11; powerPlayAssists = 16; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 208; shootingPercentage = 15.4; gameWinningGoals = 6; overtimeGoals = 1 };
    },
    {
      id = 10; name = "Elias Pettersson"; team = "VAN"; position = #Center; jerseyNumber = 40;
      stats = { goals = 28; assists = 47; points = 75; gamesPlayed = 72; plusMinus = 10; penaltyMinutes = 30; powerPlayGoals = 10; powerPlayAssists = 18; shortHandedGoals = 0; shortHandedAssists = 1; shotsOnGoal = 196; shootingPercentage = 14.3; gameWinningGoals = 5; overtimeGoals = 2 };
    },
    {
      id = 11; name = "Mitch Marner"; team = "TOR"; position = #RightWing; jerseyNumber = 16;
      stats = { goals = 20; assists = 54; points = 74; gamesPlayed = 71; plusMinus = 9; penaltyMinutes = 14; powerPlayGoals = 7; powerPlayAssists = 22; shortHandedGoals = 1; shortHandedAssists = 2; shotsOnGoal = 162; shootingPercentage = 12.3; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 12; name = "Matthew Tkachuk"; team = "FLA"; position = #LeftWing; jerseyNumber = 19;
      stats = { goals = 24; assists = 49; points = 73; gamesPlayed = 70; plusMinus = 13; penaltyMinutes = 66; powerPlayGoals = 9; powerPlayAssists = 19; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 186; shootingPercentage = 12.9; gameWinningGoals = 5; overtimeGoals = 3 };
    },
    {
      id = 13; name = "Cale Makar"; team = "COL"; position = #Defense; jerseyNumber = 8;
      stats = { goals = 18; assists = 54; points = 72; gamesPlayed = 70; plusMinus = 24; penaltyMinutes = 16; powerPlayGoals = 8; powerPlayAssists = 22; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 196; shootingPercentage = 9.2; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 14; name = "Brayden Point"; team = "TBL"; position = #Center; jerseyNumber = 21;
      stats = { goals = 32; assists = 38; points = 70; gamesPlayed = 68; plusMinus = 11; penaltyMinutes = 24; powerPlayGoals = 10; powerPlayAssists = 14; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 202; shootingPercentage = 15.8; gameWinningGoals = 6; overtimeGoals = 2 };
    },
    {
      id = 15; name = "Tage Thompson"; team = "BUF"; position = #Center; jerseyNumber = 72;
      stats = { goals = 36; assists = 33; points = 69; gamesPlayed = 72; plusMinus = -2; penaltyMinutes = 34; powerPlayGoals = 13; powerPlayAssists = 12; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 246; shootingPercentage = 14.6; gameWinningGoals = 7; overtimeGoals = 1 };
    },
    {
      id = 16; name = "Sebastian Aho"; team = "CAR"; position = #Center; jerseyNumber = 20;
      stats = { goals = 30; assists = 38; points = 68; gamesPlayed = 71; plusMinus = 16; penaltyMinutes = 22; powerPlayGoals = 11; powerPlayAssists = 14; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 210; shootingPercentage = 14.3; gameWinningGoals = 5; overtimeGoals = 2 };
    },
    {
      id = 17; name = "Kirill Kaprizov"; team = "MIN"; position = #LeftWing; jerseyNumber = 97;
      stats = { goals = 30; assists = 37; points = 67; gamesPlayed = 69; plusMinus = 7; penaltyMinutes = 28; powerPlayGoals = 10; powerPlayAssists = 14; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 204; shootingPercentage = 14.7; gameWinningGoals = 5; overtimeGoals = 2 };
    },
    {
      id = 18; name = "Roman Josi"; team = "NSH"; position = #Defense; jerseyNumber = 59;
      stats = { goals = 16; assists = 50; points = 66; gamesPlayed = 71; plusMinus = 4; penaltyMinutes = 26; powerPlayGoals = 6; powerPlayAssists = 24; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 182; shootingPercentage = 8.8; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 19; name = "Jake Guentzel"; team = "TBL"; position = #LeftWing; jerseyNumber = 59;
      stats = { goals = 28; assists = 37; points = 65; gamesPlayed = 70; plusMinus = 9; penaltyMinutes = 16; powerPlayGoals = 10; powerPlayAssists = 14; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 190; shootingPercentage = 14.7; gameWinningGoals = 5; overtimeGoals = 1 };
    },
    {
      id = 20; name = "Roope Hintz"; team = "DAL"; position = #Center; jerseyNumber = 24;
      stats = { goals = 28; assists = 36; points = 64; gamesPlayed = 72; plusMinus = 18; penaltyMinutes = 20; powerPlayGoals = 9; powerPlayAssists = 12; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 188; shootingPercentage = 14.9; gameWinningGoals = 5; overtimeGoals = 2 };
    },
    {
      id = 21; name = "Mark Scheifele"; team = "WPG"; position = #Center; jerseyNumber = 55;
      stats = { goals = 26; assists = 37; points = 63; gamesPlayed = 71; plusMinus = 6; penaltyMinutes = 30; powerPlayGoals = 9; powerPlayAssists = 14; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 194; shootingPercentage = 13.4; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 22; name = "Aleksander Barkov"; team = "FLA"; position = #Center; jerseyNumber = 16;
      stats = { goals = 22; assists = 40; points = 62; gamesPlayed = 69; plusMinus = 14; penaltyMinutes = 18; powerPlayGoals = 8; powerPlayAssists = 16; shortHandedGoals = 2; shortHandedAssists = 1; shotsOnGoal = 174; shootingPercentage = 12.6; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 23; name = "Anze Kopitar"; team = "LAK"; position = #Center; jerseyNumber = 11;
      stats = { goals = 20; assists = 41; points = 61; gamesPlayed = 72; plusMinus = 10; penaltyMinutes = 12; powerPlayGoals = 6; powerPlayAssists = 16; shortHandedGoals = 2; shortHandedAssists = 1; shotsOnGoal = 164; shootingPercentage = 12.2; gameWinningGoals = 4; overtimeGoals = 0 };
    },
    {
      id = 24; name = "William Karlsson"; team = "VGK"; position = #Center; jerseyNumber = 71;
      stats = { goals = 26; assists = 34; points = 60; gamesPlayed = 71; plusMinus = 12; penaltyMinutes = 14; powerPlayGoals = 8; powerPlayAssists = 12; shortHandedGoals = 2; shortHandedAssists = 1; shotsOnGoal = 178; shootingPercentage = 14.6; gameWinningGoals = 5; overtimeGoals = 1 };
    },
    {
      id = 25; name = "Alex DeBrincat"; team = "DET"; position = #RightWing; jerseyNumber = 93;
      stats = { goals = 32; assists = 27; points = 59; gamesPlayed = 70; plusMinus = 3; penaltyMinutes = 16; powerPlayGoals = 12; powerPlayAssists = 10; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 214; shootingPercentage = 15.0; gameWinningGoals = 6; overtimeGoals = 2 };
    },
    {
      id = 26; name = "Rickard Rakell"; team = "PIT"; position = #Center; jerseyNumber = 67;
      stats = { goals = 26; assists = 32; points = 58; gamesPlayed = 72; plusMinus = 4; penaltyMinutes = 22; powerPlayGoals = 9; powerPlayAssists = 11; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 186; shootingPercentage = 14.0; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 27; name = "Jack Hughes"; team = "NJD"; position = #Center; jerseyNumber = 86;
      stats = { goals = 24; assists = 33; points = 57; gamesPlayed = 66; plusMinus = 2; penaltyMinutes = 20; powerPlayGoals = 8; powerPlayAssists = 14; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 172; shootingPercentage = 14.0; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 28; name = "Jesper Bratt"; team = "NJD"; position = #LeftWing; jerseyNumber = 63;
      stats = { goals = 22; assists = 34; points = 56; gamesPlayed = 70; plusMinus = 5; penaltyMinutes = 18; powerPlayGoals = 7; powerPlayAssists = 14; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 168; shootingPercentage = 13.1; gameWinningGoals = 3; overtimeGoals = 2 };
    },
    {
      id = 29; name = "Nazem Kadri"; team = "CGY"; position = #Center; jerseyNumber = 91;
      stats = { goals = 24; assists = 31; points = 55; gamesPlayed = 71; plusMinus = 1; penaltyMinutes = 40; powerPlayGoals = 8; powerPlayAssists = 10; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 174; shootingPercentage = 13.8; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 30; name = "Gabriel Vilardi"; team = "WPG"; position = #Center; jerseyNumber = 13;
      stats = { goals = 26; assists = 28; points = 54; gamesPlayed = 68; plusMinus = 8; penaltyMinutes = 14; powerPlayGoals = 9; powerPlayAssists = 10; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 180; shootingPercentage = 14.4; gameWinningGoals = 5; overtimeGoals = 2 };
    },
    {
      id = 31; name = "Jonathan Marchessault"; team = "NSH"; position = #RightWing; jerseyNumber = 81;
      stats = { goals = 24; assists = 29; points = 53; gamesPlayed = 71; plusMinus = -3; penaltyMinutes = 26; powerPlayGoals = 8; powerPlayAssists = 10; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 176; shootingPercentage = 13.6; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 32; name = "Rickard Gurianov"; team = "DAL"; position = #RightWing; jerseyNumber = 52;
      stats = { goals = 22; assists = 30; points = 52; gamesPlayed = 69; plusMinus = 6; penaltyMinutes = 20; powerPlayGoals = 7; powerPlayAssists = 11; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 166; shootingPercentage = 13.3; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 33; name = "Drew Doughty"; team = "LAK"; position = #Defense; jerseyNumber = 8;
      stats = { goals = 10; assists = 41; points = 51; gamesPlayed = 72; plusMinus = 7; penaltyMinutes = 44; powerPlayGoals = 4; powerPlayAssists = 18; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 148; shootingPercentage = 6.8; gameWinningGoals = 2; overtimeGoals = 0 };
    },
    {
      id = 34; name = "Quinn Hughes"; team = "VAN"; position = #Defense; jerseyNumber = 43;
      stats = { goals = 10; assists = 40; points = 50; gamesPlayed = 70; plusMinus = 8; penaltyMinutes = 18; powerPlayGoals = 4; powerPlayAssists = 20; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 152; shootingPercentage = 6.6; gameWinningGoals = 2; overtimeGoals = 1 };
    },
    {
      id = 35; name = "Elias Lindholm"; team = "BOS"; position = #Center; jerseyNumber = 28;
      stats = { goals = 22; assists = 27; points = 49; gamesPlayed = 70; plusMinus = 10; penaltyMinutes = 16; powerPlayGoals = 7; powerPlayAssists = 10; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 170; shootingPercentage = 12.9; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 36; name = "Artemi Panarin"; team = "NYR"; position = #LeftWing; jerseyNumber = 10;
      stats = { goals = 18; assists = 30; points = 48; gamesPlayed = 67; plusMinus = 5; penaltyMinutes = 24; powerPlayGoals = 6; powerPlayAssists = 14; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 160; shootingPercentage = 11.3; gameWinningGoals = 3; overtimeGoals = 2 };
    },
    {
      id = 37; name = "Vincent Trocheck"; team = "NYR"; position = #Center; jerseyNumber = 16;
      stats = { goals = 22; assists = 25; points = 47; gamesPlayed = 72; plusMinus = 3; penaltyMinutes = 32; powerPlayGoals = 7; powerPlayAssists = 9; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 162; shootingPercentage = 13.6; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 38; name = "Zach Hyman"; team = "EDM"; position = #LeftWing; jerseyNumber = 18;
      stats = { goals = 28; assists = 18; points = 46; gamesPlayed = 71; plusMinus = 9; penaltyMinutes = 20; powerPlayGoals = 10; powerPlayAssists = 7; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 196; shootingPercentage = 14.3; gameWinningGoals = 5; overtimeGoals = 1 };
    },
    {
      id = 39; name = "Nick Suzuki"; team = "MTL"; position = #Center; jerseyNumber = 14;
      stats = { goals = 20; assists = 25; points = 45; gamesPlayed = 72; plusMinus = -4; penaltyMinutes = 22; powerPlayGoals = 6; powerPlayAssists = 10; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 158; shootingPercentage = 12.7; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 40; name = "Sam Reinhart"; team = "FLA"; position = #RightWing; jerseyNumber = 13;
      stats = { goals = 24; assists = 20; points = 44; gamesPlayed = 70; plusMinus = 7; penaltyMinutes = 16; powerPlayGoals = 9; powerPlayAssists = 8; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 174; shootingPercentage = 13.8; gameWinningGoals = 4; overtimeGoals = 2 };
    },
    {
      id = 41; name = "Clayton Keller"; team = "ARI"; position = #Center; jerseyNumber = 9;
      stats = { goals = 20; assists = 23; points = 43; gamesPlayed = 72; plusMinus = -8; penaltyMinutes = 12; powerPlayGoals = 6; powerPlayAssists = 9; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 162; shootingPercentage = 12.3; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 42; name = "Kevin Fiala"; team = "LAK"; position = #LeftWing; jerseyNumber = 22;
      stats = { goals = 20; assists = 22; points = 42; gamesPlayed = 70; plusMinus = 4; penaltyMinutes = 18; powerPlayGoals = 6; powerPlayAssists = 9; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 158; shootingPercentage = 12.7; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 43; name = "Timo Meier"; team = "NJD"; position = #RightWing; jerseyNumber = 28;
      stats = { goals = 22; assists = 19; points = 41; gamesPlayed = 68; plusMinus = 2; penaltyMinutes = 30; powerPlayGoals = 7; powerPlayAssists = 7; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 176; shootingPercentage = 12.5; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 44; name = "Joe Pavelski"; team = "DAL"; position = #Center; jerseyNumber = 16;
      stats = { goals = 20; assists = 20; points = 40; gamesPlayed = 69; plusMinus = 8; penaltyMinutes = 14; powerPlayGoals = 8; powerPlayAssists = 9; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 160; shootingPercentage = 12.5; gameWinningGoals = 4; overtimeGoals = 0 };
    },
    {
      id = 45; name = "Evgeni Malkin"; team = "PIT"; position = #Center; jerseyNumber = 71;
      stats = { goals = 18; assists = 21; points = 39; gamesPlayed = 65; plusMinus = -3; penaltyMinutes = 38; powerPlayGoals = 6; powerPlayAssists = 10; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 152; shootingPercentage = 11.8; gameWinningGoals = 3; overtimeGoals = 1 };
    },
    {
      id = 46; name = "Patrice Bergeron"; team = "BOS"; position = #Center; jerseyNumber = 37;
      stats = { goals = 16; assists = 22; points = 38; gamesPlayed = 64; plusMinus = 12; penaltyMinutes = 10; powerPlayGoals = 5; powerPlayAssists = 9; shortHandedGoals = 2; shortHandedAssists = 1; shotsOnGoal = 138; shootingPercentage = 11.6; gameWinningGoals = 3; overtimeGoals = 0 };
    },
    {
      id = 47; name = "Jordan Kyrou"; team = "STL"; position = #RightWing; jerseyNumber = 25;
      stats = { goals = 20; assists = 17; points = 37; gamesPlayed = 70; plusMinus = -2; penaltyMinutes = 12; powerPlayGoals = 6; powerPlayAssists = 7; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 164; shootingPercentage = 12.2; gameWinningGoals = 3; overtimeGoals = 2 };
    },
    {
      id = 48; name = "Brock Boeser"; team = "VAN"; position = #RightWing; jerseyNumber = 6;
      stats = { goals = 22; assists = 14; points = 36; gamesPlayed = 68; plusMinus = 4; penaltyMinutes = 16; powerPlayGoals = 8; powerPlayAssists = 6; shortHandedGoals = 0; shortHandedAssists = 0; shotsOnGoal = 168; shootingPercentage = 13.1; gameWinningGoals = 4; overtimeGoals = 1 };
    },
    {
      id = 49; name = "Conor Garland"; team = "VAN"; position = #RightWing; jerseyNumber = 8;
      stats = { goals = 16; assists = 19; points = 35; gamesPlayed = 71; plusMinus = 6; penaltyMinutes = 24; powerPlayGoals = 4; powerPlayAssists = 8; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 148; shootingPercentage = 10.8; gameWinningGoals = 2; overtimeGoals = 1 };
    },
    {
      id = 50; name = "Nico Hischier"; team = "NJD"; position = #Center; jerseyNumber = 13;
      stats = { goals = 16; assists = 18; points = 34; gamesPlayed = 68; plusMinus = 1; penaltyMinutes = 22; powerPlayGoals = 5; powerPlayAssists = 7; shortHandedGoals = 1; shortHandedAssists = 0; shotsOnGoal = 146; shootingPercentage = 11.0; gameWinningGoals = 2; overtimeGoals = 1 };
    },
  ];

  func compareByPoints(a : Types.Player, b : Types.Player) : Order.Order {
    if (a.stats.points > b.stats.points) { #less }
    else if (a.stats.points < b.stats.points) { #greater }
    else { #equal }
  };

  public func seed(players : List.List<Types.Player>) {
    if (players.size() == 0) {
      for (p in nhlData.values()) {
        players.add(p);
      };
    };
  };

  public func getTopScorers(players : List.List<Types.Player>) : [Types.Player] {
    let sorted = players.sort(compareByPoints);
    sorted.toArray();
  };

  public func getPlayer(players : List.List<Types.Player>, id : PlayerId) : ?Types.Player {
    players.find(func(p) { p.id == id });
  };
};
