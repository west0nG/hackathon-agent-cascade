import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import { CaseStoreProvider } from './hooks/useCaseStore'

function App() {
  return (
    <CaseStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </CaseStoreProvider>
  )
}

export default App
