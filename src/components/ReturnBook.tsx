import axios from 'axios';

export default function ReturnBook(){
    const handleReturn = async () => {
        try{
            await axios.post("http://localhost:8080/library/return");
            alert("Book returned successfully!");
        } catch(err){
            console.log(err);
            alert("Failed to return book. Please try again.");
        }
    };

    return(
        <div>
            <h2>Return Book</h2>
            <button onClick={handleReturn}>Return Book</button>
        </div>
    );
}