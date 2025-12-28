import { useMutation, useQuery } from '@apollo/client/react';
import { addBookMutation, getAuthorQuery, getBookQuery } from '../Query';
import { useState } from 'react';

const AddBook = () => {

    const [book, setBook] = useState({
        name: '',
        genre: '',
        authorId: ''
    });

    const [addBook, { data, loading, error }] = useMutation(addBookMutation);

    const { loading: authorLoading, error: authorError, data: authorData } = useQuery(getAuthorQuery);
    if (authorLoading) return <p>Loading...</p>;
    if (authorError) return <p>Error : {authorError.message}</p>;

    const submitForm = (e) => {
        e.preventDefault();
        console.log(book);
        addBook({
            variables: {
                name: book.name,
                genre: book.genre,
                authorId: book.authorId
            },
            refetchQueries: [{ query: getBookQuery }]
        });
        setBook({
            name: '',
            genre: '',
            authorId: ''
        });
    }

    return (
        <form id="add-book">
            <h1>Add New Book</h1>
            <div className="field">
                <label>Book Name:</label>
                <input type="text" placeholder='Name' onChange={(e) => setBook({ ...book, name: e.target.value })} />
            </div>
            <div className="field">
                <label>Genre:</label>
                <input type="text" placeholder='Genre' onChange={(e) => setBook({ ...book, genre: e.target.value })} />
            </div>
            <div className="field">
                <label>Author:</label>
                <select onChange={(e) => setBook({ ...book, authorId: e.target.value })}>
                    <option>Select author</option>
                    {
                        authorData.authors.map(author => (
                            <option key={author.id} value={author.id}>{author.name}</option>
                        ))
                    }
                </select>
            </div>
            <button type='submit' onClick={submitForm}>+</button>
        </form>
    );
}

export default AddBook;
