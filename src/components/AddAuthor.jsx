
import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { addAuthorMutation, getAuthorQuery } from '../Query';
import { useNavigate } from 'react-router-dom';

const AddAuthor = () => {
    const [author, setAuthor] = useState({
        name: '',
        age: ''
    });

    const navigate = useNavigate();
    const [addAuthor, { loading, error }] = useMutation(addAuthorMutation);

    const submitForm = (e) => {
        e.preventDefault();
        addAuthor({
            variables: {
                name: author.name,
                age: parseInt(author.age)
            },
            onCompleted: () => {
                navigate('/');
            },
            refetchQueries: [
                {
                    query: getAuthorQuery
                }
            ]
        });
    }

    if (loading) return <p>Submitting...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
        <form id="add-book" style={{ position: 'relative', maxWidth: '500px', margin: '0 auto' }}>
            <h1>Add New Author</h1>
            <div className="field">
                <label>Author Name:</label>
                <input
                    type="text"
                    placeholder='Name'
                    onChange={(e) => setAuthor({ ...author, name: e.target.value })}
                />
            </div>
            <div className="field">
                <label>Age:</label>
                <input
                    type="number"
                    placeholder='Age'
                    onChange={(e) => setAuthor({ ...author, age: e.target.value })}
                />
            </div>
            <button type='submit' onClick={submitForm}>Add Author</button>
        </form>
    );
}

export default AddAuthor;
