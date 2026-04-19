module {
  public type PlayerId = Nat;

  public type Position = {
    #Center;
    #LeftWing;
    #RightWing;
    #Defense;
    #Goalie;
  };

  public type PlayerStats = {
    goals : Nat;
    assists : Nat;
    points : Nat;
    gamesPlayed : Nat;
    plusMinus : Int;
    penaltyMinutes : Nat;
    powerPlayGoals : Nat;
    powerPlayAssists : Nat;
    shortHandedGoals : Nat;
    shortHandedAssists : Nat;
    shotsOnGoal : Nat;
    shootingPercentage : Float;
    gameWinningGoals : Nat;
    overtimeGoals : Nat;
  };

  public type Player = {
    id : PlayerId;
    name : Text;
    team : Text;
    position : Position;
    jerseyNumber : Nat;
    stats : PlayerStats;
  };
};
