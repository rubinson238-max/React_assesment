import React from 'react'
import { useContext } from 'react'
import usercontext from './Usercontext'

function Five() {
    const {name,setName} = useContext(usercontext);
    const {email,setEmail} = useContext(usercontext)
  return (
    <div>
      <input placeholder='Enter Your Name' value={name} onChange={(e)=>setName(e.target.value)}/>
      <br/>
      <input placeholder='Enter your Email' value={email} onChange={(f)=>setEmail(f.target.value)} />
    </div>
  )
}

export default Five
