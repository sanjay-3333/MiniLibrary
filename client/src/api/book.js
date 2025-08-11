import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', 
});

export const getBooks = () => API.get('/books');
export const issueBook = (id) => API.patch(`/books/${id}/issue`);
export const returnBook = (id) => API.patch(`/books/${id}/return`);
