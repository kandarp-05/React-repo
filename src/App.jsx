import { React, useState } from "react";

const App = () => {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  function submitHandler(e){
    console.log("Form Submitted")
    e.preventDefault();
    const newNotes=[...notes];
    newNotes.push({title,details});
    setNotes(newNotes);
    setTitle("");
    setDetails("");
  }
  function titleChange(e){
    setTitle(e.target.value);
  }
  function detailChange(e){
    setDetails(e.target.value);
  }
  function deleteNote(idx){
    const newTask=[...notes];
    newTask.splice(idx,1);
    setNotes(newTask)
  }
  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form onSubmit={(e)=>{
        submitHandler(e)}} className="p-10 lg:w-1/2 flex gap-4 flex-col  items-start">
          <input
          onChange={(e)=>{
            titleChange(e);
          }}
          className="py-2 outline-none font-medium  w-full px-5 border-2 rounded"
          type="text"
          placeholder="Enter Note heading"
          value={title}
        />
        <textarea
          onChange={(e)=>{
            detailChange(e);
          }}
          value={details}
          className="py-2 outline-none font-medium  h-32 w-full px-5 border-2 rounded"
          type="text"
          placeholder="Enter details"
        />
        <button className="outline-none font-medium bg-white text-black w-full px-5 py-2 rounded border-2">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
      <div className="flex flex-wrap items-start justify-start mt-5 h-full overflow-auto gap-5">
      {
      notes.length!==0? notes.map((item,idx)=>{
        return (
        <div key={idx} className="h-80 w-67 bg-cover rounded-xl bg-amber-200 text-black items-center justify-center p-10">
          <div className="flex justify-end">
          <button id={idx} onClick={()=>deleteNote(idx)} className="bg-red-600 active:scale-95 text-black font-bold rounded-2xl border-black">X</button>
          </div>
          <h1 className="leading-tight text-xl">Title:-<span className="text-blue-500">{item.title}</span></h1>
          <p className="mt-4 leading-tight font-medium">Details:-<span className="text-blue-500">{item.details}</span></p>
        </div>
        )
      }) : <h3 className="text-xl font-bold">Add your first note</h3>
      }
      </div>
      </div>
    </div>
  );
};

export default App;
