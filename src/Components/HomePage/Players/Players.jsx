import React, { use, useState } from "react";
import AvailablePlayers from "../../Available/AvailablePlayers";
import SelectedPlayers from "../../Selected/SelectedPlayers";

const Players = ({ playerPromise, setCoin, coin }) => {
//   console.log(playerPromise);
  const PlayersData = use(playerPromise);
  console.log(PlayersData.length);
  //state for selected btn
  const [selectedType, setSelectedType] = useState("available");
  // console.log("selectedType", selectedType);

  const [selectedPlayers, setSelectedPlayers] = useState([]);

  return (
    <>
      <div className="container mx-auto p-5">
        <div className="flex justify-between items-center mb-5">
            {selectedType === "available" ? <h2 className="font-bold">Available Players</h2> : <h2 className="font-bold">Selected Players ({selectedPlayers.length}/{PlayersData.length})</h2>}
            <div className="flex gap-2.5">
                <button onClick={() => setSelectedType("available")} className={`btn btn-soft ${selectedType === "available" ? "bg-green-300" : "btn-soft"} `}>Available</button>
                <button onClick={() => setSelectedType("selected")} className={`btn btn-soft ${selectedType === "selected" ? "bg-green-300" : "btn-soft"} `}>Selected {selectedPlayers.length }</button>
            </div>
        </div>
        {selectedType === "available" ? (
          <AvailablePlayers PlayersData={PlayersData} setCoin= {setCoin} coin= {coin} setSelectedPlayers = {setSelectedPlayers} selectedPlayers = {selectedPlayers}></AvailablePlayers>
        ) : (
          <SelectedPlayers 
          selectedPlayers= {selectedPlayers} 
          setSelectedPlayers = {setSelectedPlayers}
          coin = {coin}
          setCoin = {setCoin}
          ></SelectedPlayers>
          )}
      </div>
    </>
  );
};

export default Players;
