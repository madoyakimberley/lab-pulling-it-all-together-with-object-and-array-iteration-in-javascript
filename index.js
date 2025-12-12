function gameObject() {
  return {
    home: {
      teamName: "Brooklyn Nets",
      colors: ["Black", "White"],
      players: {
        "Alan Anderson": {
          number: 0,
          shoe: 16,
          points: 22,
          rebounds: 12,
          assists: 12,
          steals: 3,
          blocks: 1,
          slamDunks: 1,
        },
        "Reggie Evens": {
          number: 30,
          shoe: 14,
          points: 12,
          rebounds: 12,
          assists: 12,
          steals: 12,
          blocks: 12,
          slamDunks: 7,
        },
        "Brook Lopez": {
          number: 11,
          shoe: 17,
          points: 17,
          rebounds: 19,
          assists: 10,
          steals: 3,
          blocks: 1,
          slamDunks: 15,
        },
        "Mason Plumlee": {
          number: 1,
          shoe: 19,
          points: 26,
          rebounds: 12,
          assists: 6,
          steals: 3,
          blocks: 8,
          slamDunks: 5,
        },
        "Jason Terry": {
          number: 31,
          shoe: 15,
          points: 19,
          rebounds: 2,
          assists: 2,
          steals: 4,
          blocks: 11,
          slamDunks: 1,
        },
      },
    },
    away: {
      teamName: "Charlotte Hornets",
      colors: ["Turquoise", "Purple"],
      players: {
        "Jeff Adrien": {
          number: 4,
          shoe: 18,
          points: 10,
          rebounds: 1,
          assists: 1,
          steals: 2,
          blocks: 7,
          slamDunks: 2,
        },
        "Bismack Biyombo": {
          number: 0,
          shoe: 16,
          points: 12,
          rebounds: 4,
          assists: 7,
          steals: 7,
          blocks: 15,
          slamDunks: 10,
        },
        "DeSagna Diop": {
          number: 2,
          shoe: 14,
          points: 24,
          rebounds: 12,
          assists: 12,
          steals: 4,
          blocks: 5,
          slamDunks: 5,
        },
        "Ben Gordon": {
          number: 8,
          shoe: 15,
          points: 33,
          rebounds: 3,
          assists: 2,
          steals: 1,
          blocks: 1,
          slamDunks: 0,
        },
        "Brendan Hayword": {
          number: 33,
          shoe: 15,
          points: 6,
          rebounds: 12,
          assists: 12,
          steals: 22,
          blocks: 5,
          slamDunks: 12,
        },
      },
    },
  };
}
//called at global scope to be accesible for all functions
const game = gameObject();

//takes a player’s name and returns their points scored
function numPointsScored(playerName) {
  //checks home or away
  for (let side in game) {
    // checks all players points
    for (let player in game[side].players) {
      if (player === playerName) {
        return game[side].players[player].points;
      }
    }
  }
}
//Takes a player’s name as input and returns their shoe size
function shoeSize(playerName) {
  for (let side in game) {
    for (let shoeSize in game[side].players) {
      if (shoeSize === playerName) {
        return game[side].players[shoeSize].shoe;
      }
    }
  }
}

// Non-logical version (kept for reference)
// function teamColors(teamName) {
//   for (let side in game) {
//     let teamColors = game.teamName;
//     if (teamColors === teamName) {
//       return game[side].colors;
//     }
//   }
// }

//using the non-logical code will bring an error when node.js is ran

//working code
function teamColors(teamName) {
  for (let side in game) {
    let teamColors = game[side].teamName;
    if (teamColors === teamName) {
      return game[side].colors;
    }
  }
}
//console.log(teamColors("Brooklyn Nets"));  Should log: [ 'Black', 'White' ]
//console.log(teamColors("Charlotte Hornets"));  Should log: [ 'Turquoise', 'Purple' ]

function teamNames() {
  let teamNames = [];
  for (let side in game) {
    teamNames.push(game[side].teamName); //using push() to add names to the array
  }
  return teamNames; //return "team names", teamNames
}
//console.log(teamNames());

function playerNumbers(teamName) {
  for (let side in game) {
    let team = game[side].teamName;
    if (team === teamName) {
      const playerArray = Object.values(game[side].players);
      return playerArray.map((player) => player.number);
    }
  }
}

//console.log(playerNumbers("Brooklyn Nets"));
//console.log(playerNumbers("Charlotte Hornets"));
function playerStats(playerName) {
  for (let side in game) {
    let stats = game[side].players;
    for (let player in stats) {
      if (player === playerName) {
        return game[side].players[player];
      }
    }
  }
}
//console.log(playerStats("Ben Gordon"));

function bigShoeRebounds() {
  let largeShoe = 0;
  let reboundsLargeShoe = 0;
  for (let side in game) {
    let rebounds = game[side].players;
    for (let player in rebounds) {
      let playerShoe = rebounds[player].shoe;
      if (playerShoe > largeShoe) {
        largeShoe = playerShoe;
        reboundsLargeShoe = game[side].players[player].rebounds;
      }
    }
  }
  return reboundsLargeShoe;
}
//console.log(bigShoeRebounds());

function mostPointsScored() {
  let maxPoints = 0;
  let topScorer = "";
  for (let side in game) {
    let score = game[side].players;
    for (let playscore in score) {
      if (score[playscore].points > maxPoints) {
        maxPoints = score[playscore].points;
        topScorer = playscore;
      }
    }
  }
  return topScorer;
}
//console.log(mostPointsScored());
// use of reduce()
function winningTeam() {
  const sides = ["home", "away"];
  //use of map to select hame and away
  const sidesArray = sides.map((side) => {
    return Object.values(game[side].players).reduce(
      (sum, players) => sum + players.points,
      0
    );
  });
  if (sidesArray[0] > sidesArray[1]) {
    return game.home.teamName;
  } else if (totals[1] > totals[0]) {
    return game.away.teamName;
  } else {
    return "Tie";
  }
}
//console.log(winningTeam());

/*
function playerWithLongestName() {
  let longestName = "";

  for (let side in game) {
    for (let player in game[side].players) {
      if (player.length > longestName.length) {
        longestName = player;
      }
    }
  }

  return longestName;
}
console.log(playerWithLongestName());*/

function playerWithLongestName() {
  let allPlayers = [];

  // Use for...in to collect player names
  for (let side in game) {
    for (let player in game[side].players) {
      allPlayers.push(player);
    }
  }

  // Find the longest length using if
  let longest = 0;
  for (let name of allPlayers) {
    if (name.length > longest) {
      longest = name.length;
    }
  }

  const longestPlayers = allPlayers.filter((name) => name.length === longest);

  return longestPlayers[0];
}
//console.log(playerWithLongestName());

function doesLongNameStealATon() {
  let longestName = "";
  let topSteals = 0;
  let longestNameSteals = 0;

  for (let side in game) {
    let players = game[side].players;
    for (let player in players) {
      if (player.length > longestName.length) {
        longestName = player;
      }

      const steals = players[player].steals;
      if (steals > topSteals) {
        topSteals = steals;
      }
    }
  }

  for (let side in game) {
    let players = game[side].players;
    if (players[longestName]) {
      longestNameSteals = players[longestName].steals;
    }
  }

  return longestNameSteals === topSteals;
}

console.log(doesLongNameStealATon());

module.exports = {
  numPointsScored,
  shoeSize,
  teamColors,
  teamNames,
  playerNumbers,
  playerStats,
  bigShoeRebounds,
};
