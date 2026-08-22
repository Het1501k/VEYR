import React, {
  lazy,
  Suspense,
  useEffect,
  useState,
} from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import ScrollToTop from './components/ScrollToTop'


/* =========================================================
   LAZY LOAD PAGES
   Each page gets its own JS chunk.
   It will NOT be downloaded until the route is visited.
========================================================= */

const Home = lazy(() => import('./pages/Home'))
const Shop = lazy(() => import('./pages/Shop'))
const Collection = lazy(() => import('./pages/Collection'))
const Lookbook = lazy(() => import('./pages/Lookbook'))

const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const Shipping = lazy(() => import('./pages/Shipping'))
const Contact = lazy(() => import('./pages/Contact'))


/* =========================================================
   PAGE LOADING FALLBACK
========================================================= */

const PageLoader = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#e9e5dc] text-[#171817]">
      <div className="flex flex-col items-center gap-5">

        <div className="h-px w-20 overflow-hidden bg-[#171817]/10">
          <div className="h-full w-1/2 animate-pulse bg-[#171817]" />
        </div>

        <span className="text-[8px] uppercase tracking-[0.35em] opacity-40">
          Loading
        </span>

      </div>
    </div>
  )
}


/* =========================================================
   APP CONTENT
========================================================= */

function AppContent() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  /* -------------------------------------------------------
     Initial site loader
  ------------------------------------------------------- */

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1200)

    return () => clearTimeout(timer)
  }, [])


  /* -------------------------------------------------------
     Route animation reset
  ------------------------------------------------------- */

  useEffect(() => {
    const timeout = setTimeout(() => {

      document
        .querySelectorAll('.clip-text, .reveal')
        .forEach((element) => {

          element.classList.remove('visible')

          requestAnimationFrame(() => {
            element.classList.add('visible')
          })

        })

    }, 50)

    return () => clearTimeout(timeout)
  }, [location.pathname])


  /* -------------------------------------------------------
     Initial loader
  ------------------------------------------------------- */

  if (loading) {
    return <Loader />
  }


  return (
    <>
      <Cursor />

      <Navbar />

      <main className="min-h-screen">

        <Suspense fallback={<PageLoader />}>

          <Routes>

            {/* HOME */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* SHOP */}
            <Route
              path="/shop"
              element={<Shop />}
            />

            {/* COLLECTION */}
            <Route
              path="/collection"
              element={<Collection />}
            />

            {/* LOOKBOOK */}
            <Route
              path="/lookbook"
              element={<Lookbook />}
            />

            {/* FOOTER PAGES */}
            <Route
              path="/privacy"
              element={<Privacy />}
            />

            <Route
              path="/terms"
              element={<Terms />}
            />

            <Route
              path="/shipping"
              element={<Shipping />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

          </Routes>

        </Suspense>

      </main>

      <Footer />
    </>
  )
}


/* =========================================================
   ROOT
========================================================= */

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <AppContent />

    </BrowserRouter>
  )
}

export default App