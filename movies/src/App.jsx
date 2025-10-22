import NavScrollExample from "./components/Navbar";
import Container from "react-bootstrap/Container";
import axios from "axios";
import { useEffect, useState } from "react";
import MovieDetails from "./components/MovieDetails";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MoviesListPage from "./components/MoviesListPage";



function App() {
  const [movies, setMovies] = useState([]);
  const [pageCount, setpageCount] = useState(0);

  const getAllMovies = async () => {
    const res = await axios.get("https://api.themoviedb.org/3/movie/popular?api_key=e6378ebbcf2e4a56f090150625146d09&language=ar")
    setMovies(res.data.results)
    setpageCount(res.data.total_pages)
  }
  const getPage = async (page) => {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=e6378ebbcf2e4a56f090150625146d09&language=ar&page=${page}`)
    setMovies(res.data.results)

  }



  useEffect(() => {
    getAllMovies();

  }, []);

  const search = async (word) => {
    if (word === "") {
      getAllMovies();
    } else {
      const res = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=52ef927bbeb21980cd91386a29403c78&query=${word}&language=ar`)
      setMovies(res.data.results)
      setpageCount(res.data.total_pages)
    }
  }


  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <NavScrollExample search={search} getAllMovies={getAllMovies} />
        <Container className="main-content">
          <Routes>
            <Route
              path="/"
              element={<MoviesListPage movies={movies} getPage={getPage} pageCount={pageCount} />}
            />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        </Container>
      </div>
    </BrowserRouter>
  );
}

export default App;
