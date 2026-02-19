

import React, { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
} from "@mui/material";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Box
      sx={{
        py: 18,
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #1a9b8e, #0d7a6f)",
        px: 2,
        width: "100%",
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 5, flexDirection: { xs: "column", md: "row" } }}>
          <Box sx={{ flex: 1, color: "#ffffff" }}>
            <Typography fontSize={14} fontWeight={600} mb={2}>
              WHY CHOOSE US
            </Typography>
            <Typography fontSize={48} fontWeight={700} mb={2}>
              Track your crypto portfolio on the best way possible
            </Typography>
            <Typography fontSize={16} lineHeight={1.6}>
              Mean if he they been no hold mr. Is at much do made. Latter person am secure of estate genius at.
            </Typography>
          </Box>

          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                backgroundColor: "#ffffff33",
                borderRadius: 1,
                input: {
                  color: "#ffffff",
                  "::placeholder": { color: "#ffffffb3" },
                },
              }}
            />

            <TextField
              fullWidth
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{
                backgroundColor: "#ffffff33",
                borderRadius: 1,
                input: {
                  color: "#ffffff",
                  "::placeholder": { color: "#ffffffb3" },
                },
              }}
            />

            <Button
              fullWidth
              sx={{
                backgroundColor: "#ff6b5b",
                color: "#ffffff",
                fontWeight: 600,
              }}
            >
              GET STARTED
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

