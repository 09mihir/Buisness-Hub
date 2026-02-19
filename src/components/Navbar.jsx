import * as React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Dialog,
  DialogContent,
  TextField,
  Checkbox,
  FormControlLabel,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";



const Navbar = () => {
  const [loginOpen, setLoginOpen] = React.useState(false);
  const [signupOpen, setSignupOpen] = React.useState(false);

  const openLogin = () => {
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const openSignup = () => {
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const closeAll = () => {
    setLoginOpen(false);
    setSignupOpen(false);
  };

  return (
    <>
      <Box sx={{ p: 2, position: "absolute", width: "100%", zIndex: 10, top: 0, maxWidth: "1600px", left: 0, right: 0, margin: "0 auto" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            backgroundColor: "transparent",
            borderRadius: "40px",
            px: 2,
            py: 1,
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography fontSize="22px" fontWeight="bold">
              <span style={{ color: "#FF8A00" }}>Business</span>
              <span style={{ color: "#4F46E5" }}>Hub.</span>
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
              <Button endIcon={<KeyboardArrowDownIcon />} sx={menuBtn}>
                Product
              </Button>
              <Button endIcon={<KeyboardArrowDownIcon />} sx={menuBtn}>
                Template
              </Button>
              <Button sx={menuBtn}>Blog</Button>
              <Button sx={menuBtn}>Pricing</Button>
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                onClick={openLogin}
                sx={{ textTransform: "none", color: "#000", fontWeight: 500 }}
              >
                Sign In
              </Button>

              <Button
                onClick={openSignup}
                sx={{
                  backgroundColor: "#4F46E5",
                  color: "#fff",
                  textTransform: "none",
                  borderRadius: "999px",
                  px: 3,
                  "&:hover": { backgroundColor: "#4338CA" },
                }}
              >
                Start Free
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
      </Box>

      <Dialog open={loginOpen} onClose={closeAll} maxWidth="sm" fullWidth>
        <DialogContent sx={{ borderRadius: "16px" }}>
          <CloseButton onClick={closeAll} />

          <Typography variant="h5" fontWeight="bold" textAlign="center" mb={3}>
            Login Your Account
          </Typography>

          <Label>Email</Label>
          <TextField fullWidth placeholder="Enter Email" sx={{ mb: 2 }} />

          <Label>Password</Label>
          <TextField
            fullWidth
            type="password"
            placeholder="Password"
          />

          <Box textAlign="right" mt={1}>
            <LinkText>Forgot password?</LinkText>
          </Box>

          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Remember me next time"
            sx={{ mt: 2 }}
          />

          <PrimaryButton>Login</PrimaryButton>

          <BottomText>
            Don’t have account?{" "}
            <LinkText onClick={openSignup}>Sign up</LinkText>
          </BottomText>
        </DialogContent>
      </Dialog>

      <Dialog open={signupOpen} onClose={closeAll} maxWidth="sm" fullWidth>
        <DialogContent sx={{ borderRadius: "16px" }}>
          <CloseButton onClick={closeAll} />

          <Typography variant="h5" fontWeight="bold" textAlign="center" mb={3}>
            Create Your Account
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField fullWidth placeholder="First Name" />
            <TextField fullWidth placeholder="Last Name" />
          </Box>

          <TextField
            fullWidth
            placeholder="Email Address"
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            type="password"
            placeholder="Password"
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            type="password"
            placeholder="Confirm Password"
            sx={{ mt: 2 }}
          />

          <PrimaryButton>Sign up</PrimaryButton>

          <BottomText>
            Already have an account?{" "}
            <LinkText onClick={openLogin}>Sign in</LinkText>
          </BottomText>
        </DialogContent>
      </Dialog>
    </>
  );
};

const menuBtn = {
  color: "#000",
  textTransform: "none",
  fontWeight: 500,
};

const Label = ({ children }) => (
  <Typography fontSize="14px" mb={0.5}>
    {children}
  </Typography>
);

const LinkText = ({ children, onClick }) => (
  <span
    onClick={onClick}
    style={{ color: "#4F46E5", cursor: "pointer" }}
  >
    {children}
  </span>
);

const PrimaryButton = ({ children }) => (
  <Button
    fullWidth
    sx={{
      mt: 3,
      backgroundColor: "#4F46E5",
      color: "#fff",
      py: 1.2,
      borderRadius: "10px",
      textTransform: "none",
      fontWeight: 500,
      "&:hover": { backgroundColor: "#4338CA" },
    }}
  >
    {children}
  </Button>
);

const BottomText = ({ children }) => (
  <Typography textAlign="center" mt={3} fontSize="14px">
    {children}
  </Typography>
);

const CloseButton = ({ onClick }) => (
  <Box display="flex" justifyContent="flex-end">
    <IconButton onClick={onClick}>
      <CloseIcon />
    </IconButton>
  </Box>
);

export default Navbar;
