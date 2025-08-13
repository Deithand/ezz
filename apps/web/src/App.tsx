import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Upload from './pages/Upload';
import TrackPage from './pages/Track';
import Me from './pages/Me';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="upload" element={<Upload />} />
        <Route path="track/:id" element={<TrackPage />} />
        <Route path="me" element={<Me />} />
      </Route>
    </Routes>
  );
}
