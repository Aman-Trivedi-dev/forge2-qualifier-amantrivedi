import { Routes, Route } from 'react-router-dom';
import BoardsPage from './BoardsPage';
import BoardPage from './BoardPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<BoardsPage />} />
      <Route path="/boards/:id" element={<BoardPage />} />
    </Routes>
  );
}