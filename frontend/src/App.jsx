import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GitHubAnalyzer from './pages/GitHubAnalyzer';
import LeetCodeAnalyzer from './pages/LeetCodeAnalyzer';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/github" element={<GitHubAnalyzer />} />
            <Route path="/leetcode" element={<LeetCodeAnalyzer />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
