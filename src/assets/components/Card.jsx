import React from "react";

const Card = ({ allusers, deleteHandler }) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {allusers.map((elem, idx) => {
          return (
            <div
              key={idx}
              className="w-65 h-90 p-8 bg-amber-100 rounded-xl gap-2 flex flex-col items-center "
            >
              <img
                className="w-20 h-20 rounded-full object-cover"
                src={elem.url}
                alt=""
              />
              <h1 className="text-3xl text-black font-serif">{elem.users}</h1>
              <h2 className="text-xl text-black font-serif">{elem.role}</h2>
              <p className="text-black font-serif text-center whitespace-pre-wrap">
                {elem.desc}
              </p>
              <button
                onClick={() => {
                  deleteHandler(idx);
                }}
                className="bg-red-500 text-white px-2 py-2 rounded w-[50%]"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Card;
