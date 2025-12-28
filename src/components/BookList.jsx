import { useQuery } from '@apollo/client/react';
import { getBooksQuery } from '../Query';

const BookList = ({ onBookSelect }) => {

    const { loading, error, data } = useQuery(getBooksQuery);
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error : {error.message}</p>;

    return (
        <ul id='book-list'>
            {
                data.books.map(book => (
                    <li key={book.id} onClick={() => onBookSelect(book)}>
                        <span className="book-name" style={{ cursor: 'pointer' }}>{book.name}</span>
                        <span className="book-genre">{book.genre}</span>

                        {
                            book.authorId && (
                                <span className="book-author">By {book.authorId.name}</span>
                            )
                        }
                    </li>
                ))
            }
        </ul>
    );
};

export default BookList;