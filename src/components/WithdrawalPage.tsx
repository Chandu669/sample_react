import React from "react";
import { Box, Button, Typography, Card, CardMedia, CardContent } from "@mui/material";
import { motion } from "framer-motion";

const WithdrawalPage = () => {
  return (
    <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      background: 'linear-gradient(to right, #7F00FF, #E100FF)',
      padding: "20px",
    }}
  >
    {/* Header */}
    <Typography
      component={motion.div}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      variant="h4"
      sx={{
        fontWeight: "bold",
        color: "#FFFFFF", // Use white for readability
        textShadow: "1px 1px 4px rgba(0, 0, 0, 0.6)", // Add shadow for better contrast
        marginBottom: "20px",
      }}
    >
      Withdrawal
    </Typography>
  
    {/* Shop User Image */}
    <Card
      component={motion.div}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.8 }}
      sx={{
        maxWidth: 300,
        marginBottom: "20px",
        boxShadow: 4,
        borderRadius: "16px",
      }}
    >
      <CardMedia
        component="img"
        image="https://via.placeholder.com/300" // Replace with your shop user image URL
        alt="Shop User"
        sx={{ height: 150 }}
      />
      <CardContent>
        <Typography
          variant="h6"
          sx={{
            textAlign: "center",
            color: "#FFFFFF", // Match text to the theme
            textShadow: "1px 1px 4px rgba(0, 0, 0, 0.6)",
          }}
        >
          Virtual Currency
        </Typography>
      </CardContent>
    </Card>
  
    {/* Add E-Wallet */}
    <Button
      component={motion.div}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      variant="contained"
      sx={{
        background: "linear-gradient(45deg, #D1C4E9, #9575CD)",
        color: "#FFFFFF", // Ensure the button text is visible
        padding: "10px 20px",
        fontSize: "16px",
        borderRadius: "50px",
        boxShadow: 3,
      }}
      onClick={() => alert("Add E-Wallet Clicked!")}
    >
      + Add E-Wallet
    </Button>
  
    {/* Bottom Note */}
    <Typography
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      variant="subtitle1"
      sx={{
        marginTop: "20px",
        color: "#E1BEE7", // Use a lighter shade of purple for subtle text
        textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)", // Subtle shadow for readability
      }}
    >
      Please bind an electronic wallet for withdrawal.
    </Typography>
  </Box>
  
  );
};

export default WithdrawalPage;
