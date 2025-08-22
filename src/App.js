import React from 'react'
import Home from './components/Home'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Counter from './components/Counter'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Counter' element={<Counter/>}/>

      </Routes>
    </Router>
  )
}
export default App
