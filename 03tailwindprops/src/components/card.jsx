import React from "react";
function Card({ channel, someObject }) {

  console.log("My Array:", someObject);

  return (
    <div>
      <h2>{channel}</h2>
    </div>
  )
}

export default Card;