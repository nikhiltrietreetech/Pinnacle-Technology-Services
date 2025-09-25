import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Pagination,
  Container,
} from "@mui/material";
import TrendsEngineeringServices from "../assets/images/Our Blog/Trends in Engineering Services.jpg";
import CloudMigration from "../assets/images/Our Blog/Cloud Migration.jpeg";
import TopCybersecurity from "../assets/images/Our Blog/Top Cybersecurity.jpg";
import { useNavigate } from "react-router-dom";
  export const blogs = [
    {
  title: "Top Trends in Engineering Services",
  desc: "Explore how BIM, CAD, and automation are transforming engineering.",
  img: TrendsEngineeringServices,
  detailedDesc: "Engineering services are rapidly evolving with the adoption of digital technologies. From AI-driven design to BIM (Building Information Modeling), automation and cloud-based collaboration tools are reshaping how engineering projects are executed.",
  keyPoints: [
    "BIM adoption for integrated project delivery and clash-free design.",
    "CAD automation for faster and more precise drafting.",
    "Digital twins enabling real-time monitoring and predictive maintenance.",
    "Use of AI and ML for design optimization and cost efficiency.",
    "Sustainability and green engineering as a growing priority.",
    "Remote collaboration tools enhancing global project delivery.",
  ],
},

   {
  title: "Cloud Migration Best Practices",
  desc: "Learn strategies for smooth and secure cloud migration.",
  img: CloudMigration,
detailedDesc: "Cloud adoption continues to accelerate as businesses seek agility, scalability, and cost efficiency. However, successful cloud migration requires more than just moving applications to a new environment — it demands strategic planning and execution. Organizations must first assess their current infrastructure and identify which workloads are suitable for migration. Choosing the right strategy — whether it's lift-and-shift, re-platforming, or refactoring — is critical. Security remains a top priority, with companies implementing robust IAM (Identity and Access Management), encryption, and zero-trust frameworks to protect sensitive data. Downtime can be minimized by adopting a phased migration approach and leveraging automation tools. Compliance with industry regulations, such as HIPAA for healthcare or GDPR for data privacy, must be ensured throughout the process. Post-migration, continuous monitoring and cost optimization become essential to maximize the benefits of cloud adoption, ensuring performance improvements and long-term ROI.",
  keyPoints: [
    "Assess workloads and identify the right migration strategy (lift & shift, refactor, replatform).",
    "Prioritize security with IAM, encryption, and zero-trust frameworks.",
    "Plan for minimal downtime using phased migration and backups.",
    "Leverage automation tools for faster deployment and testing.",
    "Ensure compliance with industry-specific regulations.",
    "Post-migration monitoring to optimize cost and performance.",
  ],
},

   {
  title: "IT Security in 2025",
  desc: "Top security solutions for modern IT infrastructure.",
  img: TopCybersecurity,
detailedDesc: "Cybersecurity in 2025 has become more critical than ever as organizations face increasingly sophisticated cyberattacks. With the rapid expansion of cloud services, IoT devices, and hybrid work environments, the attack surface for hackers has grown significantly. To combat these threats, zero-trust architecture has become the gold standard, ensuring that no user or device is automatically trusted within the network. Artificial Intelligence (AI) and Machine Learning (ML) tools are now being deployed to detect anomalies, predict attacks, and respond to threats in real-time. Endpoint security has also advanced, protecting laptops, mobile devices, and remote connections against ransomware and phishing attempts. Cloud security solutions now include multi-layered firewalls, automated compliance checks, and AI-driven monitoring to protect sensitive workloads. Governments and industries are enforcing stricter regulations on data privacy, making compliance a top priority for businesses. Additionally, Security-as-a-Service (SECaaS) models are gaining popularity, allowing companies to access enterprise-level cybersecurity without heavy upfront investment. The future of IT security will be proactive, automated, and heavily AI-driven.",
keyPoints: [
    "Zero-trust architecture as a standard security model.",
    "AI and machine learning for threat detection and incident response.",
    "Stronger endpoint security for remote and hybrid workforces.",
    "Cloud security with multi-layered defenses and compliance checks.",
    "Regulatory focus on data privacy (GDPR, HIPAA, etc.).",
    "Increased adoption of Security-as-a-Service (SECaaS) solutions.",
  ],
}

  ];
export default function BlogList() {
   const navigate = useNavigate();
 

  return (
    <Box sx={{ bgcolor: "#f8fafc", py: 8 }}>
      <Container>
        <Typography variant="h3" gutterBottom align="center">
          Our Blog
        </Typography>
        <Typography variant="h6" align="center" sx={{ mb: 4 }}>
          Insights, trends, and expert tips for Engineering & IT Services.
        </Typography>

        <Grid container spacing={2}>
          {blogs.map((blog, index) => (
            <Grid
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
                onClick={() => navigate(`/blog/${index}`)}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={blog.img}
                  alt={blog.title}
                  sx={{
                    objectFit: "cover",
                    p: 2,
                  }}
                />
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
                    {blog.title}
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
                    {blog.desc}
                  </Typography>
                  {/* <Button variant="contained" size="small">Read More</Button> */}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

       
      </Container>
    </Box>
  );
}
