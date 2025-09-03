import React from 'react'

function Box(props) {
  return (
    <div className='box' onClick={props.onclick}>
      <h3>{props.value}</h3>
    </div>
  )
}

export default Box