import React from "react";

import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({ selectedPlayers, setSelectedPlayers, setCoin, coin }) => {
  console.log("selectedPlayers", selectedPlayers);
  const handleDeleteSelectedPlayer = (playerSelect) =>{
    // console.log(playerSelect.playerName);
    // console.log(selectedPlayers,"selectedPlayers");
    const filteredPlayers = selectedPlayers.filter(selectPlayer => selectPlayer.playerName !== playerSelect.playerName )
    // console.log(filteredPlayers);
    setSelectedPlayers(filteredPlayers);
    setCoin(coin + playerSelect.price)
     
  }
  return (
    <div className="space-y-5">
      {selectedPlayers.length === 0 ?
    
       <div className="h-[300px] flex items-center justify-center flex-col gap-5 border rounded-2xl">
        <h2 className="text-2xl font-bold text-red-400">No Players selected yet</h2>
        <p className="text-green-400 font-semibold text-xl">Go to Available tab to select players</p>
       </div>

      : selectedPlayers.map((playerSelect, index) => {
        return (
          <SelectedCard 
          key={index}
          playerSelect = {playerSelect} handleDeleteSelectedPlayer = {handleDeleteSelectedPlayer}
          ></SelectedCard>
        );
      })}
    </div>
  );
};

export default SelectedPlayers;
