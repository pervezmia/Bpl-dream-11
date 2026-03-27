import React, { useState } from "react";
import { FaDollarSign, FaUser } from "react-icons/fa";
import { IoFlagSharp } from "react-icons/io5";
import { toast } from "react-toastify";

const Card = ({ player, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
  const [isSelected, setIsSelected ] = useState(false);
  // console.log(player.price);
  const handleChoosePlayer = () => {
    let newCoin = coin - player.price;
    if(newCoin >= 0){
      setCoin(coin - player.price)
    } else {
      // alert("Not enough coin to purchases this player")
      toast.error("Not enough coin to purchases this player")
      return;
    }

    // alert(`${player.playerName} is selected`)
    toast.success(`${player.playerName} is selected`);
    setIsSelected(true);
    setSelectedPlayers([...selectedPlayers, player]);
  }

  return (
    <div className="card bg-base-100 shadow-sm mb-4">
      <figure>
        <img
          className="w-full h-66 object-cover"
          src={player.img}
          alt={player.playerName}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <FaUser />
          {player.playerName}
        </h2>
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <h3 className="card-title text-2xl">
              <IoFlagSharp />
            </h3>
            <p>{player.playerCountry}</p>
          </div>
          <button className="btn btn-default">{player.playerType}</button>
        </div>
        <div className="divider"></div>

        <h2 className="font-bold">Rating: ({player.rating})</h2>

        <div className="flex justify-between items-center">
          <p>{player.batingStyle}</p>
          <p className="text-right">{player.bowlingStyle}</p>
        </div>

        <div className="flex justify-between items-center">
          
            <h3 className="card-title text-sm font-semibold md:text-xl">
              Price: <FaDollarSign /> {player.price}
            </h3>
            <button className=" btn  btn-default " 
            onClick={handleChoosePlayer} 
            disabled = {isSelected? true : false} >
              {isSelected === true ?'Selected': "Choose Player"}
              </button>
          
        </div>
      </div>
    </div>
  );
};

export default Card;
