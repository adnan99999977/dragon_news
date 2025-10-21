import React from 'react'
import Marquee from 'react-fast-marquee'

const Latest = () => {
  return (
    <div className='h-17 bg-base-200 center-items gap-4 cursor-pointer mt-4 px-5'>
       <button className='bg-secondary text-white px-4 py-2 rounded-r-4xl'>Latest</button>

       <Marquee className=' flex gap-4 font-semibold ' pauseOnHover >
         <p>A devastating fire broke out on October 18 at Hazrat Shahjalal International Airport in Dhaka, engulfing the import cargo terminal.</p>
             This incident has sever
            <p> The blaze destroyed raw materials, apparel, and product samples, leading to estimated losses of up to $1 billion.</p>
            <p>ely impacted Bangladesh's $47 billion garment export industry during its peak season.</p>
       </Marquee>
      
    </div>
  )
}

export default Latest