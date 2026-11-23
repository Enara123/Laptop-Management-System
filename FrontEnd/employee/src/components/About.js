import React from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from "@mui/material";

const TEAM_MEMBERS = [
  {
    name: "S.N. Ockersz",
    id: "COHDSE22.2F-27",
    role: "Backend Lead & Laptop Tracker",
    bio: "Built the Laptop Tracker microservice and oversaw the overall Spring Boot backend architecture.",
    color: "#0d9488",
  },
  {
    name: "K.G.D.S. Hansaka",
    id: "COHDSE22.2F-13",
    role: "Frontend Developer",
    bio: "Developed the React.js user interface and interactive inventory workflows.",
    color: "#0284c7",
  },
  {
    name: "S.S. Wimalasiri",
    id: "COHDSE22.2F-24",
    role: "Issuance Microservice",
    bio: "Designed and implemented the Laptop Issuance & Returns Spring Boot microservice.",
    color: "#7c3aed",
  },
  {
    name: "W.M.T.D. Udangawe",
    id: "COHDSE22.2F-21",
    role: "Sign-In Microservice",
    bio: "Built the Employee Registration & Authentication microservice.",
    color: "#d97706",
  },
  {
    name: "S.E. Koperahewa",
    id: "COHDSE22.2F-11",
    role: "Frontend Developer",
    bio: "Contributed to the React.js UI components and responsive layouts.",
    color: "#e11d48",
  },
];

export default function About() {
  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "calc(100vh - 64px)", py: 5 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4, textAlign: "center" }}>
          <Chip
            label="Enterprise Application Development"
            sx={{ bgcolor: "#f0fdfa", color: "#0f766e", fontWeight: 700, mb: 1.5 }}
          />
          <Typography variant="h4" fontWeight={800} color="#0f172a" gutterBottom>
            Meet the Project Team
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Contributors behind the University Laptop Tracking System microservices platform.
          </Typography>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {TEAM_MEMBERS.map((member) => (
            <Grid item xs={12} sm={6} md={4} key={member.id}>
              <Card
                elevation={2}
                sx={{
                  borderRadius: 3,
                  height: "100%",
                  borderTop: `4px solid ${member.color}`,
                }}
              >
                <CardContent sx={{ p: 3, textAlign: "center" }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      mx: "auto",
                      mb: 2,
                      bgcolor: member.color,
                      fontWeight: 800,
                      fontSize: "1.2rem",
                    }}
                  >
                    {member.name.charAt(0)}
                  </Avatar>
                  <Typography variant="h6" fontWeight={800} color="#0f172a">
                    {member.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ fontFamily: "monospace", color: "#64748b", display: "block", mb: 1.5 }}
                  >
                    {member.id}
                  </Typography>
                  <Chip
                    label={member.role}
                    size="small"
                    sx={{ mb: 2, fontWeight: 700, bgcolor: "#f8fafc" }}
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {member.bio}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
