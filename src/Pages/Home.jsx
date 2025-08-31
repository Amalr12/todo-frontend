import React from 'react'
import  { useNavigate }  from 'react-router-dom'

function Home() {
  const navigate =useNavigate()
  return (
    <> <section className="hero-section  bg-light justify-center md:d-flex" style={{backgroundImage:"https://cdn.neowin.com/news/images/uploaded/2018/06/1528152901_microsofttodo.jpg"}}>
        <div className="hero-overlay transparent justify-center ">
          <h1 className="mb-3" style={{ fontStyle: "normal" }}>ToDo  APP</h1>
          <p className="mb-4"></p>
          <button onClick={()=>navigate("/dashboard")}  href="#" className="btn btn-dark px-4 py-2 m-20">Go to Dashboard</button>
        </div>
      </section>
      </>
  )
}

export default Home