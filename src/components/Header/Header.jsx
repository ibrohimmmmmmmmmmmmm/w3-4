import React, { useState } from 'react'
import img1 from "../../assets/Logo (11).png"
import ContactUs from '../ContactUs/ContactUs'

// MUI (keep these, they are OK)
import IconButton from '@mui/material/IconButton'
import Drawer from '@mui/material/Drawer'
import Box from '@mui/material/Box'

// Lucide icon
import { Menu } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false)

  const menuItems = ["Home", "Services", "Projects", "About", "Careers", "Blogs"]

  return (
    <>
      <div className='flex items-center justify-between bg-[#1A1A1A] h-[80px] md:h-[111px] rounded-2xl px-4 md:px-6'>
        <img src={img1} alt="logo" className='h-10 md:h-auto' />

        <div className='hidden md:flex gap-4 items-center'>
          {menuItems.map((item, index) => (
            <p
              key={index}
              className={`rounded-[12px] px-[24px] py-[18px] text-[18px] cursor-pointer transition
              ${index === 0
                ? "bg-[#0F0F0F] text-white"
                : "bg-[#0F0F0F] text-[#81807E] hover:text-white hover:bg-[#262626]"
              }`}
            >
              {item}
            </p>
          ))}

          <ContactUs />
        </div>

        <div className='md:hidden'>
          <IconButton onClick={() => setOpen(true)} sx={{ color: "#fff" }}>
            <Menu className="w-6 h-6" />
          </IconButton>
        </div>
      </div>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
      >
        <Box
          sx={{
            width: 260,
            height: "100%",
            backgroundColor: "#1A1A1A",
            p: 2,
            display: "flex",
            flexDirection: "column",
            gap: 1.5
          }}
        >
          {menuItems.map((item, index) => (
            <p
              key={index}
              onClick={() => setOpen(false)}
              style={{
                borderRadius: "12px",
                padding: "16px",
                backgroundColor: "#0F0F0F",
                color: index === 0 ? "#fff" : "#81807E",
                fontSize: "16px",
                cursor: "pointer"
              }}
            >
              {item}
            </p>
          ))}

          <div style={{ marginTop: "20px" }}>
            <ContactUs />
          </div>
        </Box>
      </Drawer>
    </>
  )
}
