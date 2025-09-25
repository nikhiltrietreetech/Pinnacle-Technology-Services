import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  Button,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import GavelIcon from "@mui/icons-material/Gavel";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import GroupsIcon from "@mui/icons-material/Groups";

const coreValues = [
  {
    icon: <SecurityIcon fontSize="large" color="primary" />,
    title: "Safety & Quality",
    desc: "Safety is our top priority. We are committed to delivering quality results with precision and consistency across every project.",
  },
  {
    icon: <PeopleAltIcon fontSize="large" color="primary" />,
    title: "Customer Centric",
    desc: "We build strong, long-term relationships based on trust, transparency, and accountability, ensuring customer success drives our success.",
  },
  {
    icon: <GavelIcon fontSize="large" color="primary" />,
    title: "Integrity",
    desc: "We conduct business with fairness, ethics, and the highest level of professionalism, ensuring honesty in every interaction.",
  },
  {
    icon: <LightbulbIcon fontSize="large" color="primary" />,
    title: "Innovation",
    desc: "We embrace new ideas and technologies to deliver innovative, future-ready solutions tailored to our clients' needs.",
  },
  {
    icon: <GroupsIcon fontSize="large" color="primary" />,
    title: "Teamwork",
    desc: "We believe in collaboration to achieve shared goals, leveraging diverse skills and perspectives for better solutions.",
  },
  {
    icon: <SecurityIcon fontSize="large" color="secondary" />,
    title: "Sustainability",
    desc: "We promote environmentally responsible practices and energy-efficient solutions that create long-term value for society.",
  },
  {
    icon: <LightbulbIcon fontSize="large" color="secondary" />,
    title: "Excellence",
    desc: "We strive for excellence in everything we do, setting high standards and continuously improving to exceed expectations.",
  },
  {
    icon: <PeopleAltIcon fontSize="large" color="secondary" />,
    title: "Adaptability",
    desc: "We are flexible and responsive to change, enabling us to navigate challenges and deliver consistent value in a dynamic world.",
  },
  {
    icon: <GavelIcon fontSize="large" color="secondary" />,
    title: "Accountability",
    desc: "We take ownership of our actions and deliverables, ensuring responsibility towards clients, teams, and communities we serve.",
  },
  {
    icon: <GroupsIcon fontSize="large" color="secondary" />,
    title: "Diversity & Inclusion",
    desc: "We foster a culture of respect, inclusivity, and equal opportunities, empowering individuals to contribute their best.",
  },
  {
    icon: <LightbulbIcon fontSize="large" color="success" />,
    title: "Continuous Learning",
    desc: "We encourage skill development, training, and knowledge sharing to stay at the forefront of industry advancements.",
  },
];


export default function About() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      {/* Page Header */}
      <Box textAlign="center" mb={6}  >
      <Typography
  variant="h3"
  fontWeight={700}
  gutterBottom
  sx={{ color: "primary.main" }}
>
  About Us
</Typography>

<Typography
  sx={{fontSize:"18px",textAlign:"justify"}}
  color="black"
  maxWidth="lg"
  mx="auto"
  lineHeight={1.7}
>
  Pinnacle Technology Services (PTS) is a Hyderabad-based Engineering, IT & Cloud 
  Services company, delivering innovative and cost-effective solutions for over a decade. 
  With a strong foundation in **Engineering Design, Cloud Transformation, and IT Consulting**, 
  we have successfully partnered with global clients across industries such as **Oil & Gas, 
  Manufacturing, Pharma, Infrastructure, and Power**.
  <br /><br />
  Our expertise spans **end-to-end project execution** — from concept and design to 
  implementation and support. By combining domain knowledge with cutting-edge 
  technologies, we help businesses reduce operational costs, improve efficiency, and 
  stay ahead of the competition. 
  <br /><br />
  At PTS, we believe in **innovation, integrity, and customer-centricity**. Our team of 
  professionals works closely with clients to understand their unique challenges 
  and deliver tailored solutions that ensure long-term success.
</Typography>

      </Box>

      {/* Company Introduction */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 6 },
          mb: 6,
          borderRadius: 3,
          backgroundColor: "background.paper",
        }}
      >
       <Typography variant="h5" fontWeight={600} gutterBottom>
  Who We Are
</Typography>

<Typography color="black" lineHeight={1.8}>
  PTS is a recognized solution provider for top engineering companies worldwide. 
  With over a decade of expertise, we specialize in delivering **end-to-end engineering design, 
  IT, and cloud-based solutions** that empower businesses to achieve operational excellence. 
  <br /><br />
  Our team comprises highly skilled engineers, IT professionals, and cloud architects who 
  bring together **technical expertise, domain knowledge, and innovative thinking** to solve 
  complex challenges. By leveraging **state-of-the-art technologies like BIM, CAD, FEA, IoT, 
  and cloud-native platforms**, we ensure that our clients gain a competitive advantage in 
  their respective industries. 
  <br /><br />
  We take pride in being a **scalable and reliable partner**, helping organizations reduce risks, 
  optimize costs, accelerate project delivery, and ensure long-term sustainability. 
  From **conceptual design to execution, IT infrastructure to cloud migration, and ongoing 
  managed services**, PTS is committed to being a trusted partner in every stage of your 
  business transformation journey.
