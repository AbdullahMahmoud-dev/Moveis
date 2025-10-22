import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { Link } from "react-router-dom";

function BasicExample({ movies }) {
  return (
    <Row className="site-main">
      {movies.length >= 1 ? (
        movies.map((movie) => (
          <Col lg={3} key={movie.id}>
            <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
              <div className="custom-card">
                <Card style={{ width: "15rem", margin: "7px" }}>
                  <Card.Img
                    variant="top"
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                  />
                  <div className="overlay">
                    <p>اسم الفيلم: {movie.title}</p>
                    <p>تاريخ الإصدار: {movie.release_date}</p>
                    <p>اللغة: {movie.original_language}</p>
                    <p>التقييم: {movie.vote_average}</p>
                  </div>
                </Card>
              </div>
            </Link>
          </Col>
        ))
      ) : (
        <p>لا يوجد أفلام ......</p>
      )}
    </Row>
  );
}

export default BasicExample;
