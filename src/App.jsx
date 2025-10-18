import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MovieDetail from './components/MovieDetail';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PageMovie from './pages/PageMovie';
import PageDetail from './pages/PageDetail';
import PageTVSeries from './pages/PageTVSeries';
import PageTrending from './pages/PageTrending';

function App() {
  return (
    <BrowserRouter>
      <div className="App bg-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<PageDetail />} />
          <Route path="/movies" element={<PageMovie />} />
          <Route path="/tv-series" element={<PageTVSeries />} />
          <Route path="/trending" element={<PageTrending />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;