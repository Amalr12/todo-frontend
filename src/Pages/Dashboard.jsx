import React, { useEffect, useState } from 'react'
import ManageTodo from '../Components/ManageTodo'

import Todo from '../Components/Todo'
import { getTodoAPI } from '../Services/allApi'


function Dashboard() {
  const [TodoData, setTodoData] = useState([])
  const [isTodoAdded, setIsTodoAddd] = useState()
  const[isTodoUpdated,setIsTodoUpdated]=useState()

  const getAllTodos = async () => {
    try {
      const result = await getTodoAPI()
      console.log(result);
      setTodoData(result.data)

    } catch (error) {
      console.log(error);

    }
  }
  console.log(TodoData);

  useEffect(() => {
    getAllTodos()
  }, [isTodoAdded,isTodoUpdated])

  return (
    <>
      <section className="hero-section  bg-light">
        <div className="hero-overlay transparent">
          <h1 className="mb-3" style={{ fontStyle: "normal" }}>ToDo List</h1>
          <p className="mb-4"></p>
          <button href="#" className="btn btn-dark px-4 py-2"><ManageTodo setIsTodoAddd={setIsTodoAddd} /></button>
        </div>
      </section>
     
        <div className="row">

          {
            TodoData?.length > 0 ? (
              TodoData?.map((todo) => (
                <div className="md:col-4">
                  <Todo todo={todo} setIsTodoAddd={setIsTodoAddd} setIsTodoUpdated={setIsTodoUpdated} />
                </div>
              ))) :
              <h4 className='text-center text-danger w-100'>no jobs Added</h4>
          }
        </div>
      


    </>
  )
}

export default Dashboard