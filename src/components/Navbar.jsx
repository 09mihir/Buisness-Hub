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
import { useFormik } from "formik";
import * as Yup from "yup";

const loginSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Required"),
  password: Yup.string().required("Required"),
});

const signupSchema = Yup.object({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email address").required("Required"),
  password: Yup.string().min(8, "Must be at least 8 characters").required("Required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Required"),
});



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
    loginFormik.resetForm();
    signupFormik.resetForm();
  };

  const loginFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  const signupFormik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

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

      <Dialog
        open={loginOpen}
        onClose={closeAll}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "20px",
            p: 2,
          },
        }}
      >
        <DialogContent>
          <CloseButton onClick={closeAll} />

          <Typography
            variant="h5"
            fontWeight="bold"
            textAlign="center"
            mb={4}
            color="#181433"
          >
            Login Your Account
          </Typography>

          <form onSubmit={loginFormik.handleSubmit}>
            <Label>Email</Label>
            <TextField
              fullWidth
              id="email"
              name="email"
              placeholder="Enter Email"
              value={loginFormik.values.email}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
              error={loginFormik.touched.email && Boolean(loginFormik.errors.email)}
              helperText={loginFormik.touched.email && loginFormik.errors.email}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <Label>Password</Label>
            <TextField
              fullWidth
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              value={loginFormik.values.password}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
              error={loginFormik.touched.password && Boolean(loginFormik.errors.password)}
              helperText={loginFormik.touched.password && loginFormik.errors.password}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <Box textAlign="right" mt={1} mb={2}>
              <LinkText>Forgot password?</LinkText>
            </Box>

            <FormControlLabel
              control={
                <Checkbox
                  defaultChecked
                  sx={{
                    color: "#4F46E5",
                    "&.Mui-checked": { color: "#4F46E5" },
                  }}
                />
              }
              label={
                <Typography fontSize="14px" fontWeight={500} color="#181433">
                  Remember me next time
                </Typography>
              }
            />

            <PrimaryButton type="submit">Login</PrimaryButton>
          </form>

          <BottomText>
            Don’t have account? <LinkText onClick={openSignup}>Sign up</LinkText>
          </BottomText>
        </DialogContent>
      </Dialog>

      <Dialog
        open={signupOpen}
        onClose={closeAll}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "20px",
            p: 2,
          },
        }}
      >
        <DialogContent>
          <CloseButton onClick={closeAll} />

          <Typography
            variant="h5"
            fontWeight="bold"
            textAlign="center"
            mb={4}
            color="#181433"
          >
            Create Your Account
          </Typography>

          <form onSubmit={signupFormik.handleSubmit}>
            <TextField
              fullWidth
              id="fullName"
              name="fullName"
              placeholder="Full Name"
              value={signupFormik.values.fullName}
              onChange={signupFormik.handleChange}
              onBlur={signupFormik.handleBlur}
              error={signupFormik.touched.fullName && Boolean(signupFormik.errors.fullName)}
              helperText={signupFormik.touched.fullName && signupFormik.errors.fullName}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <TextField
              fullWidth
              id="email"
              name="email"
              placeholder="Email Address"
              value={signupFormik.values.email}
              onChange={signupFormik.handleChange}
              onBlur={signupFormik.handleBlur}
              error={signupFormik.touched.email && Boolean(signupFormik.errors.email)}
              helperText={signupFormik.touched.email && signupFormik.errors.email}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <TextField
              fullWidth
              id="phoneNumber"
              name="phoneNumber"
              placeholder="Phone Number"
              value={signupFormik.values.phoneNumber}
              onChange={signupFormik.handleChange}
              onBlur={signupFormik.handleBlur}
              error={signupFormik.touched.phoneNumber && Boolean(signupFormik.errors.phoneNumber)}
              helperText={signupFormik.touched.phoneNumber && signupFormik.errors.phoneNumber}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <TextField
              fullWidth
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              value={signupFormik.values.password}
              onChange={signupFormik.handleChange}
              onBlur={signupFormik.handleBlur}
              error={signupFormik.touched.password && Boolean(signupFormik.errors.password)}
              helperText={signupFormik.touched.password && signupFormik.errors.password}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <TextField
              fullWidth
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={signupFormik.values.confirmPassword}
              onChange={signupFormik.handleChange}
              onBlur={signupFormik.handleBlur}
              error={signupFormik.touched.confirmPassword && Boolean(signupFormik.errors.confirmPassword)}
              helperText={signupFormik.touched.confirmPassword && signupFormik.errors.confirmPassword}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />

            <PrimaryButton type="submit">Sign up</PrimaryButton>
          </form>

          <BottomText>
            Already have an account? <LinkText onClick={openLogin}>Sign in</LinkText>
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

const PrimaryButton = ({ children, type, onClick }) => (
  <Button
    fullWidth
    type={type}
    onClick={onClick}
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
