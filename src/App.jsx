import {Routes, Route} from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from "./pages/Home.jsx"
import Login from "./pages/Login.jsx"
import Signup from "./pages/Signup.jsx"
import Favourites from "./pages/Favourites.jsx"
import RecipeDetails from "./pages/RecipeDetails.jsx"
import "./styles/global.css"
import { useState } from 'react'



function App(){
const [favourites, setFavourites] = useState([]);

  return (
    <>
   <Routes>
    <Route path="/"  element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="login"  element={<Login />}/>
    <Route path="signup"  element={<Signup />}/>
    <Route path="favourites"  element={<Favourites favourites={favourites}/>}/>
    <Route path="recipe/:id"  element={<RecipeDetails favourites={favourites} setFavourites={setFavourites}/>}/>
    </Route>
   </Routes>
</> 
     
  );
}
export default App;
