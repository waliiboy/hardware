import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Mpesapayments from './components/Mpesapayments';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Videos from './components/Videos';

const App = ()=> {
return(
  <BrowserRouter>
  {/* navigation goes here */}
  <Navbar/>
   {/* Routes  goes here*/}
      <Routes>
        <Route path="/" element={<Getproducts />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Signin" element={<Signin />} />
        <Route path="/Addproducts" element={<Addproducts />} />
        <Route path="/Mpesapayments" element={<Mpesapayments />} />
        <Route path="/Videos" element={<Videos />} />
      </Routes>
                {/* footer goes here */}
                <Footer/>


  </BrowserRouter>

  )
}
export default App