</Typography>

      </Paper>

      {/* Mission & Vision */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} md={6}>
          <Paper
            elevation={3}
            sx={{ p: { xs: 3, md: 5 }, height: "100%", borderRadius: 3 }}
          >
           <Typography variant="h5" fontWeight={600} gutterBottom>
  Our Mission
</Typography>

<Typography color="black" lineHeight={1.8}>
  Our mission is to **exceed customer expectations** by delivering innovative, 
  reliable, and cost-effective solutions that add long-term value to our clients. 
  We are committed to meeting agreed timelines, maintaining the **highest standards 
  of quality**, and offering services at a competitive price without compromising 
  on excellence. 
  <br /><br />
  We strive to conduct every project with **integrity, righteousness, and accountability**, 
  ensuring transparency and trust in all our engagements. By fostering a culture of 
  **continuous learning, safety, and innovation**, we aim to empower our teams and 
  clients to achieve greater efficiency, sustainability, and global competitiveness.
</Typography>

          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper
            elevation={3}
            sx={{ p: { xs: 3, md: 5 }, height: "100%", borderRadius: 3 }}
          >
           <Typography variant="h5" fontWeight={600} >
  Our Vision
</Typography>

<Typography color="black" lineHeight={1.8}>
  Our vision is to become the **global outsourcing partner of choice** by 
  consistently delivering reliable, innovative, and industry-specific 
  engineering, IT, and cloud services. We aspire to be recognized not only 
  for our **technical excellence and timely delivery**, but also for our 
  commitment to **building long-term partnerships** with clients worldwide. 
  <br /><br />
  By leveraging cutting-edge technologies, nurturing skilled talent, and 
  promoting a culture of **sustainability and innovation**, we aim to 
  empower organizations to overcome challenges, reduce operational costs, 
  and accelerate their digital and engineering transformation journeys. 
  <br /><br />
  Ultimately, our vision is to create a future where PTS stands as a 
  **trusted leader in engineering and IT solutions**, shaping industries 
  and driving progress globally.
</Typography>

          </Paper>
        </Grid>
      </Grid>

      {/* Core Values */}
      <Box mb={6}>
        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={700}
          gutterBottom
        >
          Our Core Values
        </Typography>
        <Divider sx={{
    borderBottomWidth: 3,
    borderColor: "#000",  
    width: "100%",        
    my: 4,                
  }}/>
        <Grid container spacing={4} justifyContent={"center"}>
          {coreValues.map((value, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                elevation={4}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "center",
                  p: 0,
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  {value.icon}
                  <Typography variant="h6" fontWeight={600} sx={{ mt: 2 }}>
                    {value.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="black"
                    sx={{ mt: 1,
                        lineHeight: "1.5rem", // line height
                      minHeight: "3rem",
                      maxWidth: "300px",
                     }}
                  >
                    {value.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Company Highlights */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 5 },
          textAlign: "center",
          mb: 6,
          borderRadius: 3,
        }}
      >
      <Typography variant="h5" fontWeight={600} gutterBottom>
  Company at a Glance
</Typography>
<Typography color="black" lineHeight={1.8} sx={{textAlign:"justify"}}>
  Pinnacle Technology Services (PTS) brings over **10 years of proven experience** 
  serving diverse industries including **Oil & Gas, Petrochemical, Chemical, Power Plants, 
  EPC projects, Pharmaceuticals, Manufacturing, and IT Services**.  
  <br /><br />
  Our expertise spans **BIM Modeling, Revit, CAD, FEA, Reverse Engineering, and IT solutions**, 
  enabling us to deliver **high-quality engineering designs, efficient project execution, 
  and innovative digital solutions**.  
  <br /><br />
  We have successfully executed **500+ projects** globally, providing scalable and cost-effective 
  services while maintaining strict **safety, quality, and compliance standards**.  
  Our teams leverage **cutting-edge tools, industry best practices, and domain knowledge** 
  to help clients reduce operational risks, optimize costs, and accelerate project delivery.  
  <br /><br />
  With a commitment to **innovation, sustainability, and client satisfaction**, PTS continues to 
  strengthen its position as a trusted partner for engineering, IT, and cloud services worldwide.
</Typography>

      </Paper>

      {/* Call to Action */}
      <Box textAlign="center">
        <Typography variant="h6" gutterBottom fontWeight={500}>
          Ready to collaborate on your next project?
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          href="/contact"
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            "&:hover": { backgroundColor: "primary.dark" },
          }}
        >
          Contact Us
        </Button>
      </Box>
    </Container>
  );
}
