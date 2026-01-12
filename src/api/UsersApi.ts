import type { User } from "../types/User";

const URL_BASE = "http://localhost:5164/api/users";

export async function getUsers(): Promise<User[]> {
    const res = await fetch(`${URL_BASE}`);
    if(!res.ok) throw new Error("Failed to fetch users");
    return res.json();    
}

export async function deleteUser(id:type): Promise<void> {
    const res = await fetch(`${URL_BASE}/${id}`,{
        method: "DELETE",
    });
    
    if(!res.ok){
        const msg = await res.text();
        throw new Error(msg || "Delete failed");
    }
            
}
