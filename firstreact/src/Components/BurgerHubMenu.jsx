import React, { useState } from "react";

const burgerData = {
  Classic: [
    {
      id: "classic-1",
      name: "Classic Beef Burger",
      desc: "Delicious classic style beef burger made fresh.",
      price: 7.0,
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-2",
      name: "Classic Chicken Burger",
      desc: "Delicious classic style chicken burger made fresh.",
      price: 7.5,
      img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-3",
      name: "Classic Veggie Burger",
      desc: "Delicious classic style veggie burger made fresh.",
      price: 7.7,
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-4",
      name: "Classic Double Cheese",
      desc: "Delicious classic style double cheese burger made fresh.",
      price: 8.0,
      img: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-5",
      name: "Classic Mushroom Swiss",
      desc: "Delicious classic style mushroom swiss burger made fresh.",
      price: 8.2,
      img: "https://images.unsplash.com/photo-1542365885-cb2b65f6b3bb?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-6",
      name: "Classic Pulled Pork",
      desc: "Delicious classic style pulled pork burger made fresh.",
      price: 8.5,
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-7",
      name: "Classic Fish Burger",
      desc: "Delicious classic style fish burger made fresh.",
      price: 8.7,
      img: "https://images.unsplash.com/photo-1516685018646-549df3f62a2c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-8",
      name: "Classic Vegan Delight",
      desc: "Delicious classic style vegan delight burger made fresh.",
      price: 8.9,
      img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-9",
      name: "Classic Bacon Blast",
      desc: "Delicious classic style bacon blast burger made fresh.",
      price: 9.0,
      img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-10",
      name: "Classic Avocado Special",
      desc: "Delicious classic style avocado special burger made fresh.",
      price: 9.2,
      img: "https://images.unsplash.com/photo-1552634098-011e91859154?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-11",
      name: "Classic BBQ Smokehouse",
      desc: "Delicious classic style BBQ smokehouse burger made fresh.",
      price: 9.5,
      img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "classic-12",
      name: "Classic Spicy Jalapeno",
      desc: "Delicious classic style spicy jalapeno burger made fresh.",
      price: 9.7,
      img: "https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=800&q=80",
    },
  ],

  Spicy: [
    {
      id: "spicy-1",
      name: "Spicy Beef Burger",
      desc: "Fiery spicy beef burger made fresh.",
      price: 7.0,
      img: "https://images.unsplash.com/photo-1601050690599-4f49846a0c8b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-2",
      name: "Spicy Chicken Burger",
      desc: "Fiery spicy chicken burger made fresh.",
      price: 7.5,
      img: "https://images.unsplash.com/photo-1590080877777-7d4ca76b58f7?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-3",
      name: "Spicy Veggie Burger",
      desc: "Fiery spicy veggie burger made fresh.",
      price: 7.7,
      img: "https://images.unsplash.com/photo-1508253578933-869351e4990e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-4",
      name: "Spicy Double Cheese",
      desc: "Fiery spicy double cheese burger made fresh.",
      price: 8.0,
      img: "https://images.unsplash.com/photo-1547592180-4d2a48b27e3b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-5",
      name: "Spicy Mushroom Swiss",
      desc: "Fiery spicy mushroom swiss burger made fresh.",
      price: 8.2,
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-6",
      name: "Spicy Pulled Pork",
      desc: "Fiery spicy pulled pork burger made fresh.",
      price: 8.5,
      img: "https://images.unsplash.com/photo-1571091718767-cdacc11e8c20?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-7",
      name: "Spicy Fish Burger",
      desc: "Fiery spicy fish burger made fresh.",
      price: 8.7,
      img: "https://images.unsplash.com/photo-1552332386-f8dd00dc0f1b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-8",
      name: "Spicy Vegan Delight",
      desc: "Fiery spicy vegan delight burger made fresh.",
      price: 8.9,
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-9",
      name: "Spicy Bacon Blast",
      desc: "Fiery spicy bacon blast burger made fresh.",
      price: 9.0,
      img: "https://images.unsplash.com/photo-1571091718765-cdacc11e8c20?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-10",
      name: "Spicy Avocado Special",
      desc: "Fiery spicy avocado special burger made fresh.",
      price: 9.2,
      img: "https://images.unsplash.com/photo-1556809210-85f2f7e3a258?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-11",
      name: "Spicy BBQ Smokehouse",
      desc: "Fiery spicy BBQ smokehouse burger made fresh.",
      price: 9.5,
      img: "https://images.unsplash.com/photo-1555949963-0cf5c06f93e8?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "spicy-12",
      name: "Spicy Jalapeno Kick",
      desc: "Fiery spicy jalapeno kick burger made fresh.",
      price: 9.7,
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    },
  ],
};

const categories = Object.keys(burgerData);

const StarRating = ({ rating, setRating }) => {
  const [hover, setHover] = React.useState(0);

  return (
    <div style={{ display: "flex", gap: "5px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill={star <= (hover || rating) ? "#FFD700" : "#ccc"}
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

const BurgerCard = ({ burger }) => {
  const [rating, setRating] = React.useState(0);

  return (
    <div
      style={{
        backgroundColor: "#fff",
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
        style={{ width: "100%", height: "160px", objectFit: "cover" }}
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
            fontSize: "1.2rem",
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
            fontSize: "0.9rem",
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
              fontSize: "1.1rem",
              color: "#b27e3b",
              margin: 0,
            }}
          >
            ${burger.price.toFixed(2)}
          </p>
          <StarRating rating={rating} setRating={setRating} />
        </div>

        {/* ✅ ADD TO CART BUTTON */}
        <button
          style={{
            backgroundColor: "#2980b9",
            color: "#fff",
            padding: "0.6rem",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
            transition: "background 0.3s",
          }}
          onClick={() => alert(`${burger.name} added to cart!`)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const BurgerHubMenu = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const burgers = burgerData[selectedCategory];

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "auto",
        padding: "2rem 1rem",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1
        style={{
          fontWeight: "bold",
          fontSize: "3rem",
          textAlign: "center",
          marginBottom: "0.3rem",
          color: "#2c3e50",
          fontStyle: "normal",
        }}
      >
        Burger Hub Menu
      </h1>
      <p
        style={{
          fontSize: "1.3rem",
          textAlign: "center",
          color: "#555",
          marginBottom: "2rem",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
          fontStyle: "normal",
          fontWeight: "500",
        }}
      >
        Explore our delicious burger categories and find your perfect bite.
        Click on a category to view all available burgers.
      </p>

      {/* Category Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "2rem",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "0.6rem 1.2rem",
              fontSize: "1rem",
              borderRadius: "25px",
              border:
                selectedCategory === cat ? "2px solid #2980b9" : "2px solid #ccc",
              backgroundColor: selectedCategory === cat ? "#2980b9" : "#fff",
              color: selectedCategory === cat ? "#fff" : "#555",
              cursor: "pointer",
              transition: "all 0.3s ease",
              minWidth: "110px",
              fontWeight: "600",
              userSelect: "none",
            }}
            aria-pressed={selectedCategory === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Card Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {burgers.map((burger) => (
          <BurgerCard key={burger.id} burger={burger} />
        ))}
      </div>
    </div>
  );
};

export default BurgerHubMenu;
