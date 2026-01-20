import React from "react";
import { Box, Button } from "@mui/material";
import { FaHome, FaCogs, FaList, FaFileAlt, FaUser } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom"; // For navigation and route detection
import { motion } from "framer-motion"; // For animations

const Footer = () => {
  const navigate = useNavigate(); // To handle navigation
  const location = useLocation(); // To detect the current route


  return (
    <Box
      style={{
        position: "fixed",
        bottom: "0",
        left: "0",
        right: "0",
        background: "linear-gradient(to right, #7F00FF, #E100FF)",
        padding: "10px 0",
        display: "flex",
        justifyContent: "space-around",
        zIndex: 1000,
      }}
    >

    </Box>
  );
};

export default Footer;
