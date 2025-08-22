import React from 'react'

function Cards(props) {
    const {v1,v2}=props;
  return (
    <div className='cards'>
        <li>{v1}</li>
        <li>{v2}</li>
        
    </div>
  )
}

export default Cards
