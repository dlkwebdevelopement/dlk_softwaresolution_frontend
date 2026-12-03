import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
  Dialog,
  DialogContent,
  IconButton,
  Divider,
  alpha,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ForumIcon from "@mui/icons-material/Forum";
import GroupsIcon from "@mui/icons-material/Groups";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const PRODUCTS = [
  {
    id: "nexaearn",
    name: "Nexaearn",
    tagline: "Digital Advertising & Rewards Platform",
    accent: "#16a34a",
    gradient: "linear-gradient(135deg, #064e3b 0%, #16a34a 100%)",
    icon: MonetizationOnIcon,
    cardDescription:
      "Nexaearn is a digital advertising and rewards platform that connects advertisers with users through verified campaign engagement. Advertisers can promote video and social campaigns, while users can earn Nexacoins through eligible engagement and referrals.",
    cardFeatures: [
      "Advertising campaign management",
      "Verified video engagement and reward tracking",
      "Nexacoin wallet and earning history",
      "Referral-based earning",
      "Withdrawal and payout management",
    ],
    expandedDescription:
      "Nexaearn is a full-stack digital advertising and reward-earning platform designed to connect advertisers who want verified engagement with users who can earn rewards through campaign participation. The platform supports campaign management, verified watch-time rewards, referrals, wallet balance and transaction history, and payout workflows.",
    detailTitle: "Additional Features",
    detailFeatures: [
      "User registration and login with email/password and Google OAuth",
      "Two-factor authentication and profile/security settings",
      "Advertiser campaign creation and management",
      "Watch-time-based reward tracking",
      "Nexacoin wallet and earning history",
      "Referral system",
      "UPI and bank withdrawal options",
      "Admin campaign moderation and payout review",
    ],
    buttonText: "Explore Nexaearn",
  },
  {
    id: "wabot360",
    name: "WABot360",
    tagline: "WhatsApp Web Messaging Automation",
    accent: "#0d9488",
    gradient: "linear-gradient(135deg, #134e4a 0%, #0d9488 100%)",
    icon: ForumIcon,
    cardDescription:
      "WABot360 is a WhatsApp Web messaging automation solution that helps individuals and businesses schedule messages, manage recipient lists, organize follow-up sequences, and track campaign progress directly through the browser.",
    cardFeatures: [
      "Scheduled and recurring messages",
      "Campaign and recipient management",
      "Multi-step messaging sequences",
      "Templates and contact lists",
      "Progress and delivery tracking",
    ],
    expandedDescription:
      "WABot360 is a Chrome browser extension built to automate, schedule, and manage messaging workflows on WhatsApp Web. It supports individuals, freelancers, customer support teams, and small businesses that need to organize routine communications and follow-ups. The product is designed as a browser companion, with message execution and user data handled in the browser.",
    detailTitle: "Additional Features",
    detailFeatures: [
      "Scheduled and recurring messages",
      "Mass messaging campaigns with pacing and live tracking",
      "Multi-step sequences and event/keyword-based triggers",
      "Message templates and contact lists",
      "Campaign analytics and progress tracking",
      "Chrome side panel and full dashboard",
      "Light and dark themes",
      "Subscription, payment, and support features",
    ],
    buttonText: "Explore WABot360",
  },
  {
    id: "tratime-ems",
    name: "Tratime EMS 3.0",
    tagline: "Enterprise Workforce & Productivity SaaS",
    accent: "#2563eb",
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
    icon: GroupsIcon,
    cardDescription:
      "Tratime EMS 3.0 is a workforce management platform that helps organizations manage attendance, shifts and leaves, monitor work activity, analyze productivity, and streamline employee administration through a centralized SaaS solution.",
    cardFeatures: [
      "Attendance and shift management",
      "Workforce activity monitoring",
      "Productivity analytics",
      "Employee and leave management",
      "Reports and employee self-service",
      "SaaS subscription management",
    ],
    expandedDescription:
      "Tratime EMS 3.0 is a multi-tenant enterprise Employee Monitoring, Workforce Productivity, Attendance, and Commercial SaaS Management Platform. It brings together a desktop agent, company administration portal, employee portal, and commercial management portal to support workforce operations across organizations.",
    detailTitle: "Main Capabilities",
    detailFeatures: [
      "Attendance, punch-in/punch-out, break, shift, leave, and overtime management",
      "Work activity and application usage visibility with productivity analytics",
      "Employee, department, and branch administration",
      "Timesheets, attendance reports, and payroll exports",
      "Employee self-service",
      "Desktop agent with offline data buffering and synchronization",
      "Commercial portal for subscriptions, billing, pricing, and enterprise enquiries",
    ],
    buttonText: "Explore Tratime EMS",
  },
  {
    id: "scanpdf",
    name: "ScanPDF",
    tagline: "Online PDF & File Tools",
    accent: "#e11d48",
    gradient: "linear-gradient(135deg, #881337 0%, #e11d48 100%)",
    icon: PictureAsPdfIcon,
    cardDescription:
      "ScanPDF is an online productivity platform that brings together PDF, document, image, audio, video, and digital sharing tools in one place. Convert, edit, organize, and optimize files directly through your browser with simple, task-focused tools.",
    cardFeatures: [
      "PDF and document conversion",
      "Merge, split, compress, and edit PDF files",
      "Image resizing, cropping, and format conversion",
      "Audio and video editing utilities",
      "QR code and short URL generation",
      "Browser-based file processing",
    ],
    expandedDescription:
      "ScanPDF – Online PDF & File Tools is a browser-based productivity suite designed to handle everyday document, media, and sharing workflows in one unified platform without installing heavy desktop software.",
    detailTitle: "Key Capabilities",
    detailFeatures: [
      "PDF and document conversion",
      "Merge, split, compress, and edit PDF files",
      "Image resizing, cropping, and format conversion",
      "Audio and video editing utilities",
      "QR code and short URL generation",
      "Browser-based file processing",
    ],
    externalUrl: "/scanpdf.html",
    buttonText: "Explore ScanPDF",
  },
  {
    id: "prithu",
    name: "Prithu",
    tagline: "Motivational Status & Video App",
    accent: "#7c3aed",
    gradient: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)",
    icon: PlayCircleFilledIcon,
    logo: "/images/prithulogo-vGOePwP-.png",
    cardDescription:
      "Prithu is a motivational status and video app that helps users discover and save inspiring videos and positive content to their devices. It offers a simple way to access and keep motivational content for sharing and personal inspiration.",
    cardFeatures: [
      "Motivational status and video content",
      "Inspiring and positive videos",
      "Video downloading and saving",
      "Easy access to motivational content",
    ],
    expandedDescription:
      "Prithu – Motivational Status & Video App delivers curated motivational statuses and uplifting short videos in an intuitive mobile-first experience, making it effortless to save and share positive content anytime.",
    detailTitle: "Key Features",
    detailFeatures: [
      "Motivational status and video content",
      "Inspiring and positive videos",
      "Video downloading and saving",
      "Easy access to motivational content",
    ],
    externalUrl: "/prithu.html",
    buttonText: "Explore Prithu",
  },
];

