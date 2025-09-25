import { useParams } from "react-router-dom";
import { Container, Typography, Box , List, ListItem, ListItemIcon, ListItemText, } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { studies } from "./CaseStudies";

 

export default function CaseStudiesDetails() {
  const { id } = useParams();
  const study = studies[id];

  if (!studies) return <Typography>Service not found</Typography>;

  return (
    <Container sx={{ py: 6 }}>
      <Box textAlign="center">
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          {study.title}
        </Typography>
        <img
          src={study.img}
          alt={study.title}
          style={{
            width: "100%",
            maxHeight: 500,
            objectFit: "cover",
            borderRadius: 12,
          }}
        />
        <Typography  sx={{ mt: 3,textAlign:"justify"  ,fontSize:"19px"}}>
          {study.desc}
        </Typography>
         <Typography  sx={{textAlign:"justify" ,fontSize:"19px"}}>
          {study.detailedDesc}
        </Typography>
      
      </Box>
        {study.keyPoints && (
  <List sx={{ maxWidth: 800, mx: "auto", mt: 3, }}>
    {study.keyPoints.map((point, index) => (
      <ListItem key={index} alignItems="flex-start" disableGutters sx={{ mb: 1 }}>
        <ListItemIcon sx={{ minWidth: 40 }}>
          <CheckCircleIcon color="primary" />
        </ListItemIcon>
        <ListItemText primary={point} />
      </ListItem>
    ))}
  </List>
)}
    
    </Container>
  );
}
