import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { useNavigate } from "react-router";

const SearchBox = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestion, setSuggestion] = useState([]);

  const navigate = useNavigate();

  const HandleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
    }
    setSuggestion([]);
  };

  useEffect(() => {
    const fetchSuggestion = async () => {
      if (!searchTerm.trim()) {
        setSuggestion([]);
        return;
      }

      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm}`,
        );
        const data = await res.json();
        setSuggestion(data.products.slice(0, 5) || []);
      } catch (error) {
        console.error(error);
      }
    };

    const delay = setTimeout(() => {
      fetchSuggestion();
    }, 300);
    return () => clearTimeout(delay);
  }, [searchTerm]);
  console.log(suggestion);


  return (
    <>
      <form
        className="border border-blue-500 rounded-full flex justify-between items-center w-full bg-zinc-100 relative md:mx-0 mx-auto"
        onSubmit={HandleSubmit}
      >
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search For Products"
          className=" bg-transparent  outline-none md:h-[6vh] h-[5vh] px-5"
          autoComplete="off"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          type="submit"
          className="text-white text-xl bg-blue-500 md:h-[6vh] h-[5vh] md:w-[8vh] w-[6vh] rounded-r-full flex justify-center items-center  cursor-pointer"
        >
          <IoSearch />
        </button>
        {suggestion.length > 0 && (
          <ul className="absolute top-[7vh] w-full border border-zinc-300 cursor-pointer rounded">
            {suggestion.map((item) => (
              <li
                key={item.id}
                className="p-1.5 bg-white flex items-center gap-2 border-b border-zinc-300 text-blue-500"
                onClick={() => {
                  navigate(`/products/${item.id}`);
                  setSuggestion([]);
                  setSearchTerm(null);
                }}
              >
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-auto h-7"
                />

                {item.title}
              </li>
            ))}
          </ul>
        )}
      </form>
    </>
  );
};

export default SearchBox;
