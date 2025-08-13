import React, { use, useState } from 'react'

export default function About(props) {
    
    // const[myStyle,setMyStyle]=useState({
    //     backgroundColor:'black',
    //     color:'white'
    // })
  let myStyle={
    color:props.mode==='dark'?'white':'#042743',
    backgroundColor:props.mode==='dark'?'rgb(36 74 104)':'white'
  }
  let newStyle={
    color:props.mode==='dark'?'white':'black',
  }
  return (
    <>
    <h1 style={newStyle}>"Learning. Building. Evolving."</h1>
    <div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
    <h1>About us</h1>
      <div className="accordion" id="accordionExample" style={myStyle}>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
              style={myStyle}
            >
              <strong>About Us</strong>
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style={myStyle}>
              I’m Swarnadep Rana, a passionate learner and creator focused on technology and design. I specialize in front-end development, the MERN stack, UI/UX design, and data structures, always aiming to craft digital experiences that feel seamless and meaningful. My curiosity pushes me to explore new technologies, from building mobile apps in Kotlin to developing full-stack web applications, all with the goal of solving real problems and improving user experiences.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
              style={myStyle}
            >
             <strong>Free to use</strong>
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style={myStyle}>
              Beyond tech, I believe in a balanced life. Fitness and self-improvement are integral to who I am, and I’m actively working toward building an athletic physique while sharpening my mind and skillset. I approach every challenge with discipline and curiosity, whether it’s learning a new framework, refining design principles, or taking on personal growth goals.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
              style={myStyle}
            >
              <strong>Positive Note</strong>
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style={myStyle}>
              At my core, I’m creative yet practical—a problem solver who loves to build solutions that blend functionality with creativity. I see every project as an opportunity to learn, innovate, and create something meaningful. I’m always evolving, ready to embrace challenges, and excited to make an impact through my work.
            </div>
          </div>
        </div>
      </div>
      
    </div>
    </>
  );
}
