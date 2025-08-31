import React from 'react'
import Button from 'react-bootstrap/Button';
import { deleteTodoAPI } from '../Services/allApi';
import ManageTodo from './ManageTodo';

function Todo({ todo ,setIsTodoAddd,setIsTodoUpdated}) {
  console.log(todo);

  const handleDelete = async (id) => {
    console.log(id);
    try {
      const result = await deleteTodoAPI(id)
      console.log(result);
      setIsTodoAddd(result)

    } catch (error) {
      console.log(error);

    }
  }
  return (
    <>
      <div className='bg-dark text-white mt-5 p-4'>
        <h1 className='text-danger'>ToDo</h1>
        <h3>{todo?.Todo}</h3>
        <h3>{todo?.Time}</h3>
        <div className='flex justify-end '>
          <ManageTodo isEdit={true} todoId={todo?.id} setIsTodoUpdated={setIsTodoUpdated} />
          <Button onClick={() => handleDelete(todo?.id)} className='ms-5' variant="danger">Delete</Button>
        </div>
      </div>
    </>
  )

}





export default Todo