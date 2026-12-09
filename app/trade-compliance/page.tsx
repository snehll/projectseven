"use client";
import {
  Container,
  Typography,
  Box,
  useMediaQuery,
  CssBaseline,
  Button,
  Link,
} from "@mui/material";
import { motion } from "framer-motion";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Image from "next/image";
import { useRouter } from "next/navigation";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#000000",
      paper: "#000000",
    },
    text: {
      primary: "#4fc", // Aegis Overseas text color
    },
  },
});

// Navbar links
const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Contact", id: "contact" },
];

export default function TradeCompliance() {
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          color: "text.primary",
          minWidth: 380,
        }}>
        {/* Navbar */}
        <AppBar
          position="sticky"
          sx={{
            bgcolor: "background.default",
            top: 0,
            zIndex: 1100, // Ensure AppBar is above starry background and content
          }}>
          <Toolbar>
            {isMobile ? (
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 50,
                  width: 40,
                  height: 40,
                  overflow: "hidden",
                }}
                width={20}
                height={20}>
                <Image
                  src={"/images/logo.png"}
                  alt={`Home image`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </Box>
            ) : (
              <>
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: 50,
                    width: 40,
                    height: 40,
                    overflow: "hidden",
                    marginRight: 2,
                  }}
                  width={30}
                  height={30}>
                  <Image
                    src={"/images/logo.png"}
                    alt={`Home image`}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </Box>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  Aegis Overseas FZ-LLC
                </Typography>
              </>
            )}
            {navLinks.map((link) => (
              <Button
                key={link.id}
                color="inherit"
                onClick={() => router.push("/")}
                sx={{ mx: isMobile ? 0 : 1, fontSize: isMobile ? 12 : 16 }}>
                {link.name}
              </Button>
            ))}
          </Toolbar>
        </AppBar>

        {/* Trade Compliance Content */}
        <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
          <Container sx={{ py: 8 }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}>
              <Typography variant="h3" align="center" gutterBottom sx={{ mb: 4, fontWeight: "bold" }}>
                Trade Compliance &amp; Export Controls
              </Typography>

              <Typography
                variant="h5"
                align="center"
                gutterBottom
                sx={{ mb: 2, color: "text.primary" }}>
                Aegis Overseas FZ-LLC
              </Typography>

              <Typography
                paragraph
                align="center"
                fontSize={14}
                sx={{ mb: 6, opacity: 0.8 }}>
                Last updated: 09.12.2026
              </Typography>

              <Box sx={{ px: isMobile ? 0 : 15 }}>
                <Typography paragraph align="justify" fontSize={15} sx={{ mb: 8, lineHeight: 1.6 }}>
                  Aegis Overseas FZ-LLC is committed to complying with applicable trade, sanctions and export control laws. Transactions are subject to appropriate review of counterparties, product classification, destination, end user and intended end use, where applicable. We do not undertake prohibited transactions or facilitate circumvention of applicable restrictions. We may decline or suspend transactions where legal requirements cannot be satisfied.
                </Typography>
              </Box>
            </motion.div>
          </Container>
        </Box>

        {/* Footer */}
        <Box sx={{ bgcolor: "background.default", p: 4, textAlign: "center", borderTop: "1px solid rgba(79, 255, 204, 0.1)" }}>
          <Typography variant="body2" sx={{ color: "text.primary", opacity: 0.8 }}>
            © {new Date().getFullYear()} Aegis Overseas FZ-LLC. All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            <Link href="/terms-and-conditions" sx={{ color: "#4fc", mx: 1 }}>
              Privacy Policy
            </Link>
            |
            <Link href="/user-agreement" sx={{ color: "#4fc", mx: 1 }}>
              Terms of Use
            </Link>
            |
            <Link href="/trade-compliance" sx={{ color: "#4fc", mx: 1 }}>
              Trade Compliance &amp; Export Controls
            </Link>
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
