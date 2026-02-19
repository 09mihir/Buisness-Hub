import * as React from "react";
import { Box, Typography, Button, TextField, Container } from "@mui/material";
import backgroundSvg from "../assets/2.svg";
import bgImage from "../assets/background.svg";
import c1 from "../assets/c1.svg";



const Hero = () => {
  return (
    <>
      <Box
        sx={{
          minHeight: "70vh",
          backgroundColor: "transparent",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="xl" sx={{ position: "relative", height: "100%", display: "flex", alignItems: "center" }}>

          <Box
            sx={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-40%)",
              width: "65%",
              height: "140%",
              backgroundImage: `url(${backgroundSvg})`,
              backgroundSize: "contain",
              backgroundPosition: "right center",
              backgroundRepeat: "no-repeat",
              zIndex: 1,
            }}
          />

          <Box
            sx={{
              px: { xs: 3, md: 8 },
              maxWidth: "600px",
              width: "100%",
              marginLeft: 0,
              position: "relative",
              zIndex: 2,
            }}
          >
            <Typography
              marginTop={15}
              fontSize="14px"
              color="gray"
              fontWeight={500}
              mb={1}
            >
              Product Growth Solution in Single Platform.
            </Typography>

            <Typography
              fontSize={{ xs: "32px", md: "56px" }}
              fontWeight={800}
              lineHeight={1.1}
              mb={3}
            >
              Managing business payments has never been easier
            </Typography>

            <Typography
              fontSize="16px"
              color="gray"
              maxWidth="520px"
              mb={4}
              lineHeight={1.6}
            >
              Never at water me might. On formed merits hunted unable merely by mr whence or. Possession the unpleasing simplicity her uncommonly.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" },
                maxWidth: "500px",
                mb: 4,
              }}
            >
              <TextField
                placeholder="suraneoage@gmail.com"
                size="small"
                variant="outlined"
                sx={{
                  flex: 1,
                  backgroundColor: "#fff",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                  },
                }}
              />
              <Button
                sx={{
                  backgroundColor: "#111827",
                  color: "#fff",
                  px: 4,
                  textTransform: "none",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  "&:hover": { backgroundColor: "#1f2937" },
                }}
              >
                Submit
              </Button>
            </Box>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", marginBottom: 20 }}>
              <Typography color="gray" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <span style={{ color: "#ef4444" }}>✓</span> Free Register
              </Typography>
              <Typography color="gray" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <span style={{ color: "#ef4444" }}>✓</span> Great Service
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Hero;