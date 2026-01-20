import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between  '>
       <h2 className='bg-white text-2xl font-bold rounded-full h-10 w-10 flex justify-center items-center'> {props.id+1} </h2>  
    
        <h2 className=' mt-62 text-sl font-bold text-white'> This is Shantanu's React mini project Lorem, ipsum dolor sit amet consectetur adipisicing. </h2>
        
        <div>
            <button  style= {{backgroundColor:props.color}}className=' mt-2 text-white font-bold py-1 px-8 rounded-full  '>{props.tag}</button>
        </div>
        
    </div>
         
  )
}

export default RightCardContent
