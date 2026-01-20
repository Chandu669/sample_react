import React from 'react';
import { Button, Card, Typography, Avatar } from '@mui/material';
import { motion } from 'framer-motion';

const WalletManagement = () => {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to right, #7F00FF, #E100FF)',
        padding: '20px',
      }}
    >
      {/* User Avatar and Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '20px' }}
      >
        <Avatar
          src="https://via.placeholder.com/150" // Replace with user image URL
          alt="User Avatar"
          style={{ width: 80, height: 80, marginBottom: '10px' }}
        />
        <Typography variant="h5" style={{ color: '#fff' }}>
          Wallet Management
        </Typography>
      </motion.div>

      {/* Data Card */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: '400px' }}
      >
        <Card
          style={{
            padding: '20px',
            borderRadius: '10px',
            background: 'rgba(255, 255, 255, 0.9)',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
          }}
        >
          <Typography variant="body1" style={{ marginBottom: '10px' }}>
            Tips: Bind at most 1 group account.
          </Typography>
          <Button
            variant="contained"
            fullWidth
            style={{
              backgroundColor: '#7F00FF',
              color: '#fff',
              fontWeight: 'bold',
              textTransform: 'none',
              borderRadius: '5px',
            }}
          >
            Add e-wallet
          </Button>
        </Card>
      </motion.div>
    </div>
  );
};

export default WalletManagement;
