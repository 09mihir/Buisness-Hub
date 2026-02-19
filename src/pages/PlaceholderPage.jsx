import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const PlaceholderPage = ({ title }) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80vh',
                textAlign: 'center',
                padding: 4,
                background: '#f9fafb',
            }}
        >
            <Container maxWidth="sm">
                <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#111827' }}>
                    {title}
                </Typography>
                <Typography variant="h5" color="text.secondary" paragraph>
                    PAGE Bne Che HJuu
                </Typography>
                <Button variant="contained" component={Link} to="/" sx={{ mt: 2, bgcolor: '#4F46E5', '&:hover': { bgcolor: '#4338CA' } }}>
                    Go Back Home
                </Button>
            </Container>
        </Box>
    );
};

export default PlaceholderPage;
