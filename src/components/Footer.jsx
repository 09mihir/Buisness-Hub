import React from "react";
import {
    Box,
    Container,
    Grid,
    Typography,
    Link,
    TextField,
    Button,
    IconButton,
} from "@mui/material";
import { Link as RouterLink } from 'react-router-dom';
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InsertLinkIcon from "@mui/icons-material/InsertLink";


const Footer = () => {
    return (
        <Box sx={{ backgroundColor: "#fff", py: 8, borderTop: "1px solid #E5E7EB" }}>
            <Container maxWidth="xl">
                <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "#000" }}>
                            Mihir Patel
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#6B7280", mb: 3, maxWidth: "250px", lineHeight: 1.6 }}>
                            Simple innate summer fat appear basket his desire joy.
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1 }}>
                            <IconButton size="small" sx={{ color: "#4F46E5" }}>
                                <LinkedInIcon />
                            </IconButton>
                            <IconButton size="small" sx={{ color: "#4F46E5" }}>
                                <FacebookIcon />
                            </IconButton>
                            <IconButton size="small" sx={{ color: "#4F46E5" }}>
                                <TwitterIcon />
                            </IconButton>
                            <IconButton size="small" sx={{ color: "#4F46E5" }}>
                                <InsertLinkIcon />
                            </IconButton>
                        </Box>
                    </Grid>

                    <Grid item xs={6} md={2}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: "#181433", fontSize: "18px" }}>
                            Company
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Link component={RouterLink} to="/about" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                About Us
                            </Link>
                            <Link component={RouterLink} to="/careers" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Careers
                            </Link>
                            <Link component={RouterLink} to="/blog" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Blog
                            </Link>
                            <Link component={RouterLink} to="/pricing" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Pricing
                            </Link>
                        </Box>
                    </Grid>

                    <Grid item xs={6} md={2}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: "#181433", fontSize: "18px" }}>
                            Resources
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Link component={RouterLink} to="/templates" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Templates
                            </Link>
                            <Link component={RouterLink} to="/tutorials" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Tutorials
                            </Link>
                            <Link component={RouterLink} to="/free-resources" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Free resources
                            </Link>
                            <Link component={RouterLink} to="/contract-templates" underline="none" sx={{ color: "#181433", fontSize: "14px", fontWeight: 500 }}>
                                Contract templates
                            </Link>
                        </Box>
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: "#181433", fontSize: "18px" }}>
                            Join Our Newsletter
                        </Typography>
                        <Box sx={{ display: "flex", mb: 2 }}>
                            <TextField
                                placeholder="Your email address"
                                variant="outlined"
                                size="small"
                                fullWidth
                                sx={{
                                    backgroundColor: "#F9FAFB",
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "4px 0 0 4px",
                                        "& fieldset": { border: "none" },
                                    },
                                    input: { fontSize: "14px", color: "#9CA3AF" },
                                }}
                            />
                            <Button
                                variant="contained"
                                disableElevation
                                sx={{
                                    backgroundColor: "#00E5FF",
                                    color: "#fff",
                                    borderRadius: "0 4px 4px 0",
                                    textTransform: "none",
                                    fontWeight: 600,
                                    px: 3,
                                    "&:hover": {
                                        backgroundColor: "#00B8D4",
                                    },
                                }}
                            >
                                Subscribe
                            </Button>
                        </Box>
                        <Typography variant="caption" sx={{ color: "#9CA3AF", lineHeight: 1.5, display: "block" }}>
                            * Will send you weekly updates for your better finance management.
                        </Typography>
                    </Grid>
                </Grid>

                <Box
                    sx={{
                        textAlign: "center",
                        mt: 8,
                        pt: 4,
                        borderTop: "1px solid #E5E7EB",
                    }}
                >
                    <Typography variant="body2" sx={{ color: "#181433", fontSize: "14px" }}>
                        Copyright @ BusinessHub 2022. All Rights Reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
