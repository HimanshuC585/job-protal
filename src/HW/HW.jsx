import React from 'react';
import "./HW.css";
const HW = (data) => {
  return (
    <div>

              <div class="card">
                <h6 class="rate">{data.rate}</h6>
                <h3 class="description">{data.description}</h3>
                <h4 class="logo">{data.logo}</h4>
               
                <button class="btn">view</button>
              </div>
             
        
    </div>
  )
}

export default HW;
