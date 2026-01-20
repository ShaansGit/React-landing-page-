import React from 'react'
import RightCard from './RightCard'
import RightCardContent from './RightCardContent'

const RightContent = (props)=>{
  return (
    <div id='right' className=' p-6 flex  overflow-auto flex-nowrap gap-10 h-full w-3/4 '>
      
    {props.users.map(function(elem,idx){

      return <RightCard  color={elem.color} key={idx} id={idx}  img={elem.img} tag={elem.tag}/>
 
    })}





   </div>
 )

}

export default RightContent
