import React from "react";
import cricketImgBanner from "../../../../assets/banner-main.png";

const Banner = () => {
  return (
    <div className="p-5">
      <div className="min-h-[60vh] bg-linear-to-r from-cyan-500 to-blue-500 container mx-auto   my-10 p-10 rounded-2xl flex flex-col justify-center items-center space-y-3">
        <img src={cricketImgBanner} alt="" />
        <h2 className="text-4xl font-bold text-center text-white">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h2>
        <p className="text-white/70">Beyond Boundaries Beyond Limits</p>
        <button className="btn btn-warning outline ">Claim Free Credit</button>
      </div>
    </div>
  );
};

export default Banner;
