import React from 'react'
import Cards from './Cards';
import {Link} from 'react-router-dom'
function Home() {

    const arr=[{name:"apple",color:"red"},{name:"banana",color:"yellow"},{name:"cherry",color:"red"}]
  return (
    <div>
       
      {arr.map(i=>
       < Cards v1={i.name} v2={i.color}/>)}
       <Link className='button' to="/Counter"> Go To counter</Link>
      
    </div>
  )
}

export default Home
