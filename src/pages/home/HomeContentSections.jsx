import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Paper,
  Chip,
  Stack,
  alpha,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CodeIcon from "@mui/icons-material/Code";
import PsychologyIcon from "@mui/icons-material/Psychology";
import LayersIcon from "@mui/icons-material/Layers";
import CloudQueueIcon from "@mui/icons-material/CloudQueue";
import InsightsIcon from "@mui/icons-material/Insights";
import BugReportIcon from "@mui/icons-material/BugReport";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import TerminalIcon from "@mui/icons-material/Terminal";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import VerifiedIcon from "@mui/icons-material/Verified";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import FlagIcon from "@mui/icons-material/Flag";
import { useNavigate } from "react-router-dom";

const scrollToElement = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

// 1. HERO INTRO SECTION
export function HeroIntroSection() {
  return (
    <Box
      sx={{
        py: { xs: 5, md: 7 },
        background: "linear-gradient(180deg, #ffffff 0%, #f4fbf5 100%)",
        borderBottom: "1px solid rgba(61, 184, 67, 0.12)",
      }}
    >
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Chip
          label="PRACTICAL TECH TRAINING"
          size="small"
          sx={{
            bgcolor: "#e8f7e9",
            color: "#2e9133",
            fontWeight: 700,
            fontSize: "0.72rem",
            letterSpacing: "0.08em",
            mb: 2,
            border: "1px solid #c2eac4",
          }}
        />
        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            color: "#111c12",
            fontSize: "clamp(2rem, 4.5vw, 3.3rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            mb: 2,
          }}
        >
          Learn. Build.{" "}
          <Box component="span" sx={{ color: "#3DB843" }}>
            Become a Developer.
          </Box>
        </Typography>
        <Typography
          sx={{
            color: "#4b6350",
            fontSize: { xs: "1rem", md: "1.15rem" },
            lineHeight: 1.7,
            maxWidth: 720,
            mx: "auto",
            mb: 3.5,
          }}
        >
          Develop practical technology skills through hands-on training, real-world problem
          solving, and project-based learning.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => scrollToElement("homepage-courses")}
            sx={{
              bgcolor: "#3DB843",
              color: "#fff",
              fontWeight: 700,
              px: 3.5,
              py: 1.4,
              borderRadius: "50px",
              textTransform: "none",
              fontSize: "0.98rem",
              boxShadow: "0 8px 22px rgba(61, 184, 67, 0.3)",
              "&:hover": { bgcolor: "#2e9133" },
            }}
          >
            Explore Courses
          </Button>
          <Button
            variant="outlined"
            size="large"
            endIcon={<RocketLaunchIcon />}
            onClick={() => scrollToElement("quick-enquiry")}
            sx={{
              borderColor: "#3DB843",
              color: "#2e9133",
              fontWeight: 700,
              px: 3.5,
              py: 1.4,
              borderRadius: "50px",
              textTransform: "none",
              fontSize: "0.98rem",
              borderWidth: "1.5px",
              "&:hover": { borderWidth: "1.5px", bgcolor: "rgba(61, 184, 67, 0.08)" },
            }}
          >
            Get Started
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}

// 2. ABOUT DLK SOFTWARE SOLUTIONS + OUR MISSION
export function AboutAndMissionSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: "#ffffff" }}>
      <Container maxWidth="xl">
        <Grid container spacing={4} alignItems="stretch">
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3.5, md: 5 },
                height: "100%",
                borderRadius: "24px",
                bgcolor: "#f7fdf7",
                border: "1px solid #d4ead5",
              }}
            >
              <Chip
                label="ABOUT US"
                size="small"
                sx={{
                  bgcolor: "#e8f7e9",
                  color: "#2e9133",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  mb: 1.5,
                }}
              />
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: "#111c12",
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  mb: 2,
                }}
              >
                About <Box component="span" sx={{ color: "#3DB843" }}>DLK Software Solutions</Box>
              </Typography>
              <Typography
                sx={{
                  color: "#334155",
                  fontSize: { xs: "0.98rem", md: "1.06rem" },
                  lineHeight: 1.8,
                }}
              >
                DLK Software Solutions is a technology-driven company offering professional
                training and practical learning in today’s in-demand technologies. Our learning
                approach goes beyond theory, helping learners apply their knowledge, solve
                real-world problems, and develop software with confidence.
              </Typography>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3.5, md: 5 },
                height: "100%",
                borderRadius: "24px",
                background: "linear-gradient(135deg, #022c22 0%, #064e3b 55%, #047857 100%)",
                color: "#ffffff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: "14px",
                  bgcolor: "rgba(255,255,255,0.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2,
                }}
              >
                <FlagIcon sx={{ color: "#6ee7b7", fontSize: 28 }} />
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: "#ffffff",
                  fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
                  mb: 1.5,
                }}
              >
                Our Mission
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255, 255, 255, 0.9)",
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                  lineHeight: 1.75,
                }}
              >
                To make technology learning practical, accessible, and meaningful, helping learners
                build the skills and confidence to grow in the technology industry.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// 3. COURSES HOMEPAGE SECTION
