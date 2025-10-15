"use client"
import { useState } from "react";

export default function Home() {
  const [file,setFile] = useState<File | null>(null);
  return (
    <form onSubmit={(event)=>{
      event.preventDefault(); // prevent the default action
      // upload the file
      const formData = new FormData();
      if (file !== null)
        formData.set("file",file);
      else
        alert("please add a file");
      fetch("./api/uploadFile",{
        method: "POST",
        body: formData
      }).then(response=>response.text()).then(text=>console.log(text));
    }}>
      <input type="file" name="file" onChange={(event)=>{
        if (event.target.files !== null)
          setFile(event.target.files[0]);
        
      }}/>
      <button type="submit">Upload</button>
    </form>
  );
}
