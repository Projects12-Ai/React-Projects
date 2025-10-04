import React, { useState } from "react";
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from "react-router-dom";
import Logo from "../../assets/logo/logo.png";
import "../../styles/HeaderStyle.css";
function Header() {
    const [nav, setNav] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const changeValueOnScroll = () => {
        const scrollValue = document?.documentElement?.scrollTop;
        scrollValue > 100 ? setNav(true): setNav(false);
    };
    window.addEventListener("scroll",changeValueOnScroll);

    const handleToggle = () => {
        setMenuOpen(!menuOpen);
    }
    return (<header>
        <Navbar collapseOnSelect 
                expand="lg"
                className={`${nav === true ? "sticky" : ""}`}
        
        >
            <Container>
                <Navbar.Brand href="#home">
                    <Link to="/" className="logo">
                        <img src={Logo} alt="Logo" className="img-fluid" />
                    </Link>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" onClick={() => handleToggle()}>
                    {menuOpen ? (
                        <i className="bi bi-x fs-1"></i>
                    ):(
                        <i className="bi bi-list fs-1"></i>
                    )}
                </Navbar.Toggle>
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#home" onClick={() => handleToggle()}>Home</Nav.Link>
                        <Nav.Link href="#about" onClick={() => handleToggle()}>About</Nav.Link>
                        <Nav.Link href="#menu" onClick={() => handleToggle()}>Our Menu</Nav.Link>
                        <Nav.Link href="#shop" onClick={() => handleToggle()}>Shop</Nav.Link>
                        <Nav.Link href="#blog" onClick={() => handleToggle()}>Blog</Nav.Link>
                        <Nav.Link href="#contact" onClick={() => handleToggle()}>Contact</Nav.Link>
                        <Nav.Link as={Link} to="/">
                            <div className="cart">
                                <i class="bi bi-bag fs-5"></i>
                                <em className="roundpoint">2</em>
                            </div>
                        </Nav.Link>
                    </Nav>
                    
                </Navbar.Collapse>
            </Container>
        </Navbar>

    </header>);
}

export default Header;