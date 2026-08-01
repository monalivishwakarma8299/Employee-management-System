import React, { useState } from 'react'

const CreateTask = () => {

    const [Task, setTask] = useState("");
    const [date, setdate] = useState("");
    const [Assignto,setAssignto] = useState("");
    const [Category, setCategory] = useState("");
    const [Description, setDescription] = useState("");

    const TaskSubmit = (e) => {
       
        console.log("task",Task);
        setTask("");
        setdate("");
        setAssignto("");
        setCategory("");
        setDescription("");
    }
    return (
        <div> <div className='p-5 mt-7 rounded bg-[#1c1c1c]'>
            <form className='flex w-full flex-wrap items-start justify-between  '
                onSubmit={(e)=>{
                     e.preventdefault();
                    TaskSubmit()}}>

                <div className='w-1/2  flex flex-col gap-6 '>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-3'>Task Title</h3>
                        <input type="text" value={Task}
                        placeholder='Title'
                        className=' text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]'
                        onChange={(e)=>{
                            setTask(e.target.value);
                        }} />

                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-3'>Date</h3>
                        <input type="date" value={date}
                         className=' text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]' 
                          onChange={(e)=>{
                            setdate(e.target.value);
                           }} />

                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-3'>Asign to</h3>
                        <input type="text" value={Assignto}
                            placeholder='Employee Name'
                            className=' text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]'
                             onChange={(e)=>{
                           
                            setAssignto(e.target.value);
                        }} />

                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-3'>Category</h3>
                        <input type="text"  value={Category}
                           placeholder='design,dev,etc'
                            className=' text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]' 
                             onChange={(e)=>{
                            setCategory(e.target.value);
                        }} />

                    </div>

                </div>


                <div className='w-1/2 flex flex-col items-start justify-between gap-5'>

                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea name="" id="" cols="30" rows="10" value={Description}
                        className=' text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]'
                         onChange={(e)=>{
                            setDescription(e.target.value);
                        }} ></textarea>
                    <button className=' text-semibold px-5 py-3  w-4/5 rounded outline-none bg-emerald-400 hover:bg-emerald-600'>Create Task</button>

                </div>


            </form>
        </div>
        </div>
    )
}

export default CreateTask