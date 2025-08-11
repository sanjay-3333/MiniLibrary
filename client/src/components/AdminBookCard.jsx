import React from 'react';

const AdminBookCard = ({ book, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center">
      <h3 className="text-lg font-semibold">{book.title}</h3>
      <button
        onClick={() => onDelete(book._id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
};

export default AdminBookCard;
