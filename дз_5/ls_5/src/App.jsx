import React, { useState, useEffect } from "react";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  const quotes = [
    {
      text: "Жизнь — это то, что c тобой происходит, пока ты строишь планы.",
      author: "Джон Леннон",
    },
    {
      text: "Успех — это способность идти от неудачи к неудаче без потери энтузиазма.",
      author: "Уинстон Черчилль",
    },
    {
      text: "Страх и волнение, делают человека сильнее.",
      author: "Раатбек Токушов",
    },
    {
      text: "Счастье зависит от нас самих.",
      author: "Аристотель",
    },
  ];

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  };

  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setQuote(getRandomQuote());
      setLoading(false);
    }, 1000); 
  }, []);

  const handleNewQuote = () => {
    setQuote(getRandomQuote());
  };

  return (
    <div style={styles.container}>
      <h1>Случайная цитата</h1>

      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <>
          <p style={styles.text}>"{quote.text}"</p>
          <p style={styles.author}>— {quote.author}</p>
        </>
      )}

      <button style={styles.button} onClick={handleNewQuote}>
        Показать другую цитату
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    fontFamily: "Arial",
  },
  text: {
    fontSize: "20px",
    margin: "20px 0",
  },
  author: {
    fontStyle: "italic",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;