import React from 'react'

function Two() {
  const emploee = [
    {id:1,name:"arun"},
    {id:2,name:"priya"},
    {id:3,name:"Rahul"}
  ]
  return (
    <div>
      {emploee.map((e)=>(<p Key={e.id}>{e.name}</p>))}
    </div>
  )
}

export default Two
