import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardActionArea,
  Avatar,
} from "@mui/material";

// 🔹 Import partner logos
import microsoft from "../../assets/images/partners/microsoft.webp";
import vmware from "../../assets/images/partners/vmware.jpeg";
import cisco from "../../assets/images/partners/cisco.svg";
import sonicwall from "../../assets/images/partners/sonicwall.jpeg";
import dell from "../../assets/images/partners/dell.jpeg";
import netapp from "../../assets/images/partners/netapp.jpeg";

// 🔹 Map for logos (dynamic lookup)
const iconMap = {
  microsoft,
  vmware,
  cisco,
  sonicwall,
  dell,
  netapp,
};

// 🔹 Partner data with links
const partners = [
  { name: "Microsoft", icon: "microsoft", url: "https://www.microsoft.com" },
  { name: "VMware", icon: "vmware", url: "https://www.vmware.com" },
  { name: "Cisco", icon: "cisco", url: "https://www.cisco.com" },
  { name: "SonicWall", icon: "sonicwall", url: "https://www.sonicwall.com" },
  { name: "Dell", icon: "dell", url: "https://www.dell.com" },
  { name: "NetApp", icon: "netapp", url: "https://www.netapp.com" },
];

export default function PartnersSection() {
  return (
    <Box sx={{ py: 10, bgcolor: "#f9fafc" }}>
      <Container>
        {/* Title */}
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700 }}
        >
          Our Partners
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="black"
          sx={{ maxWidth: 700, mx: "auto", mb: 6 }}
        >
          Trusted collaborations with global technology leaders to deliver
          innovative, secure, and scalable solutions.
        </Typography>

        {/* Partner Cards */}
        <Grid container spacing={4} justifyContent="center">
          {partners.map((p, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card
                sx={{
                  borderRadius: 4,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px) scale(1.03)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                  },
                }}
              >
                {/* Make whole card clickable */}
                <CardActionArea
                  component="a"
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    p: 3,
                    height: 180,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  {/* Partner Logo */}
                  <Avatar
                    sx={{
                      bgcolor: "rgba(255,255,255,0.15)",
                      width: 100,
                      height: 100,
                      mb: 2,
                    }}
                  >
                    <img
                      src={iconMap[p.icon]}
                      alt={p.name}
                      style={{ width: "80%", height: "80%" }}
                    />
                  </Avatar>

                  {/* Partner Name */}
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, fontSize: "1rem", color: "black" }}
                  >
                    {p.name}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
