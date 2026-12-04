import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { useCart } from '../Context/CartContext';
import { Link } from 'react-router-dom';

function Cart() {

    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        totalPrice
    } = useCart();

    return (
        <Container className="my-5">

            <h2 className="mb-4">Shopping Cart 🛒</h2>

            {cartItems.length === 0 ? (

                <div className="text-center py-5">
                    <h4>Your Cart is Empty!</h4>
                    <p>Add some products to your cart.</p>

                    <Button as={Link} to="/products" variant="primary">
                        Shop Now
                    </Button>
                </div>

            ) : (

                <Row>

                    <Col lg={8}>

                        {cartItems.map(item => (

                            <Card className="mb-3" key={item.id}>
                                <Card.Body>

                                    <Row className="align-items-center">

                                        <Col xs={4} md={3}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="img-fluid"
                                            />
                                        </Col>

                                        <Col xs={8} md={9}>

                                            <h5>{item.name}</h5>

                                            <p>₹{item.price}</p>

                                            <div className="d-flex align-items-center gap-3">

                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    onClick={() => decreaseQuantity(item.id)}
                                                >
                                                    -
                                                </Button>

                                                <span>{item.quantity}</span>

                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    onClick={() => increaseQuantity(item.id)}
                                                >
                                                    +
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="danger"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    Remove
                                                </Button>

                                            </div>

                                            <p className="mt-2 mb-0">
                                                Subtotal: ₹{item.price * item.quantity}
                                            </p>

                                        </Col>

                                    </Row>

                                </Card.Body>
                            </Card>

                        ))}

                    </Col>

                    <Col lg={4}>

                        <Card className="p-3">

                            <h4>Order Summary</h4>

                            <hr />

                            <div className="d-flex justify-content-between">
                                <span>Total Items</span>
                                <span>
                                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                                </span>
                            </div>

                            <div className="d-flex justify-content-between mt-3">
                                <strong>Total Price</strong>
                                <strong>₹{totalPrice}</strong>
                            </div>

                            <Button variant="success" className="mt-4 w-100">
                                Proceed to Checkout
                            </Button>

                        </Card>

                    </Col>

                </Row>

            )}

        </Container>
    );
}

export default Cart;