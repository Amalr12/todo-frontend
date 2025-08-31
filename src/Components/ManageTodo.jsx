import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


import { addTodoAPI, getEditTodoAPI, UpdateTodoAPI } from '../Services/allApi';
import Todo from './Todo';

function ManageTodo({setIsTodoAddd,isEdit,todoId,setIsTodoUpdated}) {
  console.log(todoId);
  

    const[TodoData,setTodoData]=useState({
        Todo:"",
        Time:""
    })
    console.log(TodoData);

    const handleAddTodo= async ()=>{
      const{Todo,Time}=TodoData
        if(!Todo || !Time){
      alert("Fill the list completly")
    }else{
      try {
        const result=await addTodoAPI(TodoData)
          console.log(result);
          setIsTodoAddd(result)
          handleClose ()
          
      } catch (error) {
        console.log(error);
        
      }
    }

    }

    const getEditTodo=async()=>{
      try {
        const result=await getEditTodoAPI(todoId)
          console.log(result);
          setTodoData(result.data)
          
          
      } catch (error) {
        console.log(error);
        
      }
    }

    const handleUpdateTodo  =async ()=>{
      const{Todo,Time}=TodoData
        if(!Todo || !Time){
      alert("Fill the list completly")
    }else{
      try {
        const result=await UpdateTodoAPI(todoId,TodoData)
          console.log(result);
          handleClose ()
          setIsTodoUpdated(result)
          
      } catch (error) {
        console.log(error);
        
      }
    }
  }
    
  

    
    


    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
    getEditTodo()
  }
  return (
    <>
    {isEdit? <Button variant="dark"  onClick={handleShow}>
        Edit
      </Button>:
        <Button variant="dark" onClick={handleShow}>
        Add Todos
      </Button>
}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
       {isEdit? <Modal.Header closeButton>
          <Modal.Title>Edit ToDos</Modal.Title>
        </Modal.Header>:
           <Modal.Header closeButton>
          <Modal.Title>Add ToDos</Modal.Title>
        </Modal.Header>}
        <Modal.Body>
          <div>
              <label className='mb-3' htmlFor="">ToDo</label>
              <input onChange={(e) => setTodoData({ ...TodoData, Todo: e.target.value })}  className='form-control' type="text" placeholder='TODO' value={TodoData?.Todo}  />
            </div>
             <div>
              <label className='mb-3' htmlFor="">Time</label>
              <input onChange={(e) => setTodoData({ ...TodoData, Time: e.target.value })}  className='form-control' type="text" placeholder='Time' value={TodoData?.Time}  />
            </div>
        </Modal.Body>
        <Modal.Footer>
         <Button variant="secondary" onClick={handleClose}>
            Close 
          </Button>
         {isEdit?   <Button variant="primary" onClick={handleUpdateTodo}>
           Update
          </Button>:
          <Button onClick={handleAddTodo} variant="primary">Add</Button>}
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ManageTodo