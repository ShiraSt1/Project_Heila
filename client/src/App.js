import Register from './Components/Register';
import Login from './Components/Login';
import Tasks from './Components/Tasks';
import { Routes, Route } from "react-router-dom";
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<Register />} />
          <Route path='/tasks' element={<Tasks />} />
      </Routes>
    </div>
  );
}

export default App;
