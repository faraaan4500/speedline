import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { useCart } from '../Context/CartContext.jsx';
import { Link, useNavigate } from 'react-router-dom';

import './header.css';

function Header() {

    const { cartCount } = useCart();
    const [search, setSearch] = useState('');

    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim()) {
            navigate(`/products?search=${encodeURIComponent(search.trim())}`);
        } else {
            navigate('/products');
        }
    };

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>

                <Navbar.Brand as={Link} to="/">
                    <img
                        src="https://www.speedine.in/speedine_logo.png"
                        width="100"
                        alt="Speedine Logo"
                    />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbarScroll" />

                <Navbar.Collapse id="navbarScroll">

                    <Nav className="mx-auto my-2 my-lg-0 gap-4 align-items-lg-center">

                        <Nav.Link as={Link} to="/">
                            Home
                        </Nav.Link>

                        <Nav.Link as={Link} to="/about">
                            About
                        </Nav.Link>

                        <NavDropdown title="Products" id="navbarScrollingDropdown">
                            <NavDropdown.Item as={Link} to="/products">
                                All Products
                            </NavDropdown.Item>
                        </NavDropdown>

                        <Nav.Link as={Link} to="/recipes">
                            Find Recipes
                        </Nav.Link>

                        <Nav.Link as={Link} to="/order">
                            Order Now
                        </Nav.Link>

                        <Nav.Link as={Link} to="/contact">
                            Contact
                        </Nav.Link>

                    </Nav>

                    {/* Interactive Search */}

                    <Form className="d-flex search-form" onSubmit={handleSearch}>

                        <Form.Control
                            type="search"
                            placeholder="Search products..."
                            className="me-2"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <Button type="submit" variant="outline-success">
                            Search
                        </Button>

                    </Form>

                    {/* Cart Icon */}

                    <Nav.Link as={Link} to="/cart" className="cart-icon">
                        🛒
                        <span className="cart-count">
                            {cartCount}
                        </span>
                    </Nav.Link>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;
