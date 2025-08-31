import { commonApi } from "./commonApi"
import  {ServerURL}  from "./ServerURL"


 export  const addTodoAPI= async (reqBody)=>{
       return await commonApi("POST", `${ServerURL}/todos`, reqBody)
 }
 
 export  const getTodoAPI= async ()=>{
       return await commonApi("GET", `${ServerURL}/todos`, "")
 }
 

export const deleteTodoAPI= async(id)=>{
    return await commonApi("DELETE",`${ServerURL}/todos/${id}`,"")
}


export const getEditTodoAPI= async(id)=>{
    return await commonApi("GET",`${ServerURL}/todos/${id}`,"")
}

export const UpdateTodoAPI= async(id,reqBody)=>{
    return await commonApi("PUT",`${ServerURL}/todos/${id}`,reqBody)
}