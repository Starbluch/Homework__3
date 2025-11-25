
import { useFetch } from "../hooks/useFetch";

export default function TodosDemo() {
  const { data, loading, error, refetch } = useFetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5",
    {}
  );

  return (
    <div>
      <h2>TODO List</h2>

      <button onClick={refetch}>Refetch</button>

      {loading && <p>Завантаження...</p>}
      {error && <p>Помилка: {error.message}</p>}

      <ul>
        {data?.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
