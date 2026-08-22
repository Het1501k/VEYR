import React, { useEffect, useState } from 'react'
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

import Home from './pages/Home'
import Collection from './pages/Collection'
import Lookbook from './pages/Lookbook'
import Shop from './pages/Shop'

import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Shipping from './pages/Shipping'
import Contact from './pages/Contact'


function AppContent() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  /* =====================================================
     INITIAL LOADER
  ===================================================== */

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])


  /* =====================================================
     ROUTE CHANGE ANIMATIONS
  ===================================================== */

  useEffect(() => {
    const timeout = setTimeout(() => {
      document
        .querySelectorAll('.clip-text, .reveal')
        .forEach((element) => {

          element.classList.remove('visible')

          setTimeout(() => {
            element.classList.add('visible')
          }, 100)
        })
    }, 300)

    return () => clearTimeout(timeout)
  }, [location])


  /* =====================================================
     LOADER
  ===================================================== */

  if (loading) {
    return <Loader />
  }


  /* =====================================================
     APP
  ===================================================== */

  return (
    <>
      <Cursor />

      <Navbar />

      <main className="flex-grow pt-20">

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

      </main>

      <Footer />
    </>
  )
}


/* =========================================================
   ROOT APP
========================================================= */

function App() {
  return (
    <BrowserRouter>

      {/* Automatically returns to top
          whenever the route changes */}
      <ScrollToTop />

      <AppContent />

    </BrowserRouter>
  )
}


export default App