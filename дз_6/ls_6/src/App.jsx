import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const postsWithStatus = data.posts.map((post, index) => ({
          ...post,
          status: index < data.posts.length / 2,
        }));

        setPosts(postsWithStatus);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="container">
      <h1 className="title">Список постов</h1>

      {posts.map((post) => (
        <div key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <p>
            Status:{" "}
            <span className={post.status ? "status-true" : "status-false"}>
              {post.status ? "true" : "false"}
            </span>
          </p>

          <button
            className="delete-btn"
            onClick={() => deletePost(post.id)}
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;