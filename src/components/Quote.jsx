import React from "react";

function Quote({ text }) {
  return (
    <p className="italic text-center text-lg text-gray-100 mt-4 max-w-xl mx-auto drop-shadow-lg">
      “{text}”
    </p>
  );
}

export default Quote;
