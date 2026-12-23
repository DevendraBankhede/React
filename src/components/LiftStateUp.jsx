import { useState } from "react";

export const LiftingState = () => {
     const [inputValue, setInputValue] = useState("");
  return (
    <>
      <InputComponent inputValue={inputValue} setInputValue={setInputValue}/>
      <DisplayComponent inputValue={inputValue}/>
    </>
  );
};

const InputComponent = ({ inputValue, setInputValue }) => {
  

  return (
    < >
      <input
        type="text"
        placeholder="enter ypur name"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="grid m-5  p-5 items-center bg-red-700"
      ></input>
    </>
  );
};

const DisplayComponent = ({inputValue}) =>{
    return <p>The current input value is: {inputValue}</p>
};
