import React from 'react'
import { MoveRight } from "lucide-react";
const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between">
        <h2 className="bg-white rounded-full h-12 w-12 flex justify-center items-center font-semibold">{props.idx+1}</h2>
        <div>
          <p className="leading-relaxed  text-white mb-14 text-xl">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            doloremque perferendis placeat dignissimos vitae sed!
          </p>
          <div className="flex justify-between">
          <button style={{backgroundColor:props.color}} className=" text-white font-medium px-8 py-2 rounded-full text-lg">{props.tag}</button>
          <button style={{backgroundColor:props.color}} className=" text-white font-medium px-3 py-2 rounded-full text-lg" >
            <MoveRight />
          </button>
        </div>
        </div>
      </div>
  )
}

export default RightCardContent