


import React from "react";
import { Route,Routes,BrowserRouter } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
import AddUser from "./Adduser";
function App(){
  return(
    <div>

<BrowserRouter>
<Routes>
  <Route path="" element={<Login/>}/>
  <Route path="register" element={<Register/>}/>
  <Route path="home"  element={<Home/>}/>
  <Route path="add-user" element={<AddUser/>}/>
</Routes>
</BrowserRouter>
    </div>
  )
}
export default App;

