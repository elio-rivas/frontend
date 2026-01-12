import { useEffect, useState } from "react";
import { deleteUser, getUsers } from "./api/UsersApi";
import type { User } from "./types/User";
import { UserCard } from "./components/UserCard";



function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err: any) {
      alert(err.message); // referral rule surfaces here
    }
  }

  return (
    <div style={styles.container}>
      <h2>Users</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={styles.grid}>
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "24px",
  },
};

export default App;
