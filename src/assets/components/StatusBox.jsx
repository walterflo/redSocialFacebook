import React, { useState } from 'react'


export default function StatusBox({ onPost }) {
const [text, setText] = useState('Feeling Blue')
const submit = () => {
    if (onPost) onPost(text)
    setText('')
}
return (
<div>
    <div contentEditable suppressContentEditableWarning onInput={(e) => setText(e.currentTarget.textContent)} className="w3-border w3-padding" 
        style={{"minHeight":"40"}}>{text}
    </div>
    <button type="button" className="w3-button w3-theme" onClick={submit} 
    style={{"marginTop":"8"}}><i className="fa fa-pencil"></i> Post</button>
</div>
)
}
