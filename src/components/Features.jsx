import React from "react";
import { Box, Button, Typography, Container, Grid, Link } from "@mui/material";
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import R1 from '../assets/R1.svg';



const Features = () => {
  const cards = [
    {
      icon: <EmojiEventsIcon sx={{ fontSize: 40, color: '#FF6B6B' }} />,
      title: "Offending belonging",
      description:
        "Letter of on become he tended active enable to. Vicinity relation sensible sociable surprise screened no up as..",
    },
    {
      icon: <LocalFloristIcon sx={{ fontSize: 40, color: '#FF6B6B' }} />,
      title: "Promotion & provision",
      description:
        "His detective nor convinced residence own. Connection has put impossible own apartments boisterousLed ask possible mistress relation elegance eat likewise debating. By message or am nothing amongst chiefly address. .",
    },
    {
      icon: <WbSunnyIcon sx={{ fontSize: 40, color: '#FF9F43' }} />,
      title: "Blessing application",
      description:
        "Ham windows sixteen who inquiry fortune demands. Is be upon sang fond must shew. Really boy law county she unable her sister.",
    },
  ];

  return (
    <div>
      <Box sx={{ textAlign: "center" }}>
        <Typography
          sx={{
            color: "#000000",
            fontSize: "28px",
            fontWeight: "600",
            letterSpacing: "2px",
            marginBottom: "20px",
          }}
        >
          We help your business grow faster.
        </Typography>

        <Typography
          sx={{
            color: "#000000",
            fontSize: "20px",
            letterSpacing: "2px",
            marginBottom: "20px",
          }}
        >
          Why kept very ever home mrs. Considered sympathize ten uncommonly
          occasional assistance sufficient.
        </Typography>
      </Box>

      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {cards.map((card, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box
                sx={{
                  textAlign: "left",
                  padding: "40px 30px",
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.05)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <Box sx={{ mb: 3 }}>
                  {card.icon}
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "#181433",
                    marginBottom: "15px",
                  }}
                >
                  {card.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "16px",
                    color: "#6B7280",
                    lineHeight: "1.6",
                    marginBottom: "30px",
                    flex: 1,
                  }}
                >
                  {card.description}
                </Typography>

                <Link
                  href="#"
                  underline="none"
                  sx={{
                    color: "#00BFA5",
                    fontSize: "16px",
                    fontWeight: "600",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    "&:hover": {
                      color: "#009688",
                    },
                  }}
                >
                  Read More <ArrowForwardIcon sx={{ fontSize: 20 }} />
                </Link>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{
        display: "flex",
        justifyContent: "center",
        marginTop: "30px",
      }}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1c1697ff",
            color: "#fff",
            padding: "12px 40px",
            fontSize: "16px",
            fontWeight: "600",
            borderRadius: "10px",
          }}
        >
          More About Platform
        </Button>
      </Box>

      <Box
        sx={{
          width: '87%',
          minHeight: '300px',
          backgroundImage: `url(${R1})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'scroll',
          margin: 'auto',
          maxWidth: '1600px',
        }}
      >
      </Box>

      <Container maxWidth="xl" sx={{ marginTop: "1px", marginBottom: "40px" }}>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={6}>
            <Box
              sx={{
                textAlign: "center",
                padding: "60px 40px",
                backgroundColor: "#F9FAFB",
                borderRadius: "20px",
                border: "1px solid #E0E0E0",
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: "32px",
                  fontWeight: "700",
                  color: "#000",
                  marginBottom: "20px",
                  lineHeight: 1.2,
                }}
              >
                Offered belong <br /> Promote Provision
              </Typography>

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "#666",
                  lineHeight: "1.6",
                  marginBottom: "30px",
                  maxWidth: "400px",
                  margin: "0 auto 30px",
                }}
              >
                Wise busy past both park when an ye no. Nay likely her length sooner thrown sex lively income.
              </Typography>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#4F46E5",
                  color: "#FFFFFF",
                  padding: "10px 30px",
                  fontSize: "16px",
                  fontWeight: "400",
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#4338CA",
                  },
                }}
              >
                Read More
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <Box
              sx={{
                textAlign: "center",
                padding: "60px 40px",
                backgroundColor: "#F9FAFB",
                borderRadius: "20px",
                border: "1px solid #E0E0E0",
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: "32px",
                  fontWeight: "700",
                  color: "#000",
                  marginBottom: "20px",
                  lineHeight: 1.2,
                }}
              >
                Consulted ourselves it <br /> blessing welcom
              </Typography>

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "#666",
                  lineHeight: "1.6",
                  marginBottom: "30px",
                  maxWidth: "400px",
                  margin: "0 auto 30px",
                }}
              >
                The expense windows adapted sir. Wrong widen drawn ample eat off doors money.
              </Typography>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#4F46E5",
                  color: "#FFFFFF",
                  padding: "10px 30px",
                  fontSize: "16px",
                  fontWeight: "500",
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#4338CA",
                  },
                }}
              >
                Read More
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default Features;
