import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import MenuIcon from '@mui/icons-material/Menu';
import AdbIcon from '@mui/icons-material/Adb';
import { NavLink, useNavigate } from "react-router-dom";
import { Authcontext } from '../Authcontext/Authcontextprovider';
import { useContext } from 'react';

const pages = [
  { label: 'Feed', icon: <i className="fa-solid fa-house"></i> , path: '/home' },
  { label: 'Profile', icon: <i className="fa-regular fa-user"></i>, path: '/profile' },
  { label: 'Notifications', icon: <i className="fa-regular fa-comment"></i>, path: '/notifications' },
];

// كل العناصر object عشان نقدر نتعامل معاها uniformly
const settings = [
  { label: 'Profile', icon: <i className="fa-regular fa-user"></i>, path: '/profile' },
  { label: 'Settings', icon: <i className="fa-solid fa-gear"></i>, path: '/Setting' },
  { label: 'Logout', icon: <i className="fa-solid fa-right-from-bracket"></i>, action: 'logout' }
];

function Nav() {
  const { logOuyt , userData } = useContext(Authcontext);
  const navigate = useNavigate();

  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleClickSetting = (setting) => {
    handleCloseUserMenu();
    if (setting.action === "logout") {
      logOuyt();
      navigate('/login');
    } else if (setting.path) {
      navigate(setting.path); 
    }
  };

  return (
    <>
      {/* Navbar */}
      <AppBar position="fixed" sx={{backgroundColor:"#f8f9fa" }} elevation={4}>
        <Container maxWidth="xl">
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', padding:1.1  }}>

            {/* Left - Logo */}
            <Box sx={{ display: 'flex',color:"#003049",  alignItems: 'center', gap: 1 }}>
              <AdbIcon />
              
              <Typography variant="h6" sx={{ fontWeight: 700,color:"#003049", fontSize: { xs: "16px", md: "20px" } }}>
                Route Posts
              </Typography>
            </Box>

            {/* Center - Desktop Menu */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex'}, justifyContent: 'center' }}>
              <Box sx={{ display: 'flex' , gap: 3,  backgroundColor: 'rgba(74, 87, 89, 0.09)',  border: '1px solid rgba(74, 87, 89, 0.35)', px: 4, py: 1, borderRadius: '30px', backdropFilter: 'blur(10px)' }}>
               {pages.map((page) => (
  <Button
    key={page.label}
    component={NavLink}
    to={page.path}
    style={({ isActive }) => ({
      color: isActive ? "#e9ecef" : "#1b263b",
      backgroundColor: isActive
        ? "#003049"
        : "transparent",
      borderRadius: "30px",
      padding: "8px 15px",
      fontWeight: isActive ? "600" : "500",
      textTransform: "none",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.3s ease",
    })}
    sx={{
      "&:hover": {
        backgroundColor: "rgba(255,255,255,0.2)",
      },
    }}
  >
    {page.icon} {page.label}
  </Button>
))}
              
              </Box>
            </Box>

            {/* Right - Avatar */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>

              {/* Mobile Menu Icon */}
              <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton
              onClick={handleDrawerToggle}
              sx={{ color: "#0d1b2a" }}>
              <MenuIcon />
              </IconButton>
              </Box>

              {/* Avatar Dropdown */}
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar src={userData?.photo} alt="User" />
                </IconButton>
              </Tooltip>

  <Menu
  anchorEl={anchorElUser}
  open={Boolean(anchorElUser)}
  onClose={handleCloseUserMenu}
  PaperProps={{
    sx: {
      mt: 1,
      minWidth: 180,
      borderRadius: 2,
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      '& .MuiMenuItem-root': {
        px: 2.5,
        py: 1.5,
        borderRadius: 1.5,
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        fontWeight: 500,
        fontSize: '14px',
      },
    }
  }}
>
  {settings.map((setting) => (
    <MenuItem
      key={setting.label}
      onClick={() => handleClickSetting(setting)}
      sx={{
        ...(setting.action === 'logout' && {
          color: 'red',
          '&:hover': {
            bgcolor: 'rgba(255,0,0,0.1)',
          },
        })
      }}
    >
      {setting.icon} {setting.label}
    </MenuItem>
  ))}
</Menu>
            </Box>

          </Toolbar>
        </Container>
      </AppBar>

      {/* Spacer */}
      <Toolbar />

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle} sx={{ display: { xs: 'block', md: 'none' } }}>
        <Box sx={{ width: 250 }} onClick={handleDrawerToggle}>
          <List>
            {pages.map((page) => (
              <ListItem key={page.label} disablePadding>
                <ListItemButton component={NavLink} to={page.path}>
                  <ListItemIcon>{page.icon}</ListItemIcon>
                  <ListItemText primary={page.label} />
                </ListItemButton>
              </ListItem>
            ))}

            {settings.map((setting) => (
              <ListItem key={setting.label} disablePadding>
                <ListItemButton onClick={() => {
                  if (setting.action === "logout") handleLogout();
                  else if (setting.path) navigate(setting.path);
                }}>
                 
                </ListItemButton>
              </ListItem>
            ))}

          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Nav;