const FEATURED_COURSES = [
  { name: "Python Programming", icon: CodeIcon, desc: "Core syntax, automation, scripting, and problem-solving." },
  { name: "Artificial Intelligence & Machine Learning", icon: PsychologyIcon, desc: "Models, data pipelines, and intelligent applications." },
  { name: "Full Stack Development", icon: LayersIcon, desc: "Modern frontend, backend APIs, and database architecture." },
  { name: "Cloud Computing", icon: CloudQueueIcon, desc: "Cloud infrastructure, deployment, and scalable hosting." },
  { name: "Data Science & Analytics", icon: InsightsIcon, desc: "Data analysis, visualization, and actionable insights." },
  { name: "Software Testing", icon: BugReportIcon, desc: "Manual & automated testing for reliable software quality." },
];

export function FeaturedCoursesSection() {
  const navigate = useNavigate();

  return (
    <Box id="homepage-courses" sx={{ py: { xs: 6, md: 8 }, bgcolor: "#f8faf7" }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto", mb: 5 }}>
          <Chip
            label="IN-DEMAND TRACKS"
            size="small"
            sx={{
              bgcolor: "#e8f7e9",
              color: "#2e9133",
              fontWeight: 700,
              fontSize: "0.72rem",
              mb: 1.5,
              border: "1px solid #c2eac4",
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#111c12",
              fontSize: "clamp(1.8rem, 3.8vw, 2.6rem)",
              mb: 1,
            }}
          >
            Our <Box component="span" sx={{ color: "#3DB843" }}>Courses</Box>
          </Typography>
          <Typography sx={{ color: "#4b6350", fontSize: "1rem" }}>
            Structured training programs designed around real-world software engineering skills.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {FEATURED_COURSES.map((course, idx) => {
            const IconComp = course.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
                <Paper
                  elevation={0}
                  onClick={() => scrollToElement("explore-categories")}
                  sx={{
                    p: 3,
                    height: "100%",
                    borderRadius: "20px",
                    bgcolor: "#ffffff",
                    border: "1px solid rgba(61, 184, 67, 0.15)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 14px 30px rgba(61, 184, 67, 0.12)",
                      borderColor: "#3DB843",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "14px",
                      bgcolor: "#e8f7e9",
                      color: "#2e9133",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComp sx={{ fontSize: 26 }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#111c12", fontSize: "1.05rem", mb: 0.5 }}>
                      {course.name}
                    </Typography>
                    <Typography sx={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.55 }}>
                      {course.desc}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate("/internship")}
            sx={{
              borderRadius: "50px",
              borderColor: "#3DB843",
              color: "#2e9133",
              fontWeight: 700,
              px: 3.5,
              py: 1.1,
              textTransform: "none",
              "&:hover": { bgcolor: alpha("#3DB843", 0.08), borderColor: "#2e9133" },
            }}
          >
            Explore Internships & Programs
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

// 4. OUR LEARNING APPROACH
const LEARNING_APPROACH = [
  { title: "Clear and structured explanations", icon: MenuBookIcon },
  { title: "Hands-on coding and practical exercises", icon: TerminalIcon },
  { title: "Real-world problem solving", icon: LightbulbIcon },
  { title: "Project-based learning", icon: BuildCircleIcon },
  { title: "Trainer guidance and support", icon: SupportAgentIcon },
  { title: "Career preparation", icon: WorkOutlineIcon },
];

export function LearningApproachSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: "#f7fdf7" }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto", mb: 5 }}>
          <Chip
            label="METHODOLOGY"
            size="small"
            sx={{
              bgcolor: "#e8f7e9",
              color: "#2e9133",
              fontWeight: 700,
              fontSize: "0.72rem",
              mb: 1.5,
              border: "1px solid #c2eac4",
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#111c12",
              fontSize: "clamp(1.8rem, 3.8vw, 2.6rem)",
            }}
          >
            Our <Box component="span" sx={{ color: "#3DB843" }}>Learning Approach</Box>
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {LEARNING_APPROACH.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: "100%",
                    borderRadius: "20px",
                    bgcolor: "#ffffff",
                    border: "1px solid #d4ead5",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      borderColor: "#3DB843",
                      boxShadow: "0 10px 25px rgba(61, 184, 67, 0.1)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: "12px",
                      bgcolor: "#3DB843",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComp sx={{ fontSize: 24 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 700, color: "#111c12", fontSize: "1rem" }}>
                    {item.title}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}

// 5. WHY CHOOSE DLK SOFTWARE SOLUTIONS
const WHY_CHOOSE = [
  { title: "Industry-relevant skills", icon: VerifiedIcon },
  { title: "Practical learning experience", icon: LaptopMacIcon },
  { title: "Expert guidance", icon: WorkspacePremiumIcon },
  { title: "Career-oriented training", icon: TrendingUpIcon },
  { title: "Project experience", icon: BuildCircleIcon },
  { title: "Continuous learning", icon: AutoAwesomeIcon },
];

export function WhyChooseSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: "#f8faf7" }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 5 }}>
          <Chip
            label="OUR ADVANTAGE"
            size="small"
            sx={{
              bgcolor: "#e8f7e9",
              color: "#2e9133",
              fontWeight: 700,
              fontSize: "0.72rem",
              mb: 1.5,
              border: "1px solid #c2eac4",
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#111c12",
              fontSize: "clamp(1.8rem, 3.8vw, 2.6rem)",
            }}
          >
            Why Choose{" "}
            <Box component="span" sx={{ color: "#3DB843" }}>
              DLK Software Solutions
            </Box>
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {WHY_CHOOSE.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: "100%",
                    borderRadius: "20px",
                    bgcolor: "#ffffff",
                    border: "1px solid rgba(61, 184, 67, 0.16)",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      borderColor: "#3DB843",
                      boxShadow: "0 12px 26px rgba(61, 184, 67, 0.12)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: "12px",
                      bgcolor: "#e8f7e9",
                      color: "#2e9133",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComp sx={{ fontSize: 25 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 700, color: "#111c12", fontSize: "1rem" }}>
                    {item.title}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}

// 6. CALL TO ACTION SECTION
export function CallToActionSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: "#ffffff" }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: "28px",
            background: "linear-gradient(135deg, #064e3b 0%, #15803d 55%, #3DB843 100%)",
            color: "#ffffff",
            textAlign: "center",
            boxShadow: "0 20px 45px rgba(22, 163, 74, 0.22)",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#ffffff",
              fontSize: "clamp(1.7rem, 3.6vw, 2.5rem)",
              mb: 1.5,
            }}
          >
            Start Your Journey in Technology Today.
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.92)",
              fontSize: { xs: "1rem", md: "1.12rem" },
              mb: 3.5,
              maxWidth: 600,
              mx: "auto",
            }}
          >
            Build your skills with practical training and project-based learning.
          </Typography>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => scrollToElement("quick-enquiry")}
            sx={{
              bgcolor: "#ffffff",
              color: "#15803d",
              fontWeight: 800,
              px: 4,
              py: 1.4,
              borderRadius: "50px",
              textTransform: "none",
              fontSize: "1rem",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              "&:hover": {
                bgcolor: "#f0fdf4",
                transform: "translateY(-2px)",
              },
            }}
          >
            Get Started
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
