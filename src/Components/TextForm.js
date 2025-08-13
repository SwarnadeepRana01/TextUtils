import React, {useState} from "react";

export default function TextForm(props) {
  const handleUpperClick=()=>{
    console.log("UpperCase was clicked");
    let newText=Text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to UpperCase","success")
  }
  const handleLowerClick=()=>{
    //console.log("UpperCase was clicked");
    let newText=Text.toLowerCase();
    setText(newText)
    props.showAlert("Converted to LowerCase","success")
  }
  const handleClearClick=()=>{
    let newText='';
    setText(newText);
    props.showAlert("Text Deleted","warning")
  }
  const handleExtraSpaces=()=>{
    let newText = Text.replace(/\s+/g, ' ').trim();
    setText(newText);
  }
  const handleCapitalize = () => {
  let newText = Text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  setText(newText);
  };

  const handleOnChange=(event)=>{
    console.log("on change")
    setText(event.target.value)
  }
  
  const[Text,setText]=useState('Enter text');
  return (
    <>
    <div className="container " style={{color:props.mode==='dark'?'white':'#042743'}}>
    <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          id="myBox"
          value={Text}
          style={{backgroundColor:props.mode==='dark'?'#13466e':'white',color:props.mode==='dark'?'white':'#042743'}}
          onChange={handleOnChange}
          rows="10"
        ></textarea>
      </div>
      <button disabled={Text.length===0} className="btn btn-success mx-3 my-3" onClick={handleUpperClick}>Convert to UpperCase</button>
      <button disabled={Text.length===0} className="btn btn-success mx-3 my-3" onClick={handleLowerClick}>Convert to LowerCase</button>
      <button disabled={Text.length===0} className="btn btn-danger mx-3 my-3" onClick={handleClearClick}>Clear Text</button>
      <button disabled={Text.length===0} className="btn btn-warning mx-2 my-3" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
      <button disabled={Text.length===0} className="btn btn-info mx-2 my-3" onClick={handleCapitalize}>Capitalize Words</button>

    </div>
    <div className="container my=5" style={{color:props.mode==='dark'?'white':'#042743'}}>
      <h1>Text Summary</h1>
      <p>{Text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {Text.length} characters</p>
      <p>{0.08*Text.split(" ").filter((element)=>{return element.length!==0}).length} minutes to read</p>
      <h3>Preview</h3>
      <p>{Text.length>0?Text:'Nothing to preview'}</p>
    </div>
    </>
  );
}
