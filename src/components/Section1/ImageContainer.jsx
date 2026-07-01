import React from 'react'
import RightCard from './RightCard'

const ImageContainer = (props) => {
  return (
    <div id='right' className='h-full gap-10 flex rounded-4xl overflow-x-auto flex-nowrap w-2/3 p-6'>
        {props.users.map(function (item,idx){
            return <RightCard key={idx} color={item.color} id={idx} img={item.img} tag={item.tag}/>
        })}
    </div>
  )
}

export default ImageContainer