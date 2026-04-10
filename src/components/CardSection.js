import React from 'react';
import './CardSection.css';
import houseImg from '../assets/house.png';

// card section - shows the property/food cards
// each card has a image, title, description and a button
// i made it so you can easily add more cards if nedded
function CardSection() {

  // array of card data - makes it easy to add more cards later
  const cards = [
    {
      id: 1,
      image: houseImg,
      title: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore, debitis.",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid, molestiae! Quidem est esse numquam odio deleniti, beatae, magni dolores provident quaerat totam eos, aperiam architecto eius quis quibusdam fugiat dicta.",
      buttonText: "Get in Touch"
    },
    {
      id: 2,
      image: houseImg,
      title: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore, debitis.",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid, molestiae! Quidem est esse numquam odio deleniti, beatae, magni dolores provident quaerat totam eos, aperiam architecto eius quis quibusdam fugiat dicta.",
      buttonText: "Get in Touch"
    }
  ];

  return (
    <section className="card-section" id="card-section">
      <div className="cards-container">
        {/* mapping through the cards array to render each card */}
        {cards.map((card) => (
          <div className="food-card" key={card.id} id={`card-${card.id}`}>
            {/* card image on top */}
            <div className="card-image-wrapper">
              <img src={card.image} alt="property" className="card-image" />
            </div>

            {/* card text content below image */}
            <div className="card-content">
              <h3 className="card-title">{card.title}</h3>
              <p className="card-description">{card.description}</p>
              <button className="card-btn">{card.buttonText}</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CardSection;
