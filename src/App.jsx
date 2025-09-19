import { useState } from "react"
import Navbar from "./assets/components/Navbar"
import Profile  from "./assets/components/Profile"
import Post from "./assets/components/Post"
import Footer from "./assets/components/Footer"
import Accordion from "./assets/components/Accordion"
import Interests from "./assets/components/Interests"
import AlertBox from "./assets/components/AlertBox"
import StatusBox from "./assets/components/StatusBox"

import './App.css'

export default function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: {name: 'Jhon Doe', avatar: 'https://www.w3schools.com/w3images/avatar2.png'},
      time: '1',
      text: {text},
      image: 'https://www.w3schools.com/w3images/lights.jpg'
    },
    {
      id: 2,
      user: { name: 'Jane Doe', avatar: 'https://www.w3schools.com/w3images/avatar5.png' },
      time: '16 min',
      text: 'Otro post de ejemplo para mostrar la lista de posts.'
    }
  ])

  const addPost = (text) =>{
    if (!text || !text.trim()) return
    const newPost = {
      id: Date.now(),
      user: { name: 'You', avatar: 'https://www.w3schools.com/w3images/avatar6.png' },
      time: 'Just now',
      text
    }
    setPosts([newPost.id, ...posts])
  }

  return (
    <>
    <div className="w3-theme-l5">
      <Navbar />

      <div className="w3-container w3-content" 
              style={{ "maxWidth": "1400px", "marginTop": "80px" }}>        
        <div className="w3-row">

                  {/* Left column */}
                  <div className="w3-col m3">
                    <Profile />
                  </div>
                  <div className="w3-card w3-round">
              <div className="w3-white">
                <Accordion title="My Groups" icon="fa fa-circle-o-notch">
                  <p>Grupo A
                    <br/>
                    Grupo B
                  </p>
                </Accordion>
                <Accordion title="My Events" icon="fa fa-calendar-check-o">
                  <p>Evento 1<br/>
                    Evento 2
                  </p>
                </Accordion>
                <Accordion title="My Photos" icon="fa fa-users">
                    <div className="w3-row-padding">
                      <br />
                      <div className="w3-half">
                        <img src="https://www.w3schools.com/w3images/lights.jpg" 
                        style={{ "width": "100%" }} className="w3-margin-bottom" alt="" />
                      </div>
                      <div className="w3-half">
                      <img src="https://www.w3schools.com/w3images/nature.jpg" 
                      style={{ "width": "100%" }} className="w3-margin-bottom" alt="" />
                      </div>
                    </div>
                </Accordion>
                </div>
              </div>
                 <br/>
          <Interests />
                  <br/>

          <AlertBox />
        </div>
                        {/* Middle column */}
          <div className="w3-col m7">
                <div className="w3-row-padding">
                  <div className="w3-col m12">
                    <div className="w3-card w3-round w3-white">
                      <div className="w3-container w3-padding">
                      <h6 className="w3-opacity">Social Media template by w3.css</h6>
                      <StatusBox onPost={addPost} />
                      </div>
                    </div>
                  </div>
                </div>
        {posts.map(p => (
        <Post key={p.id} {...p} />
      ))}
      </div>
          {/* Right column */}
      <div className="w3-col m2">
        <rightColunm/>    
      </div> 

    </div>
        <Footer />
  </div>
<div/>
  
    </>
  )
}
