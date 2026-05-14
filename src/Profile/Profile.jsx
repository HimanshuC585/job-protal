import React from "react";
import "./profile.css";
const Profile = (data) =>{
    return ( 
     <div>
        <div className="card">
            <img src={data.image} />
            <h2>{data.name}</h2>
            <h3>{data.bio}</h3>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae incidunt saepe natus? Inventore, iusto. Laborum cum distinctio minima odit, autem esse labore at deleniti! Aspernatur deleniti voluptatibus a dolore natus.
            </p>
        </div>
    </div>
    )
}
export default Profile;








// function add(a, b) {
//   return a + b
// }

// add(2, 3)