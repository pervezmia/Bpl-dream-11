import React from "react";
import Card from "../Cards/Card";


const AvailablePlayers = ({ PlayersData, setCoin, coin, setSelectedPlayers, selectedPlayers }) => {
  // console.log(PlayersData);
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {PlayersData.map((player, index) => {
          // console.log(player);
          return (
            <Card key={index} player = {player} setCoin={setCoin} coin= {coin} selectedPlayers = {selectedPlayers} setSelectedPlayers = {setSelectedPlayers}></Card>
          );
        })}
      </div>
    </div>
  );
};

export default AvailablePlayers;
