import React from 'react';
import { Container, Card } from 'react-bootstrap';

import Caraousal from '../Components/Caraousal';
import Products from './Products';
import Video from '../Components/Video';

import './Homepage.css';

const Homepage = () => {

    const items = [
        {
            id: 1,
            title: 'Instant Sadhya Sambar Recipe',
            image: 'https://server.speedine.in/media/product_images/Sadhya_Sambar.jpeg'
        },
        {
            id: 2,
            title: 'Instant Chicken Curry Recipe',
            image: 'https://server.speedine.in/media/product_images/Spicy_Fish_Curry_yCrceKj.jpeg'
        },
        {
            id: 3,
            title: 'Instant Fish Curry Recipe',
            image: 'https://server.speedine.in/media/product_images/Beef_Rost.jpeg'
        },
        {
            id: 4,
            title: 'Instant Meat Recipe',
            image: 'https://server.speedine.in/media/product_images/2Min_Pulinji.jpeg'
        }
    ];

    return (
        <>
            <Container fluid className="home-container">

                <div className="hero-layout">

                  
                    <div className="hero-carousel">
                        <Caraousal />
                    </div>

                   
                    <div className="hero-cards">

                        {items.map((item) => (

                            <Card className="home-product-card" key={item.id}>

                                <Card.Img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <Card.Body>
                                    <Card.Title>
                                        {item.title}
                                    </Card.Title>
                                </Card.Body>

                            </Card>

                        ))}

                    </div>

                </div>

            </Container>

            <Products />

            <Video />
        </>
    );
};

export default Homepage;
