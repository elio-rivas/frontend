import type { User } from "../types/User";


interface Props {
    user: User;
    onDelete: (id:number) => void;
}

export function UserCard({user, onDelete}: Props){
    return (
        <div style={styles.card}>
            <div><strong>Name:</strong>{user.name}</div>
            <div><strong>Date of Birth:</strong>{user.dateOfBirth}</div>
            <div><strong>Lead Source:</strong>{user.leadSource}</div>

            <button
                style={styles.deleteButton}
                onClick={()=> onDelete(user.id)}
            >
                Delete
            </button>
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
     card: {
    border: "2px solid black",
    padding: "16px",
    width: "200px",
  },
  deleteButton: {
    marginTop: "12px",
    backgroundColor: "#ffcccc",
    border: "1px solid red",
    color: "red",
    padding: "6px",
    cursor: "pointer",
  },
}