import React from 'react'

function One(props) {
  return (
    <div>
        <p><b>Name : </b>{props.name}</p>
        <p><b>Department : </b>{props.department}</p>
        <p><b>CGPA : </b>{props.cgpa}</p>
    </div>
  )
}

export default One