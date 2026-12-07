import React, { useState, useEffect } from "react";
import axios from "axios";

import "./Banner.css";
import Arrow from "../../assets/Arrow";

import BannerPost from "../../assets/images/bannercopy.png";
function Banner() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    fetchCategories();
  }, []);
  const fetchCategories = async () => {
    const response = await axios.get(
      `${process.env.REACT_APP_API_URL}/categories`,
    );
    setCategories(response.data.data);
  };
  return (
    <div className="bannerParentDiv">
      <div className="bannerChildDiv">
        <div className="menuBar">
          <div className="categoryMenu">
            <span>ALL CATEGORIES</span>
            <Arrow></Arrow>
          </div>
          <div className="otherQuickOptions">
            {categories.map((category) => (
              <span>{category.name}</span>
            ))}
          </div>
        </div>
        <div className="banner">
          <img src={BannerPost} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Banner;
