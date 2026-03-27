import React from 'react';
import { FaUser } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

const SelectedCard = ({playerSelect, handleDeleteSelectedPlayer}) => {
    return (
        <div>
            <div 
              className="flex items-center justify-between p-10 gap-6 rounded-2xl border "
            >
              <div className="flex items-center justify-between gap-2.5">
                <img
                  src={playerSelect.img}
                  alt=""
                  className="h-[70px] w-[100px]  rounded-xl"
                />
                <div>
                  <h2 className="flex items-center justify-between gap-2 font-semibold text-xl">
                    <FaUser>: </FaUser>
                    {playerSelect.playerName}
                  </h2>
                  <p>{playerSelect.playerType}</p>
                </div>
              </div>
              <button className="btn text-red-400 text-xl" onClick={() => handleDeleteSelectedPlayer(playerSelect)}>
                <RiDeleteBin6Line />
              </button>
            </div>
          </div>
    );
};

export default SelectedCard;