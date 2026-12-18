// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import React from 'react'
// import './index.css'
// import App from './App.jsx'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { jsx as _jsx } from 'react/jsx-runtime'
import './index.css'

function MyApp(){
  return(
    <div>
      <h1>custom App!</h1>
    </div>
  )
}
// const reactElement = {
//     type: "a",//agar attributes set karna ka ha to attribute da otherwise empty rakh da
//     props: {
//         href: "https://google.com",
//         target: "_blank",
//     },
//     children: "click me to visit google"
// };

const anotherUser="javaScript and React"
const anotherElement=(
  <a href="https://google.com" target="_blank">visit google</a>
)
// is ma 
const reactElement=React.createElement( //  automatically inject ho jata ha 
  // isko inject babble(javascript compiler,, es6 ko porana js ma convert karta) karta ha
  "a",
  {href:"https://google.com",target:"_blank"},
  "click me to visit google",
  anotherUser  // evaluated expression 
)


createRoot(document.getElementById('root')).render(

    reactElement
    // <App />
  
)
