import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import { Divider } from "@mui/material";
import escs from "../assets/images/Engineering/escs.jpg";
import hvac from "../assets/images/Engineering/hvac.jpeg";
import drafting from "../assets/images/Engineering/drafting.jpg";
import bim from "../assets/images/Engineering/bmi.jpg";

import Plumbing from "../assets/images/Engineering/Plumbing.jpeg";

import { useNavigate } from "react-router-dom";
 export const services = [
    {
      title: "Civil & Structural Engineering",
          text: "We provide end-to-end solutions for civil, architectural, and structural steel projects. ",
        desc:" Our expertise covers planning, design, analysis, and execution of residential, commercial, and industrial structures.With a focus on safety, sustainability, and innovation, we ensure that every project meets global quality standards and client expectations. Our services include structural design, load analysis, seismic design, steel detailing, RCC structures, and construction management.",

      img: escs,
       points: [
      "Architectural & Civil Design – master planning, layouts, and detailing.",
      "Structural Engineering – RCC & steel structures, bridges, industrial sheds.",
      "Construction Support – project supervision, site coordination, QA/QC.",
      "Advanced Analysis – seismic, wind load, and finite element analysis (FEA).",
      "Sustainability – green building practices and energy-efficient designs.",
    ],
    },
   {
  title: "HVAC & MEP",
  text: "Design and implementation of HVAC and MEP systems for all building types.",
  img: hvac,
  desc: "Comprehensive HVAC (Heating, Ventilation, and Air Conditioning) and MEP (Mechanical, Electrical, Plumbing) solutions that ensure efficient building performance, occupant comfort, and sustainability across residential, commercial, and industrial projects.",
  points: [
    "HVAC System Design – heating/cooling load calculations, ducting layouts, chilled water & VRF systems.",
    "Mechanical Services – equipment sizing, fire-fighting systems, elevators, and escalators support.",
    "Electrical Engineering – power distribution, lighting design, earthing, and renewable energy integration.",
    "Plumbing & Drainage – water supply, sewage, stormwater, and rainwater harvesting systems.",
    "Sustainability – energy-efficient systems, green building compliance, and IoT-enabled monitoring.",
  ],
},

   {
  title: "Drafting & Detailing",
  text: "Accurate drafting and detailing for precise execution and compliance. ",
  img: drafting,
  desc: "Basic & Detailed Engineering Services. This covers all disciplines of engineering design.Professional drafting and detailing services that ensure accuracy, clarity, and compliance with industry standards. Our team delivers basic and detailed engineering drawings across multiple disciplines, enabling smooth execution, reduced errors, and efficient project delivery.",
  points: [
    "2D & 3D Drafting – architectural layouts, floor plans, elevations, and sections.",
    "Structural Detailing – RCC & steel reinforcement drawings, fabrication drawings, and shop details.",
    "MEP Drafting – HVAC ducting, piping layouts, electrical schematics, and plumbing systems.",
    "Basic Engineering – concept drawings, preliminary layouts, and feasibility support.",
    "Detailed Engineering – construction-ready drawings with codes & standards compliance.",
    "BIM Integration – coordination drawings, clash detection, and model-based detailing.",
    "As-Built Drawings – accurate documentation of completed projects for future reference.",
  ],
},

    {
  title: "BIM Modeling & Coordination",
  text: "3D BIM modeling, clash detection, and multi-discipline coordination for seamless delivery.",
  img: bim,
  desc: "We provide advanced Building Information Modeling (BIM) services to streamline design, construction, and facility management. Our BIM solutions enable clash-free coordination, accurate quantity take-offs, and improved collaboration among stakeholders.",
  points: [
    "3D BIM modeling for architectural, structural, and MEP systems.",
    "Clash detection & resolution to prevent costly rework.",
    "Coordination among multiple disciplines for seamless integration.",
    "4D (time) and 5D (cost) BIM for project planning & monitoring.",
    "Construction documentation and shop drawings extraction.",
    "Facility management & lifecycle support through BIM data.",
  ],
},


   {
  title: "Plumbing & Fire Protection",
  text: "Water supply, drainage, fire suppression designs adhering to international codes.",
  img: Plumbing,
  desc: "We deliver safe, efficient, and code-compliant plumbing and fire protection system designs for residential, commercial, and industrial projects. Our solutions ensure reliable water distribution, drainage, and fire safety.",
  points: [
    "Water supply and distribution system design.",
    "Drainage and sewage network planning.",
    "Fire hydrant & sprinkler system design per NFPA standards.",
    "Pump sizing, piping layouts, and equipment specifications.",
    "Stormwater management & rainwater harvesting systems.",
    "Sustainable and green plumbing solutions.",
    "Code compliance with international standards (NFPA, IPC, IS codes).",
  ],
},

   {
  title: "Project Management & QA/QC",
  text: "End-to-end project controls, documentation, and quality assurance for on-time delivery.",
  img: escs,
  desc: "Our project management and QA/QC services ensure timely, cost-effective, and quality-driven project execution. We provide monitoring, control, and documentation that align with global best practices.",
  points: [
    "Project scheduling and resource allocation (using tools like MS Project/Primavera).",
    "Cost control, budgeting, and earned value analysis.",
    "Risk management and mitigation planning.",
    "Documentation control and reporting systems.",
    "Quality Assurance (QA) – processes, standards, and audits.",
    "Quality Control (QC) – inspections, testing, and compliance checks.",
    "On-time delivery through continuous monitoring and stakeholder coordination.",
  ],
}

  ];
export default function EngineeringServices() {
  const navigate = useNavigate();
 

  return (
    <Box sx={{ bgcolor: "#f8fafc", py: 8 }}>
      <Container>
        {/* Page Header */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Engineering Services
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: "700px", mx: "auto" }}
          >
            Innovative, reliable, and cost-effective engineering solutions
            tailored for your needs.
          </Typography>
        </Box>

        {/* Services Grid */}
        <Grid container spacing={1}>
          {services.map((service, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={index}
              sx={{
                borderRadius: 2,
                p: 1,
              }} //
            >
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",

                  borderRadius: 3,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                  transition: "all 0.35s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
                  },
                }}
                  onClick={() => navigate(`/service/${index}`)}
              >
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="250"
                    image={service.img}
                    alt={service.title}
                    sx={{
                      objectFit: "cover",

                      p: 3,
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
                    {service.title}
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
                    {service.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Additional Info */}
        <Box mt={8} textAlign="center">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Our Expertise
          </Typography>
          <Divider
  sx={{
    borderBottomWidth: 3,
    borderColor: "#000",  
    width: "100%",        
    my: 4,                
  }}
/>
          <Typography
           sx={{fontSize:"20px"}}
          >
            We combine advanced technologies, global standards, and expert
            engineering teams to deliver top-notch solutions in civil,
            mechanical, and electrical domains. From design to implementation,
            PTS ensures efficiency, precision, and excellence in every project.
            The services also cover items like Static Equipment and Heat Exchangers,
             and Hook Up Diagrams, FAT (Factory Acceptance Testing) and
              SAT (Site Acceptance Testing) Support.

          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
