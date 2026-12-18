import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <Header/>
    <Outlet /> {/* Home, About, Contact ya User yahan show hoga */}
    <Footer />
    </>
  )
}

export default Layout