import React from 'react'
import { Box, Container } from '@mui/material'
import c1 from '../assets/c1.svg'

const LogoCloud = () => {
  return (
    <Box sx={{ width: '100%', backgroundColor: '#fff' }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            width: '100%',
            minHeight: '500px',
            padding: '40px 20px',
            backgroundImage: `url(${c1})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'scroll',
          }}
        />
      </Container>
    </Box>
  )
}

export default LogoCloud