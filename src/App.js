import React from 'react';
// import { Counter } from './features/counter/Counter';
import './App.css';
import Header from './components/Header'
import Home from './components/Home'
import Detail from './components/Detail';
import Login from './components/Login';
import Av from './components/Avenger';
import Incredibles from './components/Incredibles';
import Legends from './components/Legends';
import Soul from './components/soul';
import Moana from './components/Moana';
import Falcon from './components/Falcon';
import InsideOut from './components/Inside';
import Burrow from './components/Burrow';
import Simpsons from './components/Simpsons';
import Edna from './components/Edna';
import Raya from './components/Raya';
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
  } from "react-router-dom";

function App() {
  return (
      <Router>
        <Main />
      </Router>
  );
}

function Main() {
  const location = useLocation();

  return (
    <>
     <ToastContainer position="top-center" autoClose={1000} />
      {location.pathname !== '/' && <Header />}
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/Home' element={<Home />} />
        <Route path='/$@675889491' element={<Av />} />
        <Route path='/$@675889492' element={<Incredibles />} />
        <Route path='/$@675889493' element={<Detail />} />
        <Route path='/$@675889494' element={<Legends />} />
        <Route path='/$@675889495' element={<Soul />} />
        <Route path='/$@675889496' element={<Moana />} />
        <Route path='/$@675889497' element={<Falcon />} />
        <Route path='/$@675889498' element={<InsideOut />} />
        <Route path='/$@675889499' element={<Burrow />} />
        <Route path='/$@6758894991' element={<Simpsons />} />
        <Route path='/$@6758894992' element={<Edna />} />
        <Route path='/$@6758894993' element={<Raya />} />
        
      </Routes>
    </>
  );
}

export default App;
