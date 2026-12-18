// import { useState } from 'react'
// // import heroImg from './assets/hero.png'
// // import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
// // import Login from './components/Login'
// // import profile from './components/profile'
// // import UserContextProvider from './Context/UserContextProvider'


// import UserContextProvider from './Context/UserContextProvider'
// import Login from './components/Login'
// import Profile from './components/Profile'
// function App() {

//   return (
//     <userContextProvider>
//       <h1>React with mini-context in vite </h1>
//       <Login />
//       <Profile/>
//     </userContextProvider>
//   )
// }

// export default App


import './App.css'

import UserContextProvider from './Context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
  return (
    <UserContextProvider>
      <h1>React with mini-context in vite</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