export default function OurProducts() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <Box
      id="our-products"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: "#ffffff",
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box sx={{ textAlign: "center", maxWidth: 740, mx: "auto", mb: { xs: 5, md: 7 } }}>
          <Chip
            label="INNOVATION BY DLK"
            size="small"
            sx={{
              bgcolor: "#e8f7e9",
              color: "#2e9133",
              fontWeight: 700,
              fontSize: "0.72rem",
              letterSpacing: "0.06em",
              mb: 1.5,
              border: "1px solid #c2eac4",
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#111c12",
              fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
              mb: 1.5,
              letterSpacing: "-0.02em",
            }}
          >
            Our <Box component="span" sx={{ color: "#3DB843" }}>Products</Box>
          </Typography>
          <Typography
            sx={{
              color: "#4b6350",
              fontSize: { xs: "0.95rem", md: "1.08rem" },
              lineHeight: 1.65,
            }}
          >
            Explore digital products developed by DLK Software Solutions, built to solve practical
            business needs through technology.
          </Typography>
        </Box>

        {/* Product Cards Grid */}
        <Grid container spacing={3.5} justifyContent="center">
          {PRODUCTS.map((product) => {
            const IconComp = product.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={product.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: "24px",
                    border: "1px solid rgba(61, 184, 67, 0.16)",
                    bgcolor: "#ffffff",
                    overflow: "hidden",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: "0 8px 24px rgba(17, 28, 18, 0.04)",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 40px rgba(61, 184, 67, 0.14)",
                      borderColor: alpha(product.accent, 0.45),
                    },
                  }}
                >
                  {/* Visual Product Header */}
                  <Box
                    sx={{
                      background: product.gradient,
                      p: 3,
                      color: "#fff",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      minHeight: 112,
                    }}
                  >
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "16px",
                        bgcolor: "rgba(255,255,255,0.16)",
                        backdropFilter: "blur(8px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        border: "1px solid rgba(255,255,255,0.25)",
                      }}
                    >
                      {product.logo ? (
                        <Box
                          component="img"
                          src={product.logo}
                          alt={product.name}
                          sx={{ width: 38, height: 38, objectFit: "contain", borderRadius: "8px" }}
                        />
                      ) : (
                        <IconComp sx={{ fontSize: 30, color: "#fff" }} />
                      )}
                    </Box>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: "#fff", lineHeight: 1.2 }}>
                        {product.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: "rgba(255,255,255,0.85)", fontWeight: 500, fontSize: "0.78rem" }}
                      >
                        {product.tagline}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Card Content */}
                  <CardContent
                    sx={{
                      p: 3,
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#334155",
                        fontSize: "0.92rem",
                        lineHeight: 1.65,
                        mb: 2.5,
                      }}
                    >
                      {product.cardDescription}
                    </Typography>

                    <Typography
                      variant="overline"
                      sx={{
                        color: "#2e9133",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        mb: 1,
                        display: "block",
                      }}
                    >
                      Key Highlights
                    </Typography>

                    <Stack spacing={1} sx={{ mb: 3, flex: 1 }}>
                      {product.cardFeatures.map((feat, idx) => (
                        <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                          <CheckCircleIcon
                            sx={{ fontSize: 17, color: "#3DB843", mt: "2px", flexShrink: 0 }}
                          />
                          <Typography sx={{ fontSize: "0.86rem", color: "#1e293b", fontWeight: 500 }}>
                            {feat}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    <Button
                      fullWidth
                      variant="contained"
                      endIcon={<ArrowForwardIcon />}
                      onClick={() => setSelectedProduct(product)}
                      sx={{
                        mt: "auto",
                        borderRadius: "14px",
                        py: 1.25,
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        textTransform: "none",
                        bgcolor: "#3DB843",
                        color: "#fff",
                        boxShadow: "0 6px 18px rgba(61, 184, 67, 0.28)",
                        "&:hover": {
                          bgcolor: "#2e9133",
                          boxShadow: "0 8px 22px rgba(61, 184, 67, 0.38)",
                        },
                      }}
                    >
                      {product.buttonText}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Product Detail Dialog */}
      <Dialog
        open={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "24px",
            overflow: "hidden",
          },
        }}
      >
        {selectedProduct && (
          <DialogContent sx={{ p: 0 }}>
            <Box
              sx={{
                background: selectedProduct.gradient,
                p: { xs: 3, md: 4 },
                color: "#fff",
                position: "relative",
              }}
            >
              <IconButton
                onClick={() => setSelectedProduct(null)}
                sx={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  color: "#fff",
                  bgcolor: "rgba(255,255,255,0.15)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.28)" },
                }}
              >
                <CloseIcon />
              </IconButton>

              <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.85)", fontWeight: 700 }}>
                DLK PRODUCT DETAILS
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff", mt: 0.5 }}>
                {selectedProduct.name}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.9)", fontWeight: 500, mt: 0.5 }}>
                {selectedProduct.tagline}
              </Typography>
            </Box>

            <Box sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: "#111c12", mb: 1.5 }}
              >
                Overview
              </Typography>
              <Typography
                sx={{
                  color: "#334155",
                  fontSize: "0.98rem",
                  lineHeight: 1.75,
                  mb: 3,
                }}
              >
                {selectedProduct.expandedDescription}
              </Typography>

              <Divider sx={{ my: 2.5 }} />

              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: "#111c12", mb: 2 }}
              >
                {selectedProduct.detailTitle}
              </Typography>

              <Grid container spacing={1.5} sx={{ mb: 3 }}>
                {selectedProduct.detailFeatures.map((item, idx) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.2,
                        p: 1.5,
                        borderRadius: "12px",
                        bgcolor: "#f7fdf7",
                        border: "1px solid #e2f3e3",
                        height: "100%",
                      }}
                    >
                      <CheckCircleIcon sx={{ fontSize: 18, color: "#3DB843", mt: "2px", flexShrink: 0 }} />
                      <Typography sx={{ fontSize: "0.88rem", color: "#1e293b", fontWeight: 500 }}>
                        {item}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5, flexWrap: "wrap" }}>
                {selectedProduct.externalUrl && (
                  <Button
                    variant="outlined"
                    endIcon={<OpenInNewIcon />}
                    onClick={() => window.open(selectedProduct.externalUrl, "_blank")}
                    sx={{
                      borderRadius: "12px",
                      borderColor: "#3DB843",
                      color: "#2e9133",
                      fontWeight: 700,
                      textTransform: "none",
                      px: 2.5,
                    }}
                  >
                    Open Product Page
                  </Button>
                )}
                <Button
                  variant="contained"
                  onClick={() => setSelectedProduct(null)}
                  sx={{
                    borderRadius: "12px",
                    bgcolor: "#3DB843",
                    color: "#fff",
                    fontWeight: 700,
                    textTransform: "none",
                    px: 3,
                    "&:hover": { bgcolor: "#2e9133" },
                  }}
                >
                  Close
                </Button>
              </Box>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
