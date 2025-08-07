import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [tweet, setTweet] = useState("");
  const [tweets, setTweets] = useState([]);

  const signup = async () => {
    await axios.post("http://localhost:4000/signup", { username, password });
  };

  const login = async () => {
    const res = await axios.post("http://localhost:4000/login", { username, password });
    setToken(res.data.token);
  };

  const postTweet = async () => {
    await axios.post("http://localhost:5000/tweets", { username, text: tweet });
    fetchTweets();
  };

  const fetchTweets = async () => {
    const res = await axios.get("http://localhost:5000/tweets");
    setTweets(res.data);
  };

  useEffect(() => {
    fetchTweets();
  }, []);

  return (
    <div>
      <h2>Twitter Clone</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={signup}>Signup</button>
      <button onClick={login}>Login</button>

      {token && (
        <>
          <textarea placeholder="What's happening?" onChange={e => setTweet(e.target.value)} />
          <button onClick={postTweet}>Tweet</button>
        </>
      )}

      <h3>Tweets</h3>
      <ul>
        {tweets.map((t, idx) => (
          <li key={idx}><strong>{t.username}:</strong> {t.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;