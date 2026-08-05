import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dash from './client/pages/Dashboard.jsx'
import Login from './client/pages/Login.jsx'
import Join from './client/pages/Join.jsx'
import NotFound from './client/pages/NotFound.jsx'
import SearchProvider from './client/context/Search.jsx'

function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Routes>
          <Route path='/' element={<Login />}  />
          <Route path='/join' element={<Join />}  />
          <Route path='/Dashboard/:id' element={<Dash />}  />
          <Route path='*' element={<NotFound/>}  />
        </Routes>
      </SearchProvider>
    </BrowserRouter>
  )
}

export default App;