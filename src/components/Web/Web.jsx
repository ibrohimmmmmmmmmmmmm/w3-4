import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import img from "../../assets/Sub Container (5).png"

export default function Web() {
  return (
    <Card
      sx={{
        width: { xs: "100%", md: "593px" },
        height: { xs: "auto", md: "592px" },
        borderRadius: "24px",
        background: "linear-gradient(145deg, #1A1A1A, #111)",
        color: "#fff",
        overflow: "hidden",
        transition: "all 0.4s ease",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        '&:hover': {
          transform: "translateY(-8px) scale(1.01)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
        }
      }}
    >
      <CardActionArea sx={{ height: "100%" }}>
        
        {/* Image with overlay */}
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            image={img}
            alt="project"
            sx={{
              height: { xs: 220, md: 300 },
              objectFit: "cover",
            }}
          />

          {/* Gradient overlay */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              height: "60%",
              background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
            }}
          />
        </Box>

        {/* Content */}
        <CardContent sx={{ pt: 3 }}>
          
          {/* Title */}
          <Typography
            sx={{
              fontSize: { xs: "20px", md: "26px" },
              fontWeight: 700,
              mb: 1,
            }}
          >
            Estatein Real Estate
          </Typography>

          {/* Category */}
          <Typography
            sx={{
              fontSize: { xs: "14px", md: "16px" },
              color: "#81807E",
              mb: 2,
            }}
          >
            Web Development
          </Typography>

          {/* Tag / Badge */}
          <Box
            sx={{
              display: "inline-block",
              px: 2,
              py: 1,
              borderRadius: "999px",
              backgroundColor: "#CE7D63",
              fontSize: "12px",
              fontWeight: 500,
            }}
          >
            Featured Project
          </Box>

        </CardContent>

      </CardActionArea>
    </Card>
  );
}