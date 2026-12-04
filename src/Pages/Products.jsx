import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

import './Product.css';

function Products() {

    const { addToCart } = useCart();

    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get('search') || '';

    const products = [
        {
            id: 1,
            name: "Sambar Masala",
            price: 100,
            weight: "100gm",
            rating: 4.5,
            image: "https://server.speedine.in/media/product_images/Sadhya_Sambar.jpeg",
        },
        {
            id: 2,
            name: "Spicy Fish Curry",
            price: 110,
            weight: "100gm",
            rating: 4.2,
            image: "https://server.speedine.in/media/product_images/Spicy_Fish_Curry_yCrceKj.jpeg",
        },
        {
            id: 3,
            name: "Beef Fry Mix",
            price: 118,
            weight: "70gm",
            rating: 4.7,
            image: "https://server.speedine.in/media/product_images/Beef_Rost.jpeg",
        },
        {
            id: 4,
            name: "Puliyinchi Mix",
            price: 100,
            weight: "88gm",
            rating: 4.3,
            image: "https://server.speedine.in/media/product_images/2Min_Pulinji.jpeg",
        },
        {
            id: 5,
            name: "3-In-1 Fish Mix",
            price: 120,
            weight: "100gm",
            rating: 4.1,
            image: "https://server.speedine.in/media/product_images/3_IN_1_Fish_Masala_inQosF0.jpeg",
        },
        {
            id: 6,
            name: "2 Minute Rasam",
            price: 799,
            weight: "1kg",
            rating: 4.8,
            image: "https://server.speedine.in/media/product_images/2min_Rasam.jpeg",
        }
    ];

    // Filter products

    const filteredProducts = products.filter((product) =>
        `${product.name} ${product.weight}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <Container className="product-container">

            <div className="product-heading">

                <h2>
                    {search ? `Search Results: ${search}` : 'Our Products'}
                </h2>

                <p>
                    {filteredProducts.length} products found
                </p>

            </div>

            <Row>

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (

                        <Col
                            key={product.id}
                            xs={12}
                            sm={6}
                            md={4}
                            lg={3}
                            className="mb-4"
                        >

                            <Card className="product-card">

                                <div className="product-image">

                                    <Card.Img
                                        variant="top"
                                        src={product.image}
                                        alt={product.name}
                                    />

                                </div>

                                <Card.Body>

                                    <Card.Title>
                                        {product.name}
                                    </Card.Title>

                                    <p className="product-weight">
                                        {product.weight}
                                    </p>

                                    <p className="product-rating">
                                        ⭐ {product.rating} / 5
                                    </p>

                                    <div className="product-price">
                                        <span>₹{product.price}</span>
                                    </div>

                                    <Button
                                        variant="primary"
                                        className="add-cart-btn"
                                        onClick={() => addToCart(product)}
                                    >
                                        Add to Cart
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))

                ) : (

                    <Col xs={12}>
                        <div className="text-center py-5">

                            <h4>No Products Found!</h4>

                            <p>
                                Try searching with another product name.
                            </p>

                            <Button
                                variant="primary"
                                onClick={() => setSearchParams({})}
                            >
                                View All Products
                            </Button>

                        </div>
                    </Col>

                )}

            </Row>

        </Container>
    );
}

export default Products;
