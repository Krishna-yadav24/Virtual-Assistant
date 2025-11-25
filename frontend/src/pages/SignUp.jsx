import React, { useContext, useState } from 'react'
import bg from "../assets/authBg.png"
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/UserContext';
import axios from "axios";
function SignUp() {
    const [showPassword,setShowPassword]=useState(false)
    const {serverUrl,userData,setUserData}=useContext(userDataContext)
    const navigate= useNavigate()
    const [name,setName]=useState("")
    const[email,setEmail]=useState("")
     const[password,setPassword]=useState("")
    const [err,setErr]=useState("")
     const [loading,setloading]=useState(false)
    
     const handleSignUp=async(e)=>{
        e.preventDefault()
        setErr("")
        setloading(true)
        // ✅ Frontend validation
  if (password.length < 6) {
    const message = "Password must be at least 6 characters long";
    console.error(message);   // <---- will show in browser console
    setErr(message);
    return;
  }

    try {         
          let result = await axios.post(
          `${serverUrl}/api/auth/signup`,
          { name, email, password },
          { withCredentials: true } );
          setUserData(result.data)
          setloading(false)
          navigate("/customize");
           //console.log("✅ Signup successful:", result.data);
        } catch (error) {
           //console.error("❌ Signup error:", error.response?.data || error.message);
           setloading(false)
           setUserData(null)
            setErr(error.response?.data?.message || "Something went wrong");
        }
       
     }
  return (
    <div className='w-full h-[100vh] bg-cover flex justify-center'
    style={{backgroundImage:`url(${bg})`}}
    >
        <form className='w-[90%] h-[500px] max-w-[500px]  mt-[50px] bg-[#00000062] 
        backdrop-blur shadow-lg shadow-black flex flex-col items-center
        justify-center gap-[20px] px-[20px]' onSubmit={handleSignUp}>
            <h1 className='text-white text-[30px] font-semibold'>  Register to
                 <span className='text-blue-400'> Virtual Assistant</span></h1>

        <input type='text' placeholder='Enter your name' className='w-full
        h-[60px] outline-none border-2 border-white bg-transport text-white 
        placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'
        required onChange={(e)=>setName(e.target.value)} vale={name}/>
        
         <input type='text' placeholder='Email' className='w-full
        h-[60px] outline-none border-2 border-white bg-transport text-white 
        placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'
         required onChange={(e)=>setEmail(e.target.value)} vale={email}/>

        <div className='w-full h-[60px] border-2 border-white bg-transparent 
        text-white rounded-full text-[18px] relative'>

            <input type={showPassword? "text":"password"} placeholder='password' className='w-full
            h-full rounded-full outline-none bg-transparent
            placeholder-gray-300 px-[20px] py-[10px]' 
             required onChange={(e)=>setPassword(e.target.value)} vale={password}/>

           {!showPassword&&  <IoEye  className='absolute top-[15px] right-[20px] w-[20px] w-[25px] 
            h-[25px] text-[white] cursor-pointer' onClick={()=>setShowPassword(true)}/>}
            {showPassword&&  <IoEyeOff  className='absolute top-[15px] right-[20px] w-[20px] w-[25px] 
            h-[25px] text-[white] cursor-pointer' onClick={()=>setShowPassword(false)}/>}
        </div>
        {err.length>0 && <p className='text-red-500'> *{err}</p>}

        <button className=' min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white
         rounded-full text-[19px]'disabled={loading}>{loading?"Loading...": "Sign Up"}</button>
        
            
        
        <p className='text-[white] text-[18px] cursor-pointer' onClick={()=>navigate("/signin")}>
            Already have an account ? 
            
            <span className='text-blue-400'>Sign In</span>
        </p>
        </form>

    </div>
  )
}

export default SignUp