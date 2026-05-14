//  DATE OF CLASS => 3/04/2026

// import React from "react";
// import HW from "./HW/HW";

// const App = () => {
//   return (
//     <div style={{
//         display: "flex",
//         width:"700px",
//         flexWrap: "wrap",
//         gap: "20px",
//         fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'",

//     }}>
//         <div className="card1">   
//         <HW 
//         rate="$120/hr"
//         description="SENIOR UI DEVELOPER"
//         logo ="NIKE"/>
//         <img src="https://cdn-icons-png.flaticon.com/128/732/732229.png" alt="logo" />
        
//         </div>

//        <div className="card2">
//         <HW 
//         rate="$190/hr"
//         description="SENIOR BACKEND DEVELOPER"
//         logo ="GOOGLE"/>
//         <img src="https://cdn-icons-png.flaticon.com/128/300/300221.png" alt="logo"/>
//         </div>
       
//        <div className="card3">
//         <HW
//         rate="$150/hr"
//         description=" FRONTEND DEVELOPER"
//         logo ="AMAZON"/>
//         <img src="https://cdn-icons-png.flaticon.com/128/10096/10096351.png" alt="logo" />
//       </div>

//       <div className="card4">
//         <HW
//         rate="$150/hr"
//         description=" PYTHON DEVELOPER"
//         logo ="BMW"/>
//         <img src="https://cdn-icons-png.flaticon.com/128/10096/10096351.png" alt="logo"/>
//       </div>
      
//       <div className="card5">
//         <HW
//         rate="$200/hr"
//         description=" FULL STACK DEVELOPER"
//         logo ="PORSCHE"/>
//         <img src="https://cdn-icons-png.flaticon.com/128/6594/6594475.png" alt="logo" />
//       </div>
//        <div className="card6">   
//         <HW 
//         rate="$90/hr"
//         description="UI DEVELOPER"
//         logo ="NIKE"/>
//         <img src="https://cdn-icons-png.flaticon.com/128/732/732229.png" alt="logo" />
        
//         </div>

//     </div>
// )}
// export default App;

// DATE OF CLASS => 6/04/26

// import React from "react";
// import "./App.css"
// import { useState } from "react";

// function App() {
//   // Hooks are used to interact with react and react will interact with virtual dom
//   // variables are declared then it shows the value in real dom

//   // let name = "hello"
//   // name = "hello2"
//   const [counter, setCounter] = useState(0);
//   // name => getter functions, it means that you can only read the value from this.
//   // setName => setter functions, you can update the value through this function but can not read it

//   const Clicker = () => {
//     if(counter<100){
//         setCounter(counter+1);

//     }
    
//     // setCounter(counter + 1);
//     // setCounter(counter + 1);

//     //  bench binding {important}
//     // setCounter((prev) => prev + 1);
//     // setCounter((prev) => prev + 1);
//     // setCounter((prev) => prev + 1);
//     // setCounter((prev) => prev + 1);
//     // setCounter((prev) => prev + 1);
//   };

//   const Clicker2 = () => {
//     if(counter>0){
//         setCounter(counter - 1);
//     }
    
//  };
//  const Reset= () => {
//     setCounter(0);
//  }

//   return (
//     <div>
//       <h1
//       // style={{
//       //   backgroundColor: "red",
//       //   color: "whitesmoke",
//       // }}
//       // className="heading"
//       >
        
//       </h1>
//     <div className="card11">
//         <h1>{counter}</h1>
//       <button onClick={Clicker} className="INC">Increment!</button>
//          <button onClick={Reset} className="RST">Reset</button>
//       <button onClick={Clicker2} className="DEC" >Decrement!</button>
//     </div>
//     </div>
//   );
// }

// export default App;


//  DATE OF CLASS => 8/04/2026

//  TAILWIND CSS

// import React from 'react'
// import "./index.css"
// import Header from './TailwindComponents/Header';
// import Footer from './TailwindComponents/Footer';
// import Page1 from './TailwindComponents/page1';
// const App = () => {
//   return (
//     <div className="bg-fuchsia-200 h-screen w-screen">
//       <Header/>
//       <br />
//       <Page1/>
     
//       <Footer/>
//     </div>
//   )
// }

// export default App;

// DATE OF CLASS => 13/04/2026
// import React, { useState } from "react";

// // onChange Event => it is used to track the changes in the input field and it is used with form elements like input, textarea, select etc.
// // two-way binding => it is used to bind the value of the input field with the state variable and it is used with form elements like input, textarea, select etc.
// const App = () => {
//   const [name, setName] = useState(""); // string type ke liye initial value empty string rakhna chahiye, agar aap 0 rakhte hai to input field me 0 dikhai dega
//   const [quantity, setQuantity] = useState(0); // number type ke liye initial value 0 ya empty string dono chal sakte hai, lekin agar aap empty string rakhte hai to input field me placeholder dikhai dega aur agar aap 0 rakhte hai to input field me 0 dikhai dega
//   const [reveiew, setReveiew] = useState(""); // textarea ke liye initial value empty string rakhna chahiye, agar aap 0 rakhte hai to textarea me 0 dikhai dega
//   const [paymentMethod, setPaymentMethod] = useState(""); // select ke liye initial value empty string rakhna chahiye, agar aap 0 rakhte hai to select me 0 dikhai dega

//   const handleChange = (event) => {
//     setName(event.target.value); // niche value ko update karne ke liye useState ka setter function use kiya hai
//   };

//   const handleQuantity = (event) => {
//     setQuantity(event.target.value); // niche value ko update karne ke liye useState ka setter function use kiya hai
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault(); // form submit hone par page reload nahi hoga
//     console.log("Form submitted by:", name); // form submit hone par name ko console me print karne ke liye

//     setName(""); // form submit hone ke baad input field ko empty karne ke liye useState ka setter function use kiya hai
//   };

//   return (
//     <div className="mt-10">
//       <form onSubmit={handleSubmit}>
//         <label className="text-white text-2xl mr-3">Name:</label>
//         <input
//           type="text"
//           placeholder="Enter Your Name"
//           className="bg-white rounded-md p-3 text-black"
//           value={name}
//           onChange={handleChange}
//         />
//         <h2>{name}</h2>
//         <br /> <br />
//         <input
//           type="number"
//           value={quantity}
//           onChange={handleQuantity}
//           className="bg-white rounded-md p-3 text-black"
//         />
//         <h2>{quantity}</h2> 
//         {/* <button type="submit">Submit</button> */}
//         <br /> <br />
//         <textarea
//           value={reveiew}
//           onChange={(e) => setReveiew(e.target.value)}
//           placeholder="Write Your Review"
//         ></textarea>
//         <h2>{reveiew}</h2>
//         <br /> <br />
//         <select
//           value={paymentMethod}
//           onChange={(e) => setPaymentMethod(e.target.value)} //
//           className="text-white"
//         >
//           <option value="">Select Payment Method</option>
//           <option value="Credit Card">Credit Card</option>
//           <option value="Debit Card">Debit Card</option>
//           <option value="Net Banking">Net Banking</option>
//           <option value="UPI">UPI</option>
//           <option value="Cash">Cash</option>
//         </select>
//         <h2>Payment method: {paymentMethod}</h2>
//       </form>
//     </div>
//   );
// };

// export default App;

// import React, { useState } from "react";


// function App() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     username: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//     gender: ""
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//     // console.log(formData); 
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     console.log("Form Submitted:", formData);
//     alert("Registration Successful!");
//   };

//   return (
//     <div className="container">
//       <form className="form" onSubmit={handleSubmit}>
//         <h2>Registration</h2>

//         <div className="grid">
//           <div>
//             <label>Full Name</label>
//             <input
//               type="text"
//               name="fullName"
//               placeholder="Enter your name"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div>
//             <label>Username</label>
//             <input
//               type="text"
//               name="username"
//               placeholder="Enter your username"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div>
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div>
//             <label>Phone Number</label>
//             <input
//               type="tel"
//               name="phone"
//               placeholder="Enter your number"
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter your password"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div>
//             <label>Confirm Password</label>
//             <input
//               type="password"
//               name="confirmPassword"
//               placeholder="Confirm your password"
//               onChange={handleChange}
//               required
//             />
//           </div>
//         </div>

//         <div className="gender">
//           <label>Gender</label>
//           <div className="gender-options">
//             <label>
//               <input
//                 type="radio"
//                 name="gender"
//                 value="male"
//                 onChange={handleChange}
//               />
//               Male
//             </label>

//             <label>
//               <input
//                 type="radio"
//                 name="gender"
//                 value="female"
//                 onChange={handleChange}
//               />
//               Female
//             </label>

//             <label>
//               <input
//                 type="radio"
//                 name="gender"
//                 value="na"
//                 onChange={handleChange}
//               />
//               Prefer not to say
//             </label>
//           </div>
//         </div>

//         <button type="submit" className="btn">
//           Register
//         </button>
//       </form>
//     </div>
//   );
// }

// export default App;


// date of class => 15/04/2026

// import React, { useEffect, useState } from 'react'
// import { use } from 'react';


// const App = () => {
//     const [count, setCount] = useState(0);
//     const [number, setNumber] = useState(20)
//     // usage of useEffect are :
//     // 1. Fetching data
//     // 2. Setting up subscriptions
//     // 3. Manually changing the DOM
//     // 4. Cleaning up subscriptions
//     // 5. Mount and unmounted the component
    
//     // useEffect is a hook that allows you to perform side effects in functional components

//     // syntax of useEffects : 

//      // useEffect(function(){}, [])

//      // dependency array is optional
//      const handleClick = () => {
//         setCount(count + 1)
//         console.log("Button is clicked, Increment");

//      }

    
     
//      const handleDecrement = () => {
//         setNumber(number - 1)
//         console.log("Button is clicked, Decrement");
//      }

//       const fetchData = async () => {
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//         const data = await response.json();
//         console.log(data)
        
//      }
    
//      useEffect(() => {
//         fetchData()
//      }, [count])
//     //  useEffect(() => {
//     //     console.log("Component is Mounted");
//     //  }, [number, count])

//      // use cases are 3:
//      // 1. without dependency array => it will re-render after every render
//      // 2. with empty dependency array => it will run only once after the initial render
//      // 3. with dependency array => it will run when the dependency changes
     
//   return (
//      <div>
//         <h1>Usage of useEffect</h1>

// <h2>{count}</h2>
//         <button onClick={handleClick}>Click me</button>
//         <h2>{number}</h2>
//         <button onClick={handleDecrement}>Decrement</button>

//         {/* <h1>{data[0].title}</h1> */}

//         {data.map((item) => (
//             <h1 key={item.id} className='text-white'>{item.title}</h1>
//         ))}

//      </div>
// )
// }

// export default App;



// Date of class => 16/04/26

// import React from "react"
// import "./index.css" // for tailwind css
// import Header from "./Date16april26/Header";
// import About from "./Date16april26/About";
// import Contact from "./Date16april26/Contact";
// import Services from "./Date16april26/Services";
// import NotFoundError from "./Date16april26/NotFoundError";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// const App = () => {
//   return (
//     <div className="bg-blue-300 h-250 w-screen ">  
//       <BrowserRouter>
//       <Header/>
//       <Routes>
//         <Route path="/home" element={<h1 className='text-center text-2xl text-black mt-4'>WELCOME TO HOME</h1>} />
//         <Route path="/about" element={<About/>} />
//         <Route path="/contact" element={<Contact/>} />
//         <Route path="/services" element={<Services/>} />
//         <Route path="*" element={<NotFoundError/>} />

//       </Routes>
//       </BrowserRouter>
// </div>

    
//   )
// }

// export default App;


// PROJECT DATED => 23/04/2026
// PROJECT TOPIC => FOOD APP
// import React from 'react'
// import Header from './Project/Header'
// import Home from './Project/Home'
// import Footer from './Project/Footer'
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from './Project/Login'
// import Readmorebtn from './Project/Readmorebtn'
// import Order from './Project/Order'
// import "./index.css"
// const App = () => {
//   return (
//     <div className=' h-screen w-screen w-hidden'>
//       <BrowserRouter>
//       <Header/>
//       <Routes>
//          <Route path="/login" element={<Login/>} />
//       </Routes>
//       <Home/>
//       <Routes>
//         <Route path="/order" element={<Order/>} />
//          <Route path="/readmorebtn" element={<Readmorebtn/>} />
//        </Routes>
//       <Footer/>
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App;

// DATE OF PROJECT  => 3/04/2026
// PROJECT TOPIC => Carrer Bridge

import React from 'react'
import Header from './Jobprofileproject/Header'
import Project2 from './Jobprofileproject/Project2'
import About from './Jobprofileproject/About'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import './index.css'

const App = () => {
  return (

    <BrowserRouter>

      <Header />

      <Routes>

        <Route
          path="/"
          element={<Project2 />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App

    







