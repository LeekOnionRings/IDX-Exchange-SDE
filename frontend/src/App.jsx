import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ListingsPage from './pages/ListingsPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import ErrorBoundary from './components/ErrorBoundary'
import './App.css'


function App() {
  
  return(
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
            <Route path="/" element={<ListingsPage></ListingsPage>}></Route>
            <Route path="/property/:id" element={<PropertyDetailPage></PropertyDetailPage>}></Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  )
  

}

export default App
