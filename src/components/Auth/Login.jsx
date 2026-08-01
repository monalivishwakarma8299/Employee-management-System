import React, { useState } from 'react'

const Login = () => {
    const [Email, setEmail] = useState("");
    const [password, setpassword] = useState("")


  const submitted =()=>{
     console.log("email",Email);
      console.log("password",password);

      setEmail("");
      setpassword("");
  }


  return (
    <div className='flex items-center justify-center h-screen' >
        <div className='border-2 border-emerald-600'>
        <form  onSubmit={(e)=>{
          e.preventDefault();
            submitted()}}
        className='flex flex-col items-center justify-center gap-4 h-90 w-90'>
        

            <input value={Email} onChange={(e)=>{setEmail(e.target.value);   }}
             className=' text-black outline-none  bg-transparent border-2  border-emerald-600  rounded-full text-xl  h-12 w-80   px-4 py-4 ' 
             type="email" placeholder='Enter your email'/>


            <input 
            value={password} onChange={(e)=>{setpassword(e.target.value);   }}
             className=' text-black outline-none bg-transparent border-2  border-emerald-600  rounded-full text-xl  h-12 w-80 px-4 py-4 '
              type="password" placeholder='Enter  password' />



            <button className=' text-white outline-none bg-emerald-500  rounded-full text-xl mx-auto  h-12 w-40  '> Log in</button>
        </form>

        </div>
        
    </div>
  )
}

export default Login