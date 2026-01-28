import { useState } from "react";
import axios from "axios";
import type { User } from "../types/User";

export default function AddUser(){
    const[name, setName] = useState<string>("");
    const [userId, setUserId] = useState<number | "">("");

    const handleAddUser = async () => {
        if(name.trim() === "" || userId === ""){
            alert("Please enter both User ID and Name.");
            return;
        }

        const user: User = { userId, name };

        try{
            await axios.post("http://localhost:8080/library/users", user);
            alert(`User ${name} added successfully!`);
            setName("");
            setUserId("");
        } catch(err){
            console.log(err);
            alert("Failed to add user. Please try again.");
        }
    };

    return(
        <div>
            <h2>Add New User</h2>
            <input
                type="number"
                placeholder="User ID"
                value={userId}
                onChange={(e) => setUserId(Number(e.target.value))}
            />
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={handleAddUser}>Add User</button>
        </div>
    );
}