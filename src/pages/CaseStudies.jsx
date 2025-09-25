import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
} from "@mui/material";
import { useState } from "react";
import oilgas from "../assets/images/Case Studies/oilgas.jpg";
import cloud from "../assets/images/Case Studies/cloud.jpg";
import datacenter from "../assets/images/Case Studies/datacenter.jpg";
import { useNavigate } from "react-router-dom";
export const studies = [
    {
  title: "BIM Implementation for Oil & Gas",
  category: "Engineering",
  img: oilgas,
  desc: "Improved design efficiency with full BIM modeling and clash detection.",
  detailedDesc: "Our team implemented full-scale Building Information Modeling (BIM) for a large Oil & Gas project, covering process plants and structural facilities. The adoption of BIM enabled faster design iterations, improved accuracy, and minimized rework.",
  keyPoints: [
    "Developed 3D BIM models for piping, structural, and mechanical systems.",
    "Clash detection across disciplines to eliminate on-site conflicts.",
    "Generated detailed fabrication and construction drawings.",
    "Integrated BIM with scheduling (4D) and cost analysis (5D).",
    "Improved coordination between EPC contractors and stakeholders.",
    "Result: 25% reduction in design errors and significant cost savings.",
  ],
},

   {
  title: "Cloud Migration for Manufacturing",
  category: "Cloud",
  img: cloud,
  desc: "Seamless migration of on-premise servers to secure cloud infrastructure.",
  detailedDesc: "We enabled a global manufacturing company to modernize its IT by migrating legacy applications and on-premises servers to the cloud. The solution improved scalability, security, and operational resilience.",
  keyPoints: [
    "Assessed existing IT infrastructure and identified workloads for migration.",
    "Implemented hybrid cloud architecture using AWS/Azure.",
    "Migrated databases, ERP systems, and file servers with minimal downtime.",
    "Strengthened security with IAM, firewalls, and encryption policies.",
    "Established disaster recovery and backup on the cloud.",
    "Result: 40% reduction in IT costs and improved business agility.",
  ],
},

   {
  title: "Data Center Setup for Pharma",
  category: "IT Services",
  img: datacenter,
  desc: "Implemented high-availability data center with advanced security features.",
  detailedDesc: "We designed and deployed a robust data center for a leading pharmaceutical company, ensuring 24/7 availability, regulatory compliance, and secure data handling for critical operations.",
  keyPoints: [
    "Designed Tier III compliant high-availability data center.",
    "Implemented advanced physical and cybersecurity controls.",
    "Redundant power supply, cooling systems, and disaster recovery planning.",
    "Virtualization and server consolidation for optimized performance.",
    "Compliance with pharma regulatory standards (FDA, GMP).",
    "Result: 99.99% uptime and improved reliability for critical applications.",
  ],
}

  ];
export default function CaseStudies() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Engineering", "IT Services", "Cloud"];
  

  const filteredStudies =
    filter === "All" ? studies : studies.filter((s) => s.category === filter);

  return (
    <Box sx={{ bgcolor: "#f8fafc", py: 8 }}>
      <Container>
        {/* Page Header */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" gutterBottom>
            Case Studies
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Real-world examples of how PTS delivers excellence in Engineering &
            IT Solutions.
          </Typography>
        </Box>

        {/* Filter Chips */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 4, gap: 1 }}>
          {categories.map((cat, index) => (
            <Chip
              key={index}
              label={cat}
              color={filter === cat ? "primary" : "default"}
              onClick={() => setFilter(cat)}
              clickable
            />
          ))}
        </Box>

        {/* Case Study Grid */}
        <Grid container spacing={2}>
          {filteredStudies.map((study, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={index}
              sx={{
                borderRadius: 2,
                p: 1,
              }}
            >
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",

                  borderRadius: 2,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                  transition: "all 0.35s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
                  },
                }}
                  onClick={() => navigate(`/case-study/${index}`)}
              >
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={study.img}
                    alt={study.title}
                    sx={{
                      objectFit: "cover",
                      p: 2,
                    }}
                  />
                </Box>
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      mb: 1,
                      color: "black",
                      textAlign: "center",
                      lineHeight: "1.5rem",
                      minHeight: "3rem",
                    }}
                  >
                    {study.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "black",
                      textAlign: "start",
                      lineHeight: "1.5rem", // line height
                      minHeight: "3rem",
                      maxWidth: "300px",
                    }}
                  >
                    {study.desc}
                  </Typography>
                </CardContent>
                {/* <Box sx={{ p: 2, textAlign: "center" }}>
                  <Button variant="outlined">Read More</Button>
                </Box> */}
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
