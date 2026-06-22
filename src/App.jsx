import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProtectedRoute from "./routes/ProtectedRoute"

function App() {
  const isLoggedIn = true // temporary (or from localStorage later)

  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <HomePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
