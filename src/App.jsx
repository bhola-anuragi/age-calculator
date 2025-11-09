import React, { useState, useRef } from "react";

function App() {
  let [age,setAge] = useState(0)
  let [birthValue,setBirthValue] = useState(0)
  const ageCountFun = () => {
    const currDate = new Date()
    const currYear = currDate.getFullYear()
    const currMonth = currDate.getMonth()
    const currDay = currDate.getDate()

    const birthDate = new Date(birthValue)
    const birthYear = birthDate.getFullYear()
    const birthMonth = birthDate.getMonth()
    const birthDay = birthDate.getDate()

    if(currYear === birthYear){
      if(currMonth === birthMonth){
        setAge(`${currDay-birthDay} Day`)
      }
      else{
        setAge(`${currMonth-birthMonth} Month`)
      }
    }
    else{
      setAge(`${currYear-birthYear} Year`)
    }

  }
  return (
    <>
      <div className="h-screen w-full flex justify-center">
        <div className="bg-gray-100 h-max w-lg p-10 flex justify-center items-center flex-col rounded-md mt-10">
          <p className="text-3xl font-bold mb-5">Age Calculator</p>
          <p>select your date of birth:</p>
          <input type="date" 
          className="border-2 rounded-sm px-10 py-1"
          onChange={(e) => setBirthValue(e.target.value)}/>
          <button className="bg-blue-500 text-white px-5 py-1 rounded-2xl mt-5 mb-5"
          onClick={ageCountFun}>click</button>
          <p>your age is: <span className="font-bold">{age}</span></p>
        </div>
      </div>
    </>
  );
}

export default App;
