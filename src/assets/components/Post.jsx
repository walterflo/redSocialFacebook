import React from 'react'

export default function Post({user, time, text, image}) {
  return (
    <>
    <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br/>
        <img src={user.avatar}
        alt="Avatar" 
        className="w3-left w3-circle w3-margin-right" 
        style={{"width":"60px"}}/>
        <span className="w3-right w3-opacity">{time}</span>
        <h4>{user.name}</h4>
        <br/>
        <hr className="w3-clear"/>
        <p>{text}</p>
        { img && <img src={image} style={{ "width":"100%" }} className="w3-margin-bottom"/>}
        <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
            <i className="fa fa-thumbs-up">
            </i>  Like
        </button> 
        <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
            <i className="fa fa-comment">
            </i>  Comment
        </button> 
      </div> 
    
    </>
    
  )
}
