import React from 'react'

function  DashNewBoard() {
    const [name,setname] =useState("")
    const handleName =()=>{
        const userData = JSON.parse(sessionStorage.getItem('userdata'));
        setname(userData.name)
    }
    useEffect(()=>{
        handleName()
    },[])
  return (
    <>
      <h1 className="text-3xl font-bold underline">Landing Page</h1>
      <div className="">
        <h1>name : {name}</h1>
      </div>
    </>
  )
}


export default DashNewBoard

