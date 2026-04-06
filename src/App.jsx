import React, { useState } from "react";
import data from "./data";

const App = () => {
  const [selected, setSelected] = useState("");
  const [currentQuesIndex,setCurrentQuesIndex]=useState(0);

  return (
    <>
      <h1>WildLife Quiz App</h1>
      <div>
            <div key={data[currentQuesIndex].id}>
              {data[currentQuesIndex].question}
              <ul>
                {data[currentQuesIndex].options.map((option) => {
                  return (
                    <div>
                      <input
                        type="radio"
                        value={option}
                        checked={selected === option}
                        onChange={(e) => setSelected(e.target.value)}
                        disabled={selected !== ""}
                      />
                      <label
                        style={{
                          backgroundColor:
                            selected !== "" && option == data[currentQuesIndex].answer
                              ? "green"
                              : selected === option && option !== data[currentQuesIndex].answer
                                ? "red"
                                : "",
                        }}
                      >
                        {option}
                      </label>
                      <br />
                    </div>
                  );
                })}
              </ul>
              {
                currentQuesIndex>0?<button onClick={()=>{
                  if(currentQuesIndex>0)
                  {
                    setCurrentQuesIndex(prev=>prev-1);
                  }
                }}>Prev</button>:<></>
              }
              {
              currentQuesIndex!==data.length-1?<button onClick={()=>{
                if(currentQuesIndex<data.length-1)
                {
                  setCurrentQuesIndex(prev=>prev+1);
                }
              }}>Next</button>:''}
              {
                currentQuesIndex===data.length-1?<button onClick={()=>{}}>Submit</button>:''
              }
            </div>
      </div>
    </>
  );
};

export default App;
