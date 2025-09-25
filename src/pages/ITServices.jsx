import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Divider,
} from "@mui/material";
import cloud from "../assets/images/IT/cloud.jpg";
import managedServices from "../assets/images/IT/managed services.jpg";
import network from "../assets/images/IT/network.jpg";
import { useNavigate } from "react-router-dom";
export const services = [
   {
  title: "Cloud Migration",
  desc: "Seamlessly migrate applications and data to secure cloud platforms.",
  img: cloud,
  detailedDesc: "We provide end-to-end cloud migration services to help businesses move their applications, data, and workloads to public, private, or hybrid cloud environments. Our focus is on minimal downtime, data security, and optimized performance.",
  keyPoints: [
    "Assessment & Planning – evaluate existing infrastructure and define migration strategy.",
    "Data & Application Migration – transfer databases, apps, and workloads securely.",
    "Cloud Architecture Design – design for scalability, reliability, and cost optimization.",
    "Security & Compliance – ensure data protection and regulatory compliance.",
    "Testing & Validation – verify application performance post-migration.",
    "Hybrid & Multi-Cloud Support – integration with existing on-premises systems.",
    "Post-Migration Optimization – monitor cloud usage, cost, and performance improvements.",
  ],
},

   {
  title: "Managed Services",
  desc: "24/7 monitoring and IT support for your critical systems and infrastructure.",
  img: managedServices,
  detailedDesc: "Our managed services ensure continuous uptime, proactive maintenance, and rapid response to any IT issues. We provide businesses with scalable IT support to reduce operational risks and enhance efficiency.",
  keyPoints: [
    "24/7 Monitoring & Alerts – servers, applications, and network devices.",
    "Incident Management – rapid response and problem resolution.",
    "Patch Management – automatic updates and vulnerability fixes.",
    "Backup & Disaster Recovery – secure data backup and recovery planning.",
    "IT Asset Management – hardware & software lifecycle tracking.",
    "Performance Optimization – proactive tuning and system improvements.",
    "Dedicated Support Team – expert assistance anytime for critical operations.",
  ],
},

   {
  title: "Network Design & Security",
  desc: "Advanced network architecture with top-notch security and compliance.",
  img: network,
  detailedDesc: "We design and implement secure, high-performance networks tailored to your business needs. Our solutions cover routing, switching, firewall, VPNs, and comprehensive network security policies.",
  keyPoints: [
    "Network Architecture – LAN, WAN, SD-WAN design and optimization.",
    "Firewall & Security – intrusion prevention, threat detection, and VPN setup.",
    "Wireless Networks – Wi-Fi design, coverage planning, and access control.",
    "Compliance & Policy – regulatory compliance and IT governance.",
    "Monitoring & Troubleshooting – real-time network monitoring and diagnostics.",
    "High Availability – redundancy, failover, and disaster recovery planning.",
    "Performance Optimization – bandwidth management, QoS, and latency reduction.",
  ],
}

  ];
export default function ITServices() {
  const navigate = useNavigate();
  

  return (
    <Box sx={{ bgcolor: "#f8fafc", py: 8 }}>
    <Container >
      {/* Page Header */}
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" gutterBottom>
          IT Services
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Comprehensive IT solutions to accelerate your digital transformation
          journey.
        </Typography>
      </Box>

      {/* Services Grid */}
      <Grid container spacing={3}>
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
                onClick={() => navigate(`/itservice/${index}`)}
            > <Box sx={{ position: "relative" }}>
              <CardMedia
                component="img"
                height="200"
                image={service.img}
                alt={service.title}
                  sx={{
                      objectFit: "cover",
                        p: 2,
                    }}
              />
              </Box>
              <CardContent>
                <Typography  variant="h6"
                    sx={{
                      fontWeight: 600,
                      mb: 1,
                      color: "black",
                      textAlign: "center",
                      lineHeight: "1.5rem",
                      minHeight: "3rem",
                    }}>
                  {service.title}
                </Typography>
                <Typography  sx={{
                      color: "black",
                      textAlign: "start",
                      lineHeight: "1.5rem", // line height
                      minHeight: "3rem",
                      maxWidth: "300px",
                    }}>
                  {service.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Additional Info */}
      <Box mt={6}>
        <Typography variant="h4" gutterBottom>
          Why Choose PTS IT Services?
        </Typography>
       

<Divider
  sx={{
    borderBottomWidth: 3,
    borderColor: "#000",  
    width: "100%",        
    my: 4,                
  }}
/>
        <Typography sx={{fontSize:"20px"}}>
          We deliver cutting-edge IT services tailored to your business needs.
          From cloud computing to cybersecurity and managed services, our
          solutions ensure scalability, security, and performance.
          Pinnacle Technology Services (PTS), a Hyderabad-based organization, offers IT Security Solutions as one of its three core service areas, alongside Engineering Services and IT Services Portfolio. PTS claims traction in IT Security.
The company provides comprehensive solutions spanning consulting, implementation, and a wide range IT Services Portfolio. PTS claims traction in IT Security.
The company provides comprehensive solutions spanning consulting, implementation, and a wide range of security products.

        </Typography>
      </Box>
    </Container>
    </Box>
  );
}
