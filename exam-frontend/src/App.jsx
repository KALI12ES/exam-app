import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import SectionSelect from './pages/SectionSelect';
import Exam from './pages/Exam';
import Instruction from './pages/Instruction';
import Result from './pages/Result';
import AdminDashboard from "./pages/AdminDashboard";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Instruction />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/sections"
           element={
             <ProtectedRoute>
               <SectionSelect />
             </ProtectedRoute>
           }
        />
        {/* more protected routes will come here like /exam */}
        
        <Route path="/exam/:section"
          element={
            <ProtectedRoute>
              <Exam />
            </ProtectedRoute>
          }
        />

        <Route path="/result/:section"
          element={
            <ProtectedRoute>
              <Result />
            </ProtectedRoute>
          }
        />
        <Route path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
