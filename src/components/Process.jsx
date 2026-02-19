import React from 'react'
import { Box, Button, Typography, Container, Grid, Paper } from '@mui/material'
import hand from '../assets/hand.png'
const bgShape1 = "/1.svg";
const bgShape2 = "/2.svg";



const Process = () => {
  const cards = [
    {
      number: '1',
      title: 'Project Discovery Call',
      description: 'Party we years to order allow asked of. We so opinion friends me message as delight.',
    },
    {
      number: '2',
      title: 'Project Discovery Call',
      description: 'His detective nor convinced residence own. Connection has put impossible own apartments boisterous.',
    },
    {
      number: '3',
      title: 'Project Discovery Call',
      description: 'From they fine john he give of rich he. They age and draw mrs like. Improving end districts may instantly.',
    },
  ]

  return (
    <>
      <Box
        sx={{
          width: '100%',
          minHeight: 'auto',
          padding: '80px 20px 80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>

            <Typography
              sx={{
                color: '#FF6B6B',
                fontSize: '14px',
                fontWeight: '600',
                letterSpacing: '2px',
                marginBottom: '20px',
                textTransform: 'uppercase',
              }}
            >
              STOCKIE OPERATION ACROSS THE WORLD
            </Typography>


            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '32px', md: '48px' },
                fontWeight: '700',
                color: '#000',
                marginBottom: '20px',
                lineHeight: '1.2',
                position: 'relative',
                zIndex: 2,
              }}
            >
              We have best team and best process
            </Typography>


            <Typography
              sx={{
                fontSize: '16px',
                color: '#666',
                marginBottom: '40px',
                lineHeight: '1.6',
                maxWidth: '600px',
                margin: '0 auto 40px',
              }}
            >
              Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy.
            </Typography>


            <Button
              variant="contained"
              sx={{
                backgroundColor: '#4F46E5',
                color: '#fff',
                padding: '12px 40px',
                fontSize: '16px',
                fontWeight: '600',
                borderRadius: '50px',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#4338CA',
                },
              }}
            >
              Get Started
            </Button>
          </Box>
        </Container>
      </Box>


      <Box
        sx={{
          width: '100%',
          padding: '40px 20px',
          backgroundColor: 'transparent',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={bgShape1}
          sx={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            height: '100%',
            zIndex: 0,
            display: { xs: 'none', md: 'block' },
          }}
        />
        <Box
          component="img"
          src={bgShape2}
          sx={{
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            height: '100%',
            zIndex: 0,
            display: { xs: 'none', md: 'block' },
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4}>
            {cards.map((card, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box
                  sx={{
                    position: 'relative',
                    padding: '30px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                  }}
                >
                  <Typography
                    sx={{
                      position: 'absolute',
                      top: -60,
                      right: 0,
                      fontSize: '300px',
                      fontWeight: '800',
                      color: '#F3F4F6',
                      lineHeight: 1,
                      zIndex: -1,
                      userSelect: 'none',
                    }}
                  >
                    {card.number}
                  </Typography>

                  <Paper
                    elevation={3}
                    sx={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px',
                      bgcolor: '#fff',
                    }}
                  >
                    <Box
                      sx={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: '#FF6B6B',
                      }}
                    />
                  </Paper>

                  <Typography
                    sx={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#000',
                      marginBottom: '15px',
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6',
                    }}
                  >
                    {card.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          width: '100%',
          padding: '60px 20px',
          backgroundColor: 'transparent',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              padding: '60px 40px',
              textAlign: 'center',
              backgroundImage: `url(${hand})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '28px', md: '44px' },
                fontWeight: '700',
                color: '#fff',
                marginBottom: '20px',
                lineHeight: '1.2',
              }}
            >
              Push your product to next level.
            </Typography>


            <Typography
              sx={{
                fontSize: '16px',
                color: '#fff',
                marginBottom: '30px',
                lineHeight: '1.6',
                maxWidth: '600px',
                margin: '0 auto 30px',
              }}
            >
              End-to-end payments and financial management in a single solution. Meet the right platform to help realize.
            </Typography>


            <Button
              variant="contained"
              sx={{
                backgroundColor: '#4F46E5',
                color: '#fff',
                padding: '12px 40px',
                fontSize: '16px',
                fontWeight: '600',
                borderRadius: '50px',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#4338CA',
                },
              }}
            >
              Get Started
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  )
}
export default Process