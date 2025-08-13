import { useState } from 'react'
import Home from './Pages/Home'
// import { BrowserRouter } from 'react-router-dom';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './componants/Navbar';
import Dashboard from './Pages/Dashboard';
// import Quiz from './Pages/Quiz';
import QuizSelector from './QUESTIONS/QueSelector';
// import QuePage from './QUESTIONS/QuePage';
import Login from './Pages/Login';
// import QuePage from './QUESTIONS/QuePage';



function App() {
  // const [count, setCount] = useState(0)

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home/>
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/dashboard',
      element:<Dashboard />
    },
    {
      path: '/queselector',
      element:<QuizSelector/>
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
{/* <BrowserRouter> */ }
// <Navbar />
// <Login />
// <Home />
// <Dashboard />
{/* <Quiz/> */ }
{/* <QuePage/> */ }
// <QuizSelector />
{/* </BrowserRouter> */ }
// <h1>More Riya</h1>