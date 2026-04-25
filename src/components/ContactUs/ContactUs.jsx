import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function ContactUs() {
  return (
    <Stack spacing={2} direction="row">
      <Button
        variant="contained"
        sx={{
          backgroundColor: '#CE7D63',
          height: '55px',
          color: '#fff',
          '&:hover': {
            backgroundColor: '#b96f58',
          },
        }}
      >
        Contact Us
      </Button>
    </Stack>
  );
}