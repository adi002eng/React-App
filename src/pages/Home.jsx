import React from 'react'
import Video from '../components/home/Video'
import Hometxt from '../components/home/Hometxt'
import Homebottom from '../components/home/Homebottom'

const Home = () => {
  return (
    <div>

    <div className='h-screen w-screen fixed'>
   
      <div className='h-screen w-screen relative flex flex-col justify-between'>
        <Hometxt/>
        <Homebottom/>
        {/* <Video/> */}
      </div>
      </div> 
         <Video/>    
    </div>
  )
}

export default Home