// import React,{useContext} from 'react'
// import UserContext from '../Context/UserContext'
// function profile() {
//     const {user}=useContext(UserContext)
//    if (!user) return <div>please login</div>
//    return <div>welcome {user.username}</div>
    
// } 

// export default profile

import { useContext } from 'react'
import UserContext from '../Context/UserContext'

function Profile() {
  const { user } = useContext(UserContext)

  if (!user) {
    return <div>Please Login</div>
  }

  return <div>Welcome {user.username}</div>
}

export default Profile