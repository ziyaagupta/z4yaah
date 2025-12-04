import React, { useState } from 'react';

function State() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const styles = {
    page: {
      backgroundColor: isDarkMode ? '#121212' : '#fdf3e7',
      color: isDarkMode ? '#ffffff' : '#333333',
      height: '100vh',
      width: '100vw',
      padding: '20px',
      boxSizing: 'border-box',
      transition: 'all 0.3s ease',
    },
    header: {
      fontSize: '2rem',
      textAlign: 'center',
    },
    pizzaList: {
      marginTop: '20px',
    },
    pizzaItem: {
      padding: '10px',
      border: '1px solid',
      borderColor: isDarkMode ? '#555' : '#ccc',
      borderRadius: '5px',
      marginBottom: '10px',
    },
    button: {
      padding: '10px 20px',
      cursor: 'pointer',
      backgroundColor: isDarkMode ? '#444' : '#ffd700',
      color: isDarkMode ? '#fff' : '#000',
      border: 'none',
      borderRadius: '5px',
      marginTop: '20px',
      display: 'block',
      marginLeft: 'auto',
      marginRight: 'auto',
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>🍕 Welcome to Pizza Palace</h1>

      <button style={styles.button} onClick={toggleTheme}>
        Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
      </button>

      <div style={styles.pizzaList}>
        <div style={styles.pizzaItem}>
          <h3>Margherita</h3>
          <p>Classic delight with 100% real mozzarella cheese</p>
        </div>
        <div style={styles.pizzaItem}>
          <h3>Pepperoni</h3>
          <p>A classic favorite loaded with pepperoni & cheese</p>
        </div>
        <div style={styles.pizzaItem}>
          <h3>Veggie Supreme</h3>
          <p>Loaded with fresh veggies and cheese</p>
        </div>
      </div>
    </div>
  );
}

export default State;
