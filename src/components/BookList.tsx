import { useEffect, useState } from "react";
import axios from "axios";
import type { Book } from "../types/Book";

export default function BookList() {
    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get<Book[]>("http://localhost:8080/library/books");
                setBooks(response.data);
            } catch (error) {
                console.log(error);
                alert("Failed to fetch books.");
            }
        };
        fetchBooks();
    }, []);

    return (
        <div>
            <h2>All Books</h2>
            <ul>
                {books.map((book) => (
                    <li key={book.isbn}>
                        {book.title} (ISBN: {book.isbn}) - Borrowed {book.borrowCount} times
                    </li>
                ))}
            </ul>
        </div>
    );
    }