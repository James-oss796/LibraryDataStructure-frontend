import { useState } from "react";
import axios from "axios";
import type { Book } from "../types/Book";

export default function AddBook(){  
    const [isbn, setIsbn] = useState<number | "">("");
    const [title, setTitle] = useState<string>("");

    const handleAddBook = async () => {
        if(isbn === "" || title.trim() === ""){
            alert("Please enter both ISBN and Title.");
            return;
        }

        const book: Book = { isbn, title, borrowCount: 0 };

        try{
            await axios.post("http://localhost:8080/library/books", book);
            alert(`Book ${title} added successfully!`);
            setIsbn("");
            setTitle("");
        } catch(err){
            console.log(err);
            alert("Failed to add book. Please try again.");
        }
    };

    return(
        <div>
            <h2>Add New Book</h2>
            <input
                type="number"
                placeholder="ISBN"
                value={isbn}
                onChange={(e) => setIsbn(Number(e.target.value))}
            />
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button onClick={handleAddBook}>Add Book</button>
        </div>
    );
}