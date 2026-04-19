import Types "types/players";
import PlayersLib "lib/players";
import PlayersMixin "mixins/players-api";
import List "mo:core/List";

actor {
  let players : List.List<Types.Player> = List.empty<Types.Player>();

  // Seed initial data on first run
  PlayersLib.seed(players);

  include PlayersMixin(players);
};
