
import { useState } from "react"

function App() {
  const [color, setColor] = useState("white")

  const buttonStyle = {
    padding: "10px 24px",
    borderRadius: "50px",
    color: "white",
    border: "none",
    cursor: "pointer",
    margin: "10px",
    fontSize: "16px"
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: color,
        transition: "0.2s"
      }}
    >

      <div
        style={{
          position: "fixed",
          bottom: "40px",
          left: "0",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          padding: "10px"
        }}
      >

        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          backgroundColor: "white",
          borderRadius: "50px",
          padding: "10px"
        }}>

          <button style={{...buttonStyle, backgroundColor: "red"}}
            onClick={() => setColor("red")}>
            {/* onclick ma func ka andar aik or function return kar raha .. callback and arrow */}
            Red
          </button>

          <button style={{...buttonStyle, backgroundColor: "green"}}
            onClick={() => setColor("green")}>
            Green
          </button>

          <button style={{...buttonStyle, backgroundColor: "blue"}}
            onClick={() => setColor("blue")}>
            Blue
          </button>

          <button style={{...buttonStyle, backgroundColor: "yellow"}}
            onClick={() => setColor("yellow")}>
            Yellow
          </button>

          <button style={{...buttonStyle, backgroundColor: "orange"}}
            onClick={() => setColor("orange")}>
            Orange
          </button>

          <button style={{...buttonStyle, backgroundColor: "gray"}}
            onClick={() => setColor("gray")}>
            Gray
          </button>


          <button
          style={{...buttonStyle,backgroundColor:"black"}}
          onClick={()=> setColor("black")}>
            black
          </button>

          <button
          style={{...buttonStyle,backgroundColor:"purple"}}
          onClick={()=> setColor("purple")}>
            purple
          </button>

          <button
          style={{...buttonStyle,backgroundColor:"pink"}}
          onClick={()=> setColor("pink")}>
            pink
          </button>

          <button
          style={{...buttonStyle,backgroundColor:"olive"}}
          onClick={()=> setColor("olive")}>
            olive
          </button>

        </div>
      </div>
    </div>
  )
}

export default App
