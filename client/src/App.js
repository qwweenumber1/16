import { useEffect, useState } from "react";

function App() {
  const [backendData, setBackendData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // GET-запит на сервер (proxy -> http://localhost:5000/api)
    fetch("/api")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Помилка сервера: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setBackendData(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Завантаження...</p>;
  }

  if (error) {
    return <p>Не вдалося отримати дані з сервера. {error}</p>;
  }

  if (!backendData || !backendData.users || backendData.users.length === 0) {
    return <p>Дані відсутні</p>;
  }

  return (
    <div>
      <h1>Users</h1>
      <ul>
        {backendData.users.map((user, i) => (
          <li key={i}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
