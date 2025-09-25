import { useParams } from "react-router-dom";
import { Container, Typography, Box , List, ListItem, ListItemIcon, ListItemText, } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { blogs } from "./BlogList";


export default function BlogListDetails() {
  const { id } = useParams();
  const blog = blogs[id];

  if (!blogs) return <Typography>Service not found</Typography>;

  return (
    <Container sx={{ py: 6 }}>
      <Box textAlign="center">
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          {blog.title}
        </Typography>
        <img
          src={blog.img}
          alt={blog.title}
          style={{
            width: "100%",
            maxHeight: 600,
            objectFit: "cover",
            borderRadius: 12,
          }}
        />
         <Typography  sx={{ mt: 3,textAlign:"justify" ,fontSize:"19px" }}>
          {blog.desc}
        </Typography>
         <Typography variant="h6" sx={{textAlign:"justify",fontSize:"19px" }}>
          {blog.detailedDesc}
        </Typography>
      
      </Box>
        {blog.keyPoints && (
  <List sx={{ maxWidth: 800, mx: "auto", mt: 3, }}>
    {blog.keyPoints.map((point, index) => (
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
