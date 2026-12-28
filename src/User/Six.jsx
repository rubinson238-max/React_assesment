import React from 'react';
import { useContext } from 'react'
import usercontext from './Usercontext';

function Six() {
    const {name} = useContext(usercontext);
    const {email} = useContext(usercontext);
  return (
    <div>
      <p>Name : {name}</p>
      <p>Email : {email}</p>
    </div>
  )
}

export default Six
