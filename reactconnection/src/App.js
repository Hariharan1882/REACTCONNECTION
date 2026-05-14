import './App.css';
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ViewEmployee from './components/view';
import ListEmployee from "./components/list";
import CreateOrUpdate from "./components/createorupdate";
import HeaderComponent from "./components/header";

function App() {
  return (
   <>
   <Router>
    <div className='container'>
      <HeaderComponent/>
      <Routes>
        <Route exact path='/' element={<ListEmployee/>}></Route>
        <Route exact path='/add-employee/:id' element={<CreateOrUpdate/>}></Route>
        <Route exact path='/View-employee/:id' element={<ViewEmployee/>}></Route>

      </Routes>
    </div>
   </Router>
   </>
  );
}

export default App;