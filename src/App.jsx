import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RecipeHome from './pages/RecipeHome';
import CookingTips from './pages/CookingTips';
import useLocalStorage from 'use-local-storage';
import { AuthContext } from './AuthContext';


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecipeHome />} />
        <Route path="/tips" element={<CookingTips />} />
      </Routes>
    </BrowserRouter>
  );
}
