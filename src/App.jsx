import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users =[
    {
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro: '',
      color:'royalblue',
      tag: 'Satisfied'
    },

    {img: 'https://images.unsplash.com/photo-1521898284481-a5ec348cb555?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      intro: '',
      color:'lightseagreen',
      tag: 'Underserved'
    },

    {img: 'https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODl8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      intro: '',
      color:'orange',
      tag: 'Underbanked'
    },

     {img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      intro: '',
      color:'maroon',
      tag: 'Underwork'
    },
    {
      img:'https://images.unsplash.com/photo-1666558893391-ba80b7dd7561?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGpvYiUyMGhkfGVufDB8fDB8fHww',
      
      intro:'',
      color:'lightpink',

      tag:'Underpressure'

    }

  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
   
    </div>
  )
}

export default App
