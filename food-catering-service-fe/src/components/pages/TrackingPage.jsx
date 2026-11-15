import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Button,
  Chip,
  Stack,
  Divider,
  useTheme,
  IconButton,
} from '@mui/material';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import PinDropIcon from '@mui/icons-material/PinDrop';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhoneIcon from '@mui/icons-material/Phone';
import ChatIcon from '@mui/icons-material/Chat';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { useApp } from '../../context/AppContext';

export const TrackingPage = () => {
  const { orders } = useApp();
  const theme = useTheme();

  const activeOrder = orders[0] || {
    id: 'CP-2024-884',
    customerName: 'Marcus Vance',
    deliveryAddress: 'Apex Tech Gala, 450 Market St, San Francisco, CA',
    eventTime: '11:30 AM',
    items: [
      { name: 'Signature Saffron Rice & Lamb Platter', quantity: 2 },
      { name: 'Truffle Mushroom Arancini Box', quantity: 1 },
      { name: 'Rosemary Pitcher (5L)', quantity: 2 },
    ],
  };

  const [currentStage, setCurrentStage] = useState(2); // 0: Fired, 1: Insulated Packout, 2: Transit, 3: Delivered

  return (
    <Box sx={{ pb: 12, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="md" sx={{ pt: { xs: 2, md: 4 } }}>
        {/* Header & Live Summary Badge */}
        <Card sx={{ p: 2.5, borderRadius: 3.5, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 900 }}>
              Order #{activeOrder.id}
            </Typography>
            <Chip
              label="LIVE LOGISTICS"
              sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 800, fontSize: '0.75rem' }}
            />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, color: 'text.secondary', fontSize: '0.82rem' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ScheduleIcon sx={{ fontSize: 16, color: '#F97316' }} />
              <span>Placed: 09:42 AM</span>
            </Box>
            <span>•</span>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: theme.palette.text.primary, fontWeight: 700 }}>
              <PinDropIcon sx={{ fontSize: 16, color: '#16A34A' }} />
              <span>Target: {activeOrder.eventTime || '11:30 AM'}</span>
            </Box>
          </Box>
        </Card>

        {/* Live ETA Card with Pulsating Glow */}
        <Box
          sx={{
            p: 3,
            borderRadius: 3.5,
            background: 'linear-gradient(135deg, #F97316 0%, #C2410C 100%)',
            color: '#FFFFFF',
            boxShadow: '0 8px 24px rgba(249, 115, 22, 0.35)',
            mb: 3,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#FFFFFF', animation: 'pingSubtle 1.5s infinite' }} />
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 800 }}>
                Real-Time Van Telemetry
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: 'rgba(255,255,255,0.2)', px: 1.5, py: 0.3, borderRadius: 9999 }}>
              <ThermostatIcon sx={{ fontSize: 16 }} />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                Van Box: 68°C Thermal Lock
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', my: 1 }}>
            <Box>
              <Typography variant="h3" sx={{ fontWeight: 900, tracking: -1 }}>
                11:25 AM
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Estimated Arrival • In 25 mins
              </Typography>
            </Box>
            <Chip
              icon={<ElectricBoltIcon sx={{ color: '#F97316 !important', fontSize: 18 }} />}
              label="On Schedule"
              sx={{ bgcolor: '#FFFFFF', color: '#C2410C', fontWeight: 800 }}
            />
          </Box>

          {/* Progress Bar */}
          <Box sx={{ width: '100%', height: 6, bgcolor: 'rgba(255,255,255,0.3)', borderRadius: 9999, mt: 2, overflow: 'hidden' }}>
            <Box sx={{ width: '65%', height: '100%', bgcolor: '#FFFFFF', borderRadius: 9999 }} />
          </Box>
        </Box>

        {/* Live GPS Routing Map Preview SVG */}
        <Card sx={{ borderRadius: 3.5, overflow: 'hidden', mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <Box sx={{ position: 'relative', width: '100%', height: 200, bgcolor: theme.palette.mode === 'dark' ? '#1E1A17' : '#F6ECE6' }}>
            <svg width="100%" height="100%" viewBox="0 0 400 200" fill="none">
              <path d="M-20 70 C 60 90, 110 40, 180 95 C 240 140, 310 120, 420 150" stroke="rgba(140, 113, 100, 0.2)" strokeWidth="22" strokeLinecap="round" />
              <path d="M30 180 C 100 130, 150 160, 210 110 C 270 70, 340 90, 420 50" stroke="rgba(140, 113, 100, 0.2)" strokeWidth="18" strokeLinecap="round" />
              {/* Trajectory */}
              <path d="M 45 140 Q 120 60 210 100 T 340 70" stroke="#F97316" strokeWidth="5" strokeDasharray="8 6" className="animated-route-path" strokeLinecap="round" />
              {/* Kitchen Origin */}
              <circle cx="45" cy="140" r="9" fill="#16A34A" />
              <text x="45" y="165" textAnchor="middle" fill={theme.palette.text.primary} fontSize="11" fontWeight="700">Kitchen</text>
              {/* Delivery Van Pin */}
              <circle cx="210" cy="100" r="12" fill="#F97316" />
              <circle cx="210" cy="100" r="6" fill="#FFFFFF" />
              {/* Venue Destination */}
              <circle cx="340" cy="70" r="9" fill="#DC2626" />
              <text x="340" y="55" textAnchor="middle" fill={theme.palette.text.primary} fontSize="11" fontWeight="700">Venue</text>
            </svg>
          </Box>
        </Card>

        {/* 4-Stage Logistics Pipeline */}
        <Card sx={{ p: 3, borderRadius: 3.5, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2.5 }}>
            Dispatch Lifecycle
          </Typography>

          <Stack spacing={2}>
            {[
              { stage: 0, title: 'Kitchen Prepping & Fired', desc: 'Braised dishes cooked & quality approved', time: '09:45 AM', icon: <SoupKitchenIcon sx={{ fontSize: 20 }} /> },
              { stage: 1, title: 'Insulated Cambro Packout', desc: 'Loaded into insulated 68°C thermal food carriers', time: '10:50 AM', icon: <Inventory2Icon sx={{ fontSize: 20 }} /> },
              { stage: 2, title: 'Courier En Route across Downtown', desc: 'Van moving smoothly along Market St', time: '11:05 AM (Active)', icon: <LocalShippingIcon sx={{ fontSize: 20 }} /> },
              { stage: 3, title: 'Banquet Delivery & Table Setup', desc: 'Chafing dish lighting & tongs arrangement', time: 'Target 11:30 AM', icon: <CheckCircleIcon sx={{ fontSize: 20 }} /> },
            ].map((step, idx) => {
              const isDone = idx < currentStage;
              const isCurrent = idx === currentStage;

              return (
                <Box key={idx} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      bgcolor: isDone ? '#DCFCE7' : isCurrent ? '#FFDBCA' : theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#F0E6E0',
                      color: isDone ? '#15803D' : isCurrent ? '#9D4300' : 'text.secondary',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isCurrent ? '0 0 0 4px rgba(249, 115, 22, 0.2)' : 'none',
                    }}
                  >
                    {step.icon}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: isCurrent ? 800 : 700, color: isCurrent ? '#F97316' : 'text.primary' }}>
                        {step.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        {step.time}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', mt: 0.3 }}>
                      {step.desc}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Card>

        {/* Courier Profile Card */}
        <Card sx={{ p: 2.5, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: '#16A34A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
              JD
            </Box>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Julian Davis (Lead Catering Courier)
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Mercedes Sprinter Van #4491 • 4.98 ★ (412 Deliveries)
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton sx={{ bgcolor: '#DCFCE7', color: '#15803D' }}>
              <PhoneIcon fontSize="small" />
            </IconButton>
            <IconButton sx={{ bgcolor: '#FFDBCA', color: '#9D4300' }}>
              <ChatIcon fontSize="small" />
            </IconButton>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};
