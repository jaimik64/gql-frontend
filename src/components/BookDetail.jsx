import { useQuery } from "@apollo/client/react";
import { getBookQuery } from "../Query";

const BookDetail = ({ book, onClose }) => {
    const { loading, error, data } = useQuery(getBookQuery, {
        variables: {
            id: book.id
        }
    });

    if (loading) return <div id="book-detail"><p>Loading details...</p></div>;
    if (error) return <div id="book-detail"><p>Error: {error.message}</p></div>;

    const { book: bookData } = data;

    return (
        <div id="book-detail">
            <button className="close-btn" onClick={onClose}>&times;</button>
            <div className="detail-header">
                <h1>{bookData.name}</h1>
                <span className="detail-genre">{bookData.genre}</span>
                <p className="detail-author">By {bookData.authorId.name}</p>
            </div>

            <div className="other-books">
                <h3>All books by this author:</h3>
                <ul>
                    {
                        bookData.authorId.books.map(item => (
                            <li key={item.id}>{item.name}</li>
                        ))
                    }
                </ul>
            </div>
        </div>
    );
}

export default BookDetail;