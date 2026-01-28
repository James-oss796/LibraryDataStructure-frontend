import { useState } from "react";
import axios from "axios";

export default function BorrowBook() {
    const[userId, setUserId] = useState<number| "">("");
    const[isbn, setIsbn] = useState<number| "">("");

    const handleBorrow = async () => {
        if(userId === "" || isbn === ""){
            alert("Please enter both User ID and Book ISBN.");
            return;
        }

        try{
            await axios.post("http://localhost:8080/library/borrow", {
                userId,
                isbn,
            });
            alert("Book borrowed successfully!");
        } catch (error) {
            console.log(error);
            alert("Failed to borrow book. Please check the User ID and Book ISBN.");
        }
    };

    return (
        <div>
            <h2>Borrow Book</h2>
            <input
                type="number"
                placeholder="User ID"
                value={userId}
                onChange={(e) => setUserId(Number(e.target.value))}
            />
            <input
                type="number"
                placeholder="Book ISBN"
                value={isbn}
                onChange={(e) => setIsbn(Number(e.target.value))}
            />
            <button onClick={handleBorrow}>Borrow Book</button>
        </div>
    );


}