import React from 'react'

const TaskListNUmbers = () => {
  return (
    <div className=' flex mt-10 justify-between items-center gap-5 '>
       <div className='rounded-xl px-6 py-9 w-[45%] bg-red-400'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
       </div>
       <div className='rounded-xl px-6 py-9 w-[45%] bg-cyan-500'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>Accept Task</h3>
       </div>
       <div className='rounded-xl px-6 py-9 w-[45%] bg-green-400'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>Faild Task</h3>
       </div>
       <div className='rounded-xl px-6 py-9 w-[45%] bg-fuchsia-200'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>Compled Task</h3>
       </div>

    </div>
  )
}

export default TaskListNUmbers