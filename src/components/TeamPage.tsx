import React from 'react';
import { Box, Typography, Avatar, Grid, Card, CardContent, Tabs, Tab, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

const TeamPage: React.FC = () => {
    const [tabValue, setTabValue] = React.useState(0);
    const navigate = useNavigate(); 
    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };
    const handleBack = () => {
        navigate(-1);  // -1 goes back to the previous page
      };
    // Animations
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    const fancyAnimation = {
        hidden: { scale: 0.8 },
        visible: {
            scale: 0.9,
          transition: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 5,
            ease: "easeInOut",
          },
        },
      };
    
    const stats = [
        { label: 'Agent Profit', value: '0', icon: <AccountCircleIcon fontSize="large" /> },
        { label: 'Total Recharge', value: '300', icon: <TrendingUpIcon fontSize="large" /> },
        { label: 'Order Commission', value: '32.12', icon: <AttachMoneyIcon fontSize="large" /> },
        { label: 'Team Amount', value: '332.12', icon: <AttachMoneyIcon fontSize="large" /> },
    ];

    return (
        <Box
            sx={{
                background: 'linear-gradient(135deg, #7B1FA2, #512DA8)',
                minHeight: '100vh',
                color: '#fff',
                padding: '20px',
            }}
        >
            {/* Back Button */}
            <Box display="flex" alignItems="center" mb={3}>
                <IconButton color="inherit" sx={{ mr: 2 }} onClick={handleBack}>
                    <ArrowBackIcon fontSize="large" />
                </IconButton>
                <Typography variant="h4" fontWeight="bold">
                    Team Overview
                </Typography>
            </Box>

            {/* Statistics Section */}
            <Grid container spacing={3}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
                            <Card
                                sx={{
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                                    color: '#fff',
                                    borderRadius: 3,
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <CardContent>
                                    <Box display="flex" alignItems="center" gap={2}>
                                        {stat.icon}
                                        <Typography variant="h5" fontWeight="bold">
                                            {stat.value}
                                        </Typography>
                                    </Box>
                                    <Typography variant="subtitle1" mt={1}>
                                        {stat.label}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>

            {/* Highlighted Team Amount with Animation */}
            <motion.div
        initial="hidden"
        animate="visible"
        variants={fancyAnimation as any}
        style={{
          marginTop: '40px',
          textAlign: 'center',
        }}
      >
        <Typography variant="h3" fontWeight="bold" sx={{ color: '#FFC107' }}>
          {stats[3].label}: {stats[3].value}
        </Typography>
      </motion.div>

            {/* Tabs Section */}
            <Box mt={5}>
                <Tabs
                    value={tabValue}
                    onChange={handleTabChange}
                    textColor="inherit"
                    indicatorColor="primary"
                    centered
                    TabIndicatorProps={{
                        style: { backgroundColor: '#FFC107', height: '4px' },
                    }}
                    sx={{
                        '@media (max-width:600px)': {
                            fontSize: '0.8rem',
                        },
                    }}
                >
                    <Tab label="Level 1" />
                    <Tab label="Level 2" />
                    <Tab label="Level 3" />
                </Tabs>

                <Box mt={3}>
                    {tabValue === 0 && (
                        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
                            <Typography variant="h6" align="center">
                                Level 1 Data Displayed Here
                            </Typography>
                        </motion.div>
                    )}
                    {tabValue === 1 && (
                        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
                            <Typography variant="h6" align="center">
                                Level 2 Data Displayed Here
                            </Typography>
                        </motion.div>
                    )}
                    {tabValue === 2 && (
                        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
                            <Typography variant="h6" align="center">
                                Level 3 Data Displayed Here
                            </Typography>
                        </motion.div>
                    )}
                </Box>
            </Box>
        </Box>
    );
};

export default TeamPage;
