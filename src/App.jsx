import './App.css'
import { lazy, Suspense } from "react"
// import MoviesContextProvider from "./contexts/MoviesContextProvider"
import Footer from './components/footer'
import Navebare from './components/Navebare'
import { BrowserRouter, Routes, Route, createBrowserRouter, RouterProvider } from "react-router"

import { Provider } from "react-redux"
import store from './redux/store'
import Register from './pages/Register'
// import FavPage from './pages/favPage'
const FavPage = lazy(() => import("./pages/favPage"))

const About = lazy(() => import("./pages/About"))

// import NotFound from './pages/NotFound'
const NotFound = lazy(() => import("./pages/NotFound"))


// import MovieDetails from './pages/MovieDetails'
const MovieDetails = lazy(() => import("./pages/MovieDetails"))


// import Home from './pages/Home'
const Home = lazy(() => import("./pages/Home"))

const AddMoviesPage = lazy(() => import("./pages/AddMoviesPage"))

const Login = lazy(() => import("./pages/Login"))

const Layout = lazy(() => import("./pages/Layout"))



function App() {

  const router = createBrowserRouter([
    {
      path: "/", element: <Layout></Layout>
      , children: [
        { index: true, element: <Home></Home> },
        { path: "/about", element: <About></About> },
        { path: "/favPage", element: <FavPage></FavPage> },
        { path: "addMovie", element: <AddMoviesPage></AddMoviesPage> },
        { path: "register", element: <Register></Register> },
        { path: "login", element: <Login></Login> },
        { path: "movies/:moveId", element: <MovieDetails></MovieDetails> }
      ]
    },
    {
      path: "*", element: <NotFound></NotFound>
    }
  ])

  return (
    <>
      <Provider store={store}>
        <Suspense fallback={<div>Loading...</div>}>
          <RouterProvider router={router}></RouterProvider>
        </Suspense>
      </Provider>
    </>
  )
}

export default App
