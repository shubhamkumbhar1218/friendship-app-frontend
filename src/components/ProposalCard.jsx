import { useState } from "react";
import axios from "axios";
import Confetti from "react-confetti";
import bunny from "../assets/bunny.png";
import "./ProposalCard.css";

import boy from "../assets/boy.svg";
import girl from "../assets/girl.svg";
import brokenHeart from "../assets/broken-heart.svg";
import FloatingHearts from "./FloatingHearts";

const messages = [
  "No",
  "Are you sure? 🥺",
  "Think again! 😅",
  "You're making Bunny sad 🐰",
  "Last chance! ❤️"
];

export default function ProposalCard() {

  const [noCount,setNoCount]=useState(0);
const [name, setName] = useState("");
  const [yes,setYes]=useState(false);
  const [broken,setBroken]=useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

  const handleYes = async () => {

  if (!name.trim()) {
    alert("Please enter your name 😊");
    return;
  }

  setYes(true);
  setShowConfetti(true);

  await axios.post("https://friendship-app-yrja.onrender.com/api/response", {
    name: name,
    answer: "YES",
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform
  });

};

  const handleNo=()=>{

    if(noCount<4){

      setNoCount(noCount+1);

    }
    else{

      setBroken(true);

      axios.post("https://friendship-app-yrja.onrender.com/api/response", {
  name: name,
  answer: "NO",
  userAgent: navigator.userAgent,
  language: navigator.language,
  platform: navigator.platform
});

    }

  }

  if(yes){

    return(
      <>
      {showConfetti && <Confetti />}

      <FloatingHearts />
      {/* <Confetti /> */}
      <div className="card">

      <h1 className="title">
      Yay ❤️ Thank You!! 🎉
      </h1>

      <div style={{
        display:"flex",
        justifyContent:"center",
        gap:"30px",
        marginTop:"20px"
      }}>

      <img src={boy} width="150"/>

      <img src={girl} width="150"/>

      </div>

      <p>

      ❤️ Wishing us lots of happy memories together ❤️

      </p>

      </div>

      </>
    )

  }

  if(broken){

    return(

      <div className="card">

      <img
      src={brokenHeart}
      width="140"
      />

      <h1 className="title">

      My Heart is Broken 💔

      </h1>

      <p>

      Maybe someday... ❤️

      </p>

      </div>

    )

  }

  return(

    <div className="card">

      <img
  className="bunny"
  src={bunny}
  alt="Cute Bunny"
/>

      <h1 className="title">

      Will You Be My Friend? ❤️

      </h1>

      <p className="subtitle">

      Because You are amazing 😊

      </p>

      <input
  className="nameInput"
  type="text"
  placeholder="💖 Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  maxLength={30}
/>

      <div className="buttons">
  <button className="yes" onClick={handleYes}>
    Yes ❤️
  </button>

  <button
    className="no"
    onClick={handleNo}
    style={{ marginLeft: "220px" }}
  >
    {messages[noCount]}
  </button>
</div>

      </div>


  )

}
