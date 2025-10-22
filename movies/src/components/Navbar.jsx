import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Col from "react-bootstrap/esm/Col";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import Navbar from "react-bootstrap/Navbar";
import { useState } from "react";
import logo from "../images/logo.png";
import { Link } from "react-router-dom";
function NavScrollExample({ search, getAllMovies }) {
  const [query, setQuery] = useState("");

    const onSearch = (word) => {
      setQuery(word) 
      search(word)
  }


  return (
    <Navbar expand="lg" fixed="top" className="site-nav">
      <Container>
        <Navbar.Brand href="#">
          <Link to="/" >
            <img className="logo" src={logo} alt="ELsharqawy" />
          </Link>
          
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Row className="w-100">
            <Col lg={11}>
              <Form
                className="d-flex"
               
                  onSubmit={(e) => e.preventDefault()}
              >
                <Form.Control
                  type="search"
                  placeholder="...ابحث عن فيلم"
                  className="me-2"
                  aria-label="Search"
                  style={{
                    width: "100%",
                    height: "40px",
                    borderRadius: "20px",
                    marginTop: "7px",
                  }}
                  value={query}
                  onChange={(e) => onSearch(e.target.value)}
                />
                
              </Form>
            </Col>
          </Row>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;
