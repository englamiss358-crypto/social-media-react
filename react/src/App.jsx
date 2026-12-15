import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom"

import Register from "./pages/Register/Register"
import Login from "./pages/Login/Login"
import Home from "./pages/Home/Home"
import ProtectedRoute from "./component/ProtectedRouter/ProtectedRouter"
import PostDetails from "./pages/PostDetails/PostDetails"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/home" replace />}
        />
        <Route
  path="/posts/:id"
  element={
    <ProtectedRoute>
      <PostDetails />
    </ProtectedRoute>
  }
/>

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App