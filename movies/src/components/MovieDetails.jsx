import React from 'react';
import Col from "react-bootstrap/esm/Col";
import Row from "react-bootstrap/Row";
import Button from 'react-bootstrap/Button';
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";

const MovieDetails = () => {
  const [movie, setMovie] = useState([]);
  const param = useParams();

  const getMovie = async () => {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${param.id}?api_key=e6378ebbcf2e4a56f090150625146d09&language=ar`)
    setMovie(res.data)
   
  }
  useEffect(() => {
   getMovie();
  }, [])
  
  return (
    <div style={{ marginTop: "81px" }}>
      <Row className='row-border'>
        <Col>
          <img style={{width: "50px" , height: "50px", borderRadius: "20px"}} src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} />

          <div className='div-center'>
            <h2 className='h-details '>اسم الفيلم : {movie.title}</h2>
            <h2 className='h-details '>تاريخ الفيلم : {movie.release_date}</h2>
            <h2 className='h-details '>عدد المقيمين : {movie.vote_count}</h2>
            <h2 className='h-details '>التقييم : {movie.vote_average}</h2>
          </div>
        </Col>
      </Row>
      <Row style={{ marginTop: "7px" }} className='row-border'>
        <Col>

          <h2 className='h-details '>القصة :  </h2>
          <h2 className='h-details '> {movie.overview}</h2>


        </Col>
      </Row>


      <div style={{
        marginTop: "7px",
        textAlign: "center",
        display: "flex",      
        justifyContent: "center", 
        gap: "10px",
      }}>
        <Link to="/" >
            <Button variant="primary">عودة للرئيسية </Button>
          </Link>
          <a href={movie.homepage}>
            <Button variant="primary">مشاهدة الفيلم</Button>
          </a>
        
      </div>



    </div>

  );
};

export default MovieDetails;
