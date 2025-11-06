import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'
import UserProvider from './context/UserContext'
//import pages
import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'
import Home from './pages/Dashboard/Home'
import Income from './pages/Dashboard/Income'
import Expense from './pages/Dashboard/Expense'
import News from './pages/Dashboard/News'
import Ask from './pages/Dashboard/Ask'

import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <>
      <UserProvider>
        <div>
          <Router>
            <Routes>
              <Route path="/" element={<Root />} />
              <Route path='/login' exact element={<Login />} />
              <Route path='/signup' exact element={<SignUp />} />
              <Route path='/dashboard' exact element={<Home />} />
              <Route path='/income' exact element={<Income />} />
              <Route path='/expense' exact element={<Expense />} />
              <Route path='/news' exact element={<News />} />
              <Route path='/ask' exact element={<Ask />} />
            </Routes>
          </Router>
        </div>
        <Toaster
          toastOptions={{
            className: "",
            style: {
              fontSize: '13px'
            }
          }
          }
        />
      </UserProvider>
    </>
  )
}

export default App

const Root = () => {
  //check if token is present in local storage
  const isAuthenticated = !!localStorage.getItem('token');

  //redirect to dashboard if authenticated, else to login
  return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
}