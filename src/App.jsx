import './App.css'
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Invoice from "./page/Invoice"
import Layout from './layout/Layout'
import InvoiceDetail from './page/InvoiceDetail'
import LoadingSpinner from './component/ui/LoadingSpinner'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />} >
          <Route index element={<Invoice />} />
          <Route path='invoice/:id' element={<InvoiceDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
