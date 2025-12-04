import React, { useState } from "react";

const burgers = [
  {
    id: "1",
    name: "Classic Beef Burger",
    desc: "Delicious classic style beef burger made fresh.",
    price: "$7.00",
    img: "https://source.unsplash.com/featured/?burger,beef,classic",
  },
  {
    id: "2",
    name: "Spicy Chicken Burger",
    desc: "Delicious spicy style chicken burger made fresh.",
    price: "$7.50",
    img: "https://source.unsplash.com/featured/?burger,chicken,spicy",
  },
  {
    id: "3",
    name: "Veggie Delight Burger",
    desc: "Delicious veggie style burger made fresh.",
    price: "$8.00",
    img: "https://source.unsplash.com/featured/?burger,veggie,healthy",
  },
  {
    id: "4",
    name: "Cheese Lovers Burger",
    desc: "Delicious cheese lovers style burger made fresh.",
    price: "$8.50",
    img: "https://source.unsplash.com/featured/?burger,cheese",
  },
];

const StarRating = ({ rating, setRating }) => {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => setRating(star)}
          onMouseEnter={() => setRating(star)}
          onMouseLeave={() => setRating(0)}
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill={star <= rating ? "#FFD700" : "#ccc"}
          viewBox="0 0 24 24"
          style={{ cursor: "pointer", transition: "fill 0.2s" }}
          aria-label={`${star} star`}
          role="button"
        >
          <path d="M12 .587l3.668 7.431 8.21 1.192-5.939 5.788 1.402 8.176L12 18.896l-7.341 3.858 1.402-8.176-5.939-5.788 8.21-1.192z" />
        </svg>
      ))}
    </div>
  );
};

const BurgerCard = ({ burger, addToCart }) => {
  const [rating, setRating] = useState(0);

  return (
    <div
      style={{
        backgroundColor: "#fefefe",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow:
          "0 4px 8px rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.06)",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow =
          "0 10px 20px rgba(0,0,0,0.2), 0 4px 10px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow =
          "0 4px 8px rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.06)";
        setRating(0);
      }}
    >
      <img
        src={burger.img}
        alt={burger.name}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />
      <div
        style={{
          padding: "1rem",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "1.3rem",
            fontWeight: "700",
            color: "#222",
          }}
        >
          {burger.name}
        </h3>
        <p
          style={{
            flexGrow: 1,
            color: "#555",
            fontSize: "0.95rem",
            marginBottom: "1rem",
          }}
        >
          {burger.desc}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0.5rem",
          }}
        >
          <p
            style={{
              fontWeight: "700",
              fontSize: "1.2rem",
              color: "#b27e3b",
              margin: 0,
            }}
          >
            {burger.price}
          </p>
          <StarRating rating={rating} setRating={setRating} />
        </div>

        {/* ✅ Add to Cart Button */}
        <button
          onClick={() => addToCart(burger)}
          style={{
            padding: "0.5rem",
            background: "#2c3e50",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const BurgerGrid = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (burger) => {
    setCart([...cart, burger]);
    console.log("Cart:", [...cart, burger]);
  };

  return (
    <div style={{ maxWidth: "1100px", margin: "auto", padding: "2rem 1rem" }}>
      <h2
        style={{
          fontFamily: "'Georgia', serif",
          fontWeight: "bold",
          fontSize: "3rem",
          textAlign: "center",
          marginBottom: "0.8rem",
          color: "#2c3e50",
          fontStyle: "normal",
        }}
      >
        Taste the Best Burgers in Town
      </h2>
      <p
        style={{
          fontSize: "1.3rem",
          color: "#555",
          maxWidth: "700px",
          margin: "0 auto 2rem auto",
          textAlign: "center",
          fontWeight: "500",
          fontFamily: "'Georgia', serif",
          fontStyle: "normal",
          lineHeight: "1.5",
        }}
      >
        Experience gourmet flavors crafted with the freshest ingredients.
        Each burger is a culinary masterpiece, designed to delight your taste buds and satisfy your hunger.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1.5rem",
        }}
      >
        {burgers.slice(0, 4).map((burger) => (
          <BurgerCard key={burger.id} burger={burger} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default BurgerGrid;
