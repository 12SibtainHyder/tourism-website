import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { items } from "./Data";
import { GiMedallist } from "react-icons/gi";

const Navbar = ({ setData, cart }) => {

  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filterByCategory = (category) => {
    const element = items.filter((product) => product.category === category);
    setData(element);
  };

  const filterByPrice = (priceThreshold) => {
    const element = items.filter(
      (product) => Number(product.price) >= Number(priceThreshold)
    );
    setData(element);
  };
  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(`/search/${searchTerm}`)
    setSearchTerm("");
  }

  return (
    <>
      <header className="sticky-top">
        <div className="nav-bar">
          <Link to="/" className="brand">
           Explore GB
          </Link>
          <form className="search-bar"
            onSubmit={handleSubmit}
          >
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text" placeholder="Search" />
          </form>
          <Link to="/cart" className="cart">
            <button type="button" class="btn btn-primary position-relative">
             <GiMedallist />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cart.length}
                <span className="visually-hidden">unread messages</span>
              </span>
            </button>
          </Link>
        </div>
       {
        location.pathname =='/' && (<div className="nav-bar-wrapper">
          {/* <div className="items">Filter by {"->"}</div> */}
          <div className="items" onClick={() => setData(items)}>
            Skardu
          </div>
          <div className="items" onClick={() => filterByCategory("mobiles")}>
            Gilgit
          </div>
          <div className="items" onClick={() => filterByCategory("laptops")}>
            Hunza
          </div>
          <div className="items" onClick={() => filterByCategory("tablets")}>
            Astore
          </div>
          {/* <div className="items" onClick={() => filterByPrice("29999")}>
            {">="}29999
          </div>
          <div className="items" onClick={() => filterByPrice("49999")}>
            {">="}49999
          </div>
          <div className="items" onClick={() => filterByPrice("69999")}>
            {">="}69999
          </div>
          <div className="items" onClick={() => filterByPrice("89999")}>
            {">="}89999
          </div> */}
        </div>)
       }
        
      </header>
    </>
  );
};

export default Navbar;
