// import React from 'react'

// function Card({image}) {
//   return (
//    <div className='w-[150px] h-[250px] bg-[#030326]
//     border-2 border-[blue] rounded-2xl overflow-hidden'>
//         <img src={image} className='h-full object-cover' />
//         <Card/>
//         </div>
//   )
// }

// export default Card

import React, { useContext } from 'react'
import UserContext, { userDataContext } from '../context/UserContext'

function Card({ image}) {
   const{serverUrl,userData,setUserData,backendImage,setBackendImage,
          frontendImage,setFrontendImage,selectImage,setSelectedImage}
          =useContext(userDataContext)
  return (
    <div className={`w-[70px] h-[140px] lg:w-[120px] lg:h-[200px] bg-[#030326]
     border-2 border-[#000ff66] rounded-2xl overflow-hidden
     hover:shadow-2xl hover:shadow-blue-500 cursor-pointer
     hover:border-white ${selectImage==image?" border-4 border-white shadow-2xl shadow-blue-500":null} `}
      onClick={()=>{setSelectedImage(image)
        setBackendImage(null)
        setFrontendImage(null)
      }}>
      <img 
        src={image} 
        alt="card" 
        className='w-full h-full object-cover' 
      />
    </div>
  )
}

export default Card
