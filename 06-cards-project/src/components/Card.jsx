import React from 'react'
import  {Bookmark} from 'lucide-react'
 
const Card = () => {
  return (
      <div className='card'> 
    
            <div>
                 <div className="top"> 
           <img src="https://imgs.search.brave.com/aKjJtVLB2gXK2UrRpzm-M0uA41GtzkhHgDm1NwChYoU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE0L2Rm/LzFlLzE0ZGYxZTg4/ZWY0ZTUzYzgxODRl/MzdhZTAyZDcwNDFm/LmpwZw" alt=""/>
          < button>Save <Bookmark size={12} /></button>
          </div>
    
          <div className="center">
            <h3>Amazon <span> 5 days ago </span></h3>
            <h2> Senior UI/UX Designer</h2>
            <div className='tag'>
              <h4> Part time </h4>
              <h4> Senior Level </h4>
            </div>
            </div>
            </div>
            <div className="bottom">
              <div>
             
                  <h3>$120/hr</h3>
                  <p> Mumbai , India</p>
                </div>
            
                <button>Apply Now</button>
     
            </div>
          </div>
      )
      }
      
export default Card

