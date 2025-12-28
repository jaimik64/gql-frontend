import { gql } from '@apollo/client';

const getBooksQuery = gql`
    {
        books {
            name
            genre
            id
            authorId {
                name
            }
        }
    }
`;


const getAuthorQuery = gql`
    {
        authors {
            name
            id
        }
    }
`;

const addBookMutation = gql`
    mutation AddBook($name: String!, $genre: String!, $authorId: ID!) {
        addBook(name: $name, genre: $genre, authorId: $authorId) {
            name
            genre
            id
            authorId {
                name
            }
        }   
    }
`;

const addAuthorMutation = gql`
    mutation AddAuthor($name: String!, $age: Int!) {
        addAuthor(name: $name, age: $age) {
            name
            age
            id
        }
    }
`;

const getBookQuery = gql`
    query GetBook($id: ID!) {
        book(id: $id) {
            name
            genre
            id
            authorId {
                name
                id
                age
                books {
                    name
                    genre
                    id
                }
            }
        }
    }
`;
export { getBookQuery, getAuthorQuery, addBookMutation, getBooksQuery, addAuthorMutation };