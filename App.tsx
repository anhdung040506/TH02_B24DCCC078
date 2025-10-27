import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>BÀI THỰC HÀNH SỐ 2</h1>
        <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <Link to="/weather">Thời tiết</Link>
          <Link to="/students">Danh sách sinh viên</Link>
          <Link to="/news">Tin tức</Link>
        </nav>

        <Routes>
          <Route path="/weather" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
