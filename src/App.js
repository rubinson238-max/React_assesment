import React , {useState} from 'react'
import One from './Props/One'
import Two from './Emploee/Two'
import Four from './Counter/Four'
import usercontext from "./User/Usercontext";
import Five from './User/Five';
import Six from './User/Six';
import Three from './Grid/Three';

function App() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  return (
    <div>
      {/* <One name="Rubinson" department="MCA" cgpa="80.8" />
      <br/><br/>
      <Two />
      <br/><br/> */}
      <Three/>
      {/* <br/><br/>
      <Four/>
      <br/><br/>
      <usercontext.Provider value={{ name,setName,email,setEmail}}>
        <Five/>
        <Six/>
      </usercontext.Provider> */}
    </div>
  )
}

export default App
