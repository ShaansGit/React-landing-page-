import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = (props) => {
  return (
    <div className='pb-15 pt-6 px-13 gap-10 flex items-center h-[90vh] '>
      <LeftContent />
      <RightContent  users={props.users}/>
    </div>
  )
}

export default Page1content
