
import React from "react";
import { useNavigate } from "react-router-dom";

const BookCard = ({ book }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (book.available) {
      navigate(`/issue/${book._id}`);
    } else {
      
      console.log("Return logic goes here");
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition p-6 w-full max-w-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{book.title}</h3>
      <p className="text-sm text-gray-600 mb-4">
        Status:{" "}
        <span
          className={`font-semibold ${
            book.available ? "text-green-600" : "text-red-500"
          }`}
        >
          {book.available ? "Available" : "Issued"}
        </span>
      </p>

      <button
        onClick={handleClick}
        className={`w-full py-2 rounded text-white font-medium transition 
        ${book.available ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"}`}
      >
        {book.available ? "Issue" : "Return"}
      </button>
    </div>
  );
};

export default BookCard;
