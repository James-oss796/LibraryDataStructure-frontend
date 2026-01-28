import { useEffect, useState } from "react";
import axios from "axios";
import type{Book} from "../types/Book";

export default function MostBorrowed(){
    const [books, setBooks] = useState<Book | null>(null);

    useEffect(() => {
        const fetchMostBorrowed = async () => {
            try {
                const response = await axios.get<Book>("http://localhost:8080/library/most-borrowed");
                setBooks(response.data);
            } catch (error) {
                console.error("Error fetching most borrowed books:", error);
            }
        };

        fetchMostBorrowed();
    }, []);

    if (!books) {
        return <div>No data</div>;
    }

    return (
        <div>
            <h2>Most Borrowed Books</h2>
            <p>
                {books.title} (Borrowed {books.borrowCount} times)
            </p>
        </div>
    );
}