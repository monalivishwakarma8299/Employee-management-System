import React from 'react'
import Header from '../others/Header'
import TaskListNUmbers from '../others/TaskListNUmbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = () => {
  return (
    <>
     <div className='p-10 h-screen '>
       <Header/>
       <TaskListNUmbers/>
       <TaskList/> 
    </div>
    </>
  )
}

export default EmployeeDashboard