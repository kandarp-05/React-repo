import React from 'react'
import LeftText from './LeftText'
import ImageContainer from './ImageContainer'

const Center = (props) => {
  return (
    <div className='pb-20 pt-6 flex items-center gap-10 justify-between  h-[90vh] px-1'>
        <LeftText/>
        <ImageContainer users={props.users}/>
    </div>
  )
}

export default Center