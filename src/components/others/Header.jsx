import React  from 'react'

const Header = ()=>{
    return(
        <>
        <div className="flex justify-between items-center px-6 py-9 ">
             <h1 className="text-2xl font-medium">Hello<br/><span className='text-3xl font-semibold'> mona👋 </span></h1>
             <button className='bg-red-500  text-md  font-semibold  rounded-md  px-5 py-2'>Log Out</button>
        </div>
          
        </>
    )
}
export default Header;