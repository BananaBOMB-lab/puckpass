import Types "../types/players";
import PlayersLib "../lib/players";
import List "mo:core/List";

mixin (players : List.List<Types.Player>) {
  public query func getTopScorers() : async [Types.Player] {
    PlayersLib.getTopScorers(players);
  };

  public query func getPlayer(id : Types.PlayerId) : async ?Types.Player {
    PlayersLib.getPlayer(players, id);
  };
};
