import BorrowBook from "./components/BorrowBook";
import BookList from "./components/BookList";
import AddUser from "./components/AddUser";
import AddBook from "./components/AddBook";
import ReturnBook from "./components/ReturnBook";
import MostBorrowed from "./components/MostBorrowed";
import ReserveBook from "./components/ReserveBook";

function App() {
  return (
    <div className="App">
      <h1>Library Management System</h1>
      <AddUser />
      <AddBook />
      <BorrowBook />
      <ReturnBook />
      <ReserveBook />
      <MostBorrowed />
      <BookList />
    </div>
  );
}

export default App;