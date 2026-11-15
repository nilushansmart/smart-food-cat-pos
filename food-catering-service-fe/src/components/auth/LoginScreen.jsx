import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Divider,
  useTheme,
  Stack,
  Alert,
  Chip,
  Tabs,
  Tab,
  CircularProgress,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { useApp } from '../../context/AppContext';

export const LoginScreen = ({ onLoginSuccess }) => {
  const { cateringSettings, login, register, switchRole, loading } = useApp();
  const theme = useTheme();

  // Active tab: 0 = Sign In, 1 = Create Account
  const [activeTab, setActiveTab] = useState(0);

  // Sign in form state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);

  // Register form state
  const [regFullName, setRegFullName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regShowPassword, setRegShowPassword] = useState(false);

  // Error & Status feedback
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e?.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Please provide your username or email and password.');
      return;
    }

    const res = await login(username.trim(), password);
    if (res?.success) {
      if (onLoginSuccess) onLoginSuccess();
    } else {
      setError(res?.error || 'Invalid username or password. Check credentials or use quick login.');
    }
  };

  const handleRegister = async (e) => {
    e?.preventDefault();
    setError('');

    if (!regFullName.trim() || !regPhone.trim() || !regEmail.trim() || !regUsername.trim() || !regPassword) {
      setError('Please complete all registration fields.');
      return;
    }

    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    const res = await register({
      fullName: regFullName.trim(),
      phone: regPhone.trim(),
      email: regEmail.trim(),
      username: regUsername.trim(),
      password: regPassword,
    });

    if (res?.success) {
      if (onLoginSuccess) onLoginSuccess();
    } else {
      setError(res?.error || 'Registration failed. Username or email may already be registered.');
    }
  };

  const handleQuickRoleAccess = (roleName) => {
    switchRole(roleName);
    if (onLoginSuccess) onLoginSuccess();
  };

  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        py: { xs: 4, sm: 6 },
        px: 2,
        backgroundColor: isDark ? '#090D16' : '#F4F7FB',
      }}
    >
      {/* Dynamic Animated Ambient Orbs */}
      <Box
        sx={{
          position: 'absolute',
          top: '-15%',
          left: '10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249, 115, 22, 0.22) 0%, rgba(249, 115, 22, 0) 70%)',
          filter: 'blur(60px)',
          animation: 'floatOrb 14s ease-in-out infinite alternate',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '-12%',
          right: '8%',
          width: 550,
          height: 550,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, rgba(59, 130, 246, 0) 70%)',
          filter: 'blur(70px)',
          animation: 'floatOrb 18s ease-in-out infinite alternate-reverse',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '40%',
          right: '25%',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(234, 88, 12, 0.12) 0%, rgba(234, 88, 12, 0) 70%)',
          filter: 'blur(50px)',
          animation: 'floatOrb 10s ease-in-out infinite alternate',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main Glassmorphic Container */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 520,
        }}
      >
        {/* Top Floating Badge */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Box
            className="float-badge"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 2.2,
              py: 0.8,
              borderRadius: '999px',
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(249, 115, 22, 0.2)'}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
            }}
          >
            <Typography sx={{ fontSize: '1rem', lineHeight: 1 }}>🇱🇰</Typography>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: isDark ? '#F97316' : '#EA580C',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                fontSize: '0.74rem',
              }}
            >
              Sri Lanka Smart Food Catering & Cloud Kitchen
            </Typography>
          </Box>
        </Box>

        {/* Central Card */}
        <Card
          sx={{
            borderRadius: '28px',
            p: { xs: 3, sm: 4 },
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.78)' : 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(24px)',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.9)'}`,
            boxShadow: isDark
              ? '0 24px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.05)'
              : '0 24px 60px rgba(249, 115, 22, 0.12), 0 8px 24px rgba(0, 0, 0, 0.04)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
        >
          <CardContent sx={{ p: 0 }}>
            {/* Brand Header */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  mb: 2,
                  boxShadow: '0 12px 28px rgba(249, 115, 22, 0.4)',
                }}
              >
                <RestaurantMenuIcon sx={{ fontSize: 36 }} />
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '1.6rem', sm: '2rem' },
                  letterSpacing: '-0.03em',
                  color: theme.palette.text.primary,
                  lineHeight: 1.2,
                }}
              >
                {cateringSettings.name}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.secondary,
                  mt: 0.5,
                  fontWeight: 500,
                  fontSize: '0.88rem',
                }}
              >
                Sign in to manage catering, kitchen prep, delivery or order food
              </Typography>
            </Box>

            {/* Tab Switcher: Sign In vs Create Account */}
            <Box
              sx={{
                backgroundColor: isDark ? 'rgba(0, 0, 0, 0.25)' : 'rgba(0, 0, 0, 0.04)',
                borderRadius: '16px',
                p: 0.6,
                mb: 3,
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(_, val) => {
                  setActiveTab(val);
                  setError('');
                }}
                variant="fullWidth"
                sx={{
                  minHeight: 44,
                  '& .MuiTabs-indicator': {
                    display: 'none',
                  },
                }}
              >
                <Tab
                  label="Sign In"
                  sx={{
                    minHeight: 42,
                    borderRadius: '12px',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    textTransform: 'none',
                    color: activeTab === 0 ? '#FFFFFF' : theme.palette.text.secondary,
                    backgroundColor: activeTab === 0 ? '#F97316' : 'transparent',
                    boxShadow: activeTab === 0 ? '0 4px 14px rgba(249, 115, 22, 0.35)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                />
                <Tab
                  label="Create Customer Account"
                  sx={{
                    minHeight: 42,
                    borderRadius: '12px',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    textTransform: 'none',
                    color: activeTab === 1 ? '#FFFFFF' : theme.palette.text.secondary,
                    backgroundColor: activeTab === 1 ? '#F97316' : 'transparent',
                    boxShadow: activeTab === 1 ? '0 4px 14px rgba(249, 115, 22, 0.35)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                />
              </Tabs>
            </Box>

            {/* Error Message */}
            {error && (
              <Alert
                severity="error"
                sx={{
                  mb: 2.5,
                  borderRadius: '14px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }}
              >
                {error}
              </Alert>
            )}

            {/* TAB 0: SIGN IN FORM */}
            {activeTab === 0 && (
              <Box component="form" onSubmit={handleLogin} sx={{ mt: 1 }}>
                <Stack spacing={2.2}>
                  <TextField
                    label="Username or Email"
                    fullWidth
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="e.g. admin or customer"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutlineIcon sx={{ color: '#F97316' }} />
                        </InputAdornment>
                      ),
                      sx: { borderRadius: '16px' },
                    }}
                  />

                  <TextField
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlinedIcon sx={{ color: '#F97316' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowPassword((prev) => !prev)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                      sx: { borderRadius: '16px' },
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForwardIcon />}
                    sx={{
                      minHeight: 52,
                      fontSize: '1rem',
                      fontWeight: 800,
                      borderRadius: '16px',
                      textTransform: 'none',
                      backgroundColor: '#F97316',
                      boxShadow: '0 8px 24px rgba(249, 115, 22, 0.4)',
                      '&:hover': {
                        backgroundColor: '#EA580C',
                        boxShadow: '0 12px 28px rgba(249, 115, 22, 0.5)',
                      },
                    }}
                  >
                    {loading ? 'Authenticating with JWT...' : 'Sign In to System'}
                  </Button>
                </Stack>
              </Box>
            )}

            {/* TAB 1: CREATE CUSTOMER ACCOUNT FORM */}
            {activeTab === 1 && (
              <Box component="form" onSubmit={handleRegister} sx={{ mt: 1 }}>
                <Stack spacing={2}>
                  <TextField
                    label="Full Name"
                    fullWidth
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    required
                    placeholder="e.g. Kasun Perera"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <BadgeOutlinedIcon sx={{ color: '#F97316' }} />
                        </InputAdornment>
                      ),
                      sx: { borderRadius: '16px' },
                    }}
                  />

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <TextField
                      label="Sri Lanka Phone"
                      fullWidth
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      required
                      placeholder="+94 77 123 4567"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PhoneOutlinedIcon sx={{ color: '#F97316' }} />
                          </InputAdornment>
                        ),
                        sx: { borderRadius: '16px' },
                      }}
                    />

                    <TextField
                      label="Email Address"
                      type="email"
                      fullWidth
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      required
                      placeholder="kasun@gmail.com"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailOutlinedIcon sx={{ color: '#F97316' }} />
                          </InputAdornment>
                        ),
                        sx: { borderRadius: '16px' },
                      }}
                    />
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <TextField
                      label="Choose Username"
                      fullWidth
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      required
                      placeholder="kasunp"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonOutlineIcon sx={{ color: '#F97316' }} />
                          </InputAdornment>
                        ),
                        sx: { borderRadius: '16px' },
                      }}
                    />

                    <TextField
                      label="Password"
                      type={regShowPassword ? 'text' : 'password'}
                      fullWidth
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      required
                      placeholder="Min 6 characters"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockOutlinedIcon sx={{ color: '#F97316' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              size="small"
                              onClick={() => setRegShowPassword((prev) => !prev)}
                              edge="end"
                            >
                              {regShowPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                            </IconButton>
                          </InputAdornment>
                        ),
                        sx: { borderRadius: '16px' },
                      }}
                    />
                  </Stack>

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForwardIcon />}
                    sx={{
                      minHeight: 52,
                      fontSize: '1rem',
                      fontWeight: 800,
                      borderRadius: '16px',
                      textTransform: 'none',
                      backgroundColor: '#F97316',
                      boxShadow: '0 8px 24px rgba(249, 115, 22, 0.4)',
                      '&:hover': {
                        backgroundColor: '#EA580C',
                        boxShadow: '0 12px 28px rgba(249, 115, 22, 0.5)',
                      },
                    }}
                  >
                    {loading ? 'Registering Account...' : 'Create Account & Order Online'}
                  </Button>
                </Stack>
              </Box>
            )}

            {/* Quick Demo Role Panels Section */}
            <Divider sx={{ my: 3 }}>
              <Typography
                variant="caption"
                sx={{
                  color: theme.palette.text.secondary,
                  fontWeight: 700,
                  fontSize: '0.74rem',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                Quick Role-Based Portal Access
              </Typography>
            </Divider>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1.2 }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => handleQuickRoleAccess('Admin')}
                startIcon={<AdminPanelSettingsIcon sx={{ color: '#F97316' }} />}
                sx={{
                  borderRadius: '14px',
                  py: 1,
                  px: 1.2,
                  justifyContent: 'flex-start',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                  color: theme.palette.text.primary,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                  '&:hover': {
                    borderColor: '#F97316',
                    backgroundColor: 'rgba(249, 115, 22, 0.08)',
                  },
                }}
              >
                Admin Suite
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={() => handleQuickRoleAccess('Customer')}
                startIcon={<RestaurantMenuIcon sx={{ color: '#3B82F6' }} />}
                sx={{
                  borderRadius: '14px',
                  py: 1,
                  px: 1.2,
                  justifyContent: 'flex-start',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                  color: theme.palette.text.primary,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                  '&:hover': {
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.08)',
                  },
                }}
              >
                Customer Store
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={() => handleQuickRoleAccess('Kitchen')}
                startIcon={<SoupKitchenIcon sx={{ color: '#EA580C' }} />}
                sx={{
                  borderRadius: '14px',
                  py: 1,
                  px: 1.2,
                  justifyContent: 'flex-start',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                  color: theme.palette.text.primary,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                  '&:hover': {
                    borderColor: '#EA580C',
                    backgroundColor: 'rgba(234, 88, 12, 0.08)',
                  },
                }}
              >
                Kitchen KDS
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={() => handleQuickRoleAccess('Delivery')}
                startIcon={<LocalShippingIcon sx={{ color: '#16A34A' }} />}
                sx={{
                  borderRadius: '14px',
                  py: 1,
                  px: 1.2,
                  justifyContent: 'flex-start',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                  color: theme.palette.text.primary,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                  '&:hover': {
                    borderColor: '#16A34A',
                    backgroundColor: 'rgba(22, 163, 74, 0.08)',
                  },
                }}
              >
                Delivery Logistics
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Bottom Feature Badges */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ mt: 3, flexWrap: 'wrap', gap: 1.5 }}
        >
          <Chip
            icon={<ShieldOutlinedIcon sx={{ fontSize: '1rem !important', color: '#16A34A' }} />}
            label="JWT Protected"
            size="small"
            sx={{
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.7)',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.74rem',
            }}
          />
          <Chip
            icon={<PaymentsOutlinedIcon sx={{ fontSize: '1rem !important', color: '#F97316' }} />}
            label="PayHere & Cash"
            size="small"
            sx={{
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.7)',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.74rem',
            }}
          />
          <Chip
            icon={<LocationOnOutlinedIcon sx={{ fontSize: '1rem !important', color: '#3B82F6' }} />}
            label="Island-wide Catering"
            size="small"
            sx={{
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.7)',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.74rem',
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
};
