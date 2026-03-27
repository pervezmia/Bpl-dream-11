import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./Components/HomePage/Banner/Banner";
import Players from "./Components/HomePage/Players/Players";
import Navbar from "./components/navbar/navbar";
import { ToastContainer } from "react-toastify";


const fetchPlayer = async () => {
  const res = await fetch("/data.json"); //aikhane fetch korar maddhome string data antese.
  return res.json(); //r sei string data k obg/array te convert korar jonno "res.json" korte hoi.
};


function App() {
  const playerPromise = fetchPlayer();
  const [coin, setCoin] = useState(50000);

  return (
    <>
      <Navbar coin = {coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback = {<span className="loading loading-spinner loading-xl"></span>}>
        <Players playerPromise={playerPromise} setCoin= {setCoin} coin= {coin}></Players>
      </Suspense>

      {/* react tostify */}
      <ToastContainer />
      
    </>
  );
}

export default App;
