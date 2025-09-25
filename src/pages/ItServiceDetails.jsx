import { useParams } from "react-router-dom";

import { Container, Typography, Box , List, ListItem, ListItemIcon, ListItemText, } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { services } from "./ITServices";

 

export default function ItServiceDetail() {
  const { id } = useParams();
  const service = services[id];

  if (!service) return <Typography>Service not found</Typography>;

  return (
    <Container sx={{ py: 6 }}>
      <Box textAlign="center">
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          {service.title}
        </Typography>
        <img
          src={service.img}
          alt={service.title}
          style={{
            width: "100%",
            maxHeight: 500,
            objectFit: "cover",
            borderRadius: 12,
          }}
        />
         <Typography  sx={{ mt: 3 ,textAlign:"justify",fontSize:"19px"}}>
          {service.desc}
        </Typography>
        <Typography  sx={{textAlign:"justify" ,fontSize:"19px"}}>
          {service.detailedDesc}
        </Typography>
      
      </Box>
        {service.keyPoints && (
  <List sx={{ maxWidth: 800, mx: "auto", mt: 3, }}>
    {service.keyPoints.map((point, index) => (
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
