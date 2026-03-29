import React, { useEffect, useState } from "react";
import { MdOutlineMenu } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from "react-router";
import { MdOutlineLogin } from "react-icons/md";
import { MdPersonAddAlt1 } from "react-icons/md";

const BottomHeader = () => {
  const [categories, setCategories] = useState([]);
  const [openCategories, setOpenCategories] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const location = useLocation();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenCategories(false);
  }, [location.pathname]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const navLinks = [
    { title: "Home", Link: "/" },
    { title: "About", Link: "About" },
    { title: "Accessories", Link: "Accessories" },
    { title: "Blog", Link: "Blog" },
    { title: "Contact", Link: "Contact" },
  ];
  return (
    <section className="bg-blue-500 fixed top-20  left-0 w-full  z-40 shadow-lg md:px-0 px-10">
      <div className="max-w-325 mx-auto flex justify-between h-13 ">
        <div className="flex justify-between gap-20">
          <div className="relative">
            <div
              className=" flex justify-between gap-5 h-full items-center text-white"
              onClick={() => setOpenCategories(!openCategories)}
            >
              <button to={""} className="cursor-pointer text-xl">
                <MdOutlineMenu />
              </button>
              <h5 className=" font-bold cursor-pointer hidden md:block">Browse Category</h5>
              <button to={""} className="cursor-pointer text-xl hidden md:block">
                <IoMdArrowDropdown />
              </button>
            </div>
            <div
                className={` absolute top-full left-0 mt-2 w-60 overflow-y-auto h-90 bg-white border border-zinc-300 
                  shadow-lg transition-all duration-300 
                  ${
                    openCategories
                      ? "opacity-100 visible pointer-events-auto "
                      : "opacity-0 invisible pointer-events-none"
                  } `}
            >
              {categories.map((cat) => (
                <Link
                  to={`/category/${cat.slug}`}
                  key={cat.name}
                  onClick={() => setOpenCategories(false)}
                >
                  <div className="px-3 py-2 border-b border-zinc-300 hover:bg-zinc-300 transition-all duration-300  ">
                    {cat.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex justify-between items-center  h-full">
            {navLinks.map((nav) => {
              return (
                <Link
                  key={nav.title}
                  to={nav.Link}
                  className={`flex justify-center items-center font-semibold text-white  h-full px-3 transition-all duration-300 cursor-pointer 
                    ${activeTab === nav.title ? "bg-blue-600" : "bg-blue-500 hover:bg-blue-600"}`}
                  onClick={() => setActiveTab(nav.title)}
                >
                  {nav.title}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-5 ">
          <Link to={""} className="text-2xl text-white cursor-pointer">
            <MdOutlineLogin />
          </Link>
          <Link to={""} className="text-2xl text-white cursor-pointer">
            <MdPersonAddAlt1 />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BottomHeader;
