import React, { useState } from "react";
import colors from "../context/color";

const ThemedButton = ({ children, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      style={{
        backgroundColor: isHovered ? "#ffffff" : "#703030", // يتغير اللون عند hover
        color: isHovered ? "#703030" : "#ffffff", // النص يتغير عند hover
        padding: "10px 18px",
        border: `2px solid ${isHovered ? "#703030" : "transparent"}`,
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
        transform: isHovered ? "translateY(-2px)" : "translateY(0)", // يكبر عند hover
        boxShadow: isHovered ? "rgba(74, 96, 72, 0.3) 0px 10px 20px -5px" : "auto",
        transition: "all 0.3s ease", // حركة سلسة

        // transform: translateY(-2px);
        //   box-shadow: rgba(74, 96, 72, 0.3) 0px 10px 20px -5px;
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)} // عند دخول الماوس
      onMouseLeave={() => setIsHovered(false)} // عند خروج الماوس
    >
      {children}
    </button>
  );
};

export default ThemedButton;
