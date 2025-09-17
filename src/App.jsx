import { useState } from 'react'

import './App.css'

export const checkPasswordStrength = (password) => {
  let n = password.length;
  let m = 0;
  if (n >= 8) {
    m += 1;
  }
  if (password.match(/[A-Z]/)) {
    m += 1
  }
  if (password.match(/[a-z]/)) {
    m += 1;
  }
  if (password.match(/[0-9]/)) {
    m += 1;

  }
  if (password.match(/[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?~]/)) {
    m += 1;

  }
  if (m === 0) {

    return "Weak Password";
  }
  else if (m === 1) {
    return "Level 1";
  }
  else if (m === 2 || m === 3) {
    return "Level 2";
  }
  else if (m >=4) {
    return "Level 3";
  }
};


function App() {
 const [focused, setFocused] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
   
  const handler = () => {
    setStrength(checkPasswordStrength(password));
  }

  return (
     <div style={{textAlign:"center",marginTop:"100px"}}>
      <h2>Password Strength Checker</h2>
      <input type="password"
        value={password}

        style={{
        border: "1px solid",
        borderColor: focused ? "blue" : "grey"
        }}
        onChange={(e)=>setPassword(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur ={()=>setFocused(false)}
        placeholder="Enter password"></input>
      <button onClick={handler}>Check Strength</button>
      {strength && <p>Strength: {strength}</p>}
    </div>
  );
 
};

export default App
