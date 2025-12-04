import React from 'react';

const HeroTwo = () => {
  const items = [
    {
      id: 1,
      title: "MOSTPOPULAR BURGER",
      subtitle: "TRY OUT TODAY",
      description: "Juicy and flavorful burger made with fresh ingredients.",
      price: "$8.99",
    },
    {
      id: 2,
      title: "MOST FUN",
      subtitle: "TRY OUT TODAY",
      description: "Fun and tasty burger to satisfy your cravings.",
      price: "$7.49",
    },
    {
      id: 3,
      title: "FRESH & CHILL",
      subtitle: "TRY OUT TODAY",
      description: "Fresh ingredients with a cool twist for your palate.",
      price: "$6.99",
    },
    
  ];

  return (
    <div style={{ maxWidth: "960px", margin: "auto", padding: "2rem 1rem" }}>
      <h2
        style={{
          textAlign: "center",
          fontWeight: "900",
          fontSize: "2.8rem",
          marginBottom: "0.5rem",
          fontFamily: "'Arial Black', Arial, sans-serif",
          color: "red",
        }}
      >
        Our Delicious Burgers'hub & Wraps
      </h2>
      <p
        style={{
          textAlign: "center",
          fontSize: "1.2rem",
          marginBottom: "2rem",
          color: "#555",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          fontWeight: "500",
        }}
      >
        Discover our mouth-watering selection of burgers crafted to satisfy
        every craving. Fresh, fun, and bursting with flavor.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {items.map(({ id, title, subtitle, description, price }) => (
          <div
            key={id}
            style={{
              backgroundColor: "#d3bb8bff", // cream color
              borderRadius: "12px",
              padding: "2rem 1.5rem",
              color: "#222",
              cursor: "pointer",
              boxShadow:
                "0 4px 8px rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.06)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: "240px",
              textAlign: "center",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 10px 20px rgba(0,0,0,0.2), 0 4px 10px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 8px rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.06)";
            }}
          >
            <p
              style={{
                margin: "0",
                fontSize: "0.95rem",
                opacity: 0.7,
                fontWeight: "600",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              {subtitle}
            </p>
            <h3
              style={{
                margin: "0.3rem 0 0.6rem 0",
                fontSize: "1.6rem",
                fontWeight: "900",
                lineHeight: "1.1",
              }}
            >
              {title}
            </h3>
            <p
              style={{
                marginBottom: "1rem",
                fontSize: "1rem",
                color: "#555",
                fontWeight: "500",
                flexGrow: 1,
              }}
            >
              {description}
            </p>
            <p
              style={{
                marginTop: "auto",
                fontWeight: "700",
                fontSize: "1.3rem",
                color: "#b27e3b", // warm gold-ish color for price
              }}
            >
              {price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroTwo;