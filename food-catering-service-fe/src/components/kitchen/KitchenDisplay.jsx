import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  Grid,
  Button,
  Chip,
  useTheme,
  Stack,
  Divider,
  Tabs,
  Tab,
  IconButton,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import BoltIcon from '@mui/icons-material/Bolt';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/audio';

// Elapsed timer helper component with color thresholds
const ElapsedTimer = ({ createdAt }) => {
  const [secondsElapsed, setSecondsElapsed] = useState(() => {
    return Math.floor((Date.now() - new Date(createdAt).getTime()) / 1000);
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsElapsed(Math.floor((Date.now() - new Date(createdAt).getTime()) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [createdAt]);

  const minutes = Math.floor(secondsElapsed / 60);
  const seconds = secondsElapsed % 60;
  const timeFormatted = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  let color = '#15803D';
  let bg = '#DCFCE7';

  if (minutes >= 20) {
    color = '#B91C1C';
    bg = '#FEE2E2';
  } else if (minutes >= 15) {
    color = '#A16207';
    bg = '#FEF9C3';
  }

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        bgcolor: bg,
        color: color,
        px: 1.2,
        py: 0.4,
        borderRadius: 2,
        fontWeight: 800,
        fontSize: '0.82rem',
      }}
      className="tabular-nums"
    >
      <AccessTimeIcon sx={{ fontSize: 15 }} />
      <span>{timeFormatted}</span>
    </Box>
  );
};

export const KitchenDisplay = () => {
  const {
    orders,
    updateOrderStatus,
    menuItems,
    ingredients,
  } = useApp();
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState(0);
  const [stationFilter, setStationFilter] = useState('all');
  const [chimeEnabled, setChimeEnabled] = useState(true);
  const [completedItems, setCompletedItems] = useState({});
  const [currentTime, setCurrentTime] = useState(() => new Date().toLocaleTimeString());

  // Clock tick
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleItemCheck = (orderId, itemIndex) => {
    const key = `${orderId}-${itemIndex}`;
    setCompletedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleSound = () => {
    setChimeEnabled(!chimeEnabled);
    if (!chimeEnabled) {
      sound.playKitchenChime();
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Filter orders by status
  const newOrders = orders.filter((o) => o.status === 'Pending');
  const cookingOrders = orders.filter((o) => o.status === 'Cooking' || o.status === 'Preparing');
  const readyOrders = orders.filter((o) => o.status === 'Ready');

  const activeTicketsTotal = newOrders.length + cookingOrders.length;
  const rushOrdersCount = orders.filter((o) => o.priority === 'Rush' || o.priority === 'Urgent').length;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'background.default' }}>
      {/* KDS TOP TELEMETRY BAR */}
      <Box
        sx={{
          bgcolor: theme.palette.mode === 'dark' ? '#1E1A17' : '#F0E6E0',
          px: { xs: 2, sm: 3 },
          py: 2,
          boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', lg: 'center' },
            gap: 2,
          }}
        >
          {/* Station Title & Live Clock */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                bgcolor: '#F97316',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)',
              }}
            >
              <SoupKitchenIcon sx={{ fontSize: 28 }} />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, tracking: -0.5 }}>
                  Main Kitchen & Expedite Station #1
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.8,
                    bgcolor: '#DCFCE7',
                    color: '#15803D',
                    px: 1.2,
                    py: 0.2,
                    borderRadius: 9999,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                  }}
                >
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#16A34A', animation: 'pingSubtle 1.5s infinite' }} />
                  Live Sync
                </Box>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1 }}>
                <span>Terminal: KDS-DWTN-01</span>
                <span>•</span>
                <strong style={{ color: theme.palette.text.primary }} className="tabular-nums">{currentTime}</strong>
              </Typography>
            </Box>
          </Box>

          {/* 3 Telemetry Stat Cards */}
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', width: { xs: '100%', sm: 'auto' } }}>
            <Box
              sx={{
                flex: 1,
                bgcolor: 'background.paper',
                borderRadius: 2.5,
                p: 1.2,
                px: 2,
                textAlign: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <Typography variant="caption" sx={{ textTransform: 'uppercase', color: 'text.secondary', fontWeight: 800, letterSpacing: 0.5, display: 'block' }}>
                Active Tickets
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 900 }} className="tabular-nums">
                {activeTicketsTotal}
              </Typography>
            </Box>

            <Box
              sx={{
                flex: 1,
                bgcolor: 'background.paper',
                borderRadius: 2.5,
                p: 1.2,
                px: 2,
                textAlign: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <Typography variant="caption" sx={{ textTransform: 'uppercase', color: 'text.secondary', fontWeight: 800, letterSpacing: 0.5, display: 'block' }}>
                Avg Prep Time
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 900 }} className="tabular-nums">
                18 <span style={{ fontSize: '0.9rem', fontWeight: 600, color: theme.palette.text.secondary }}>min</span>
              </Typography>
            </Box>

            <Box
              sx={{
                flex: 1,
                bgcolor: '#FEE2E2',
                color: '#B91C1C',
                borderRadius: 2.5,
                p: 1.2,
                px: 2,
                textAlign: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 800, letterSpacing: 0.5, display: 'block' }}>
                Rush Orders
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                <BoltIcon sx={{ fontSize: 20 }} />
                <Typography variant="h5" sx={{ fontWeight: 900 }} className="tabular-nums">
                  {rushOrdersCount || 2}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Sound & Fullscreen Controls */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              onClick={toggleSound}
              startIcon={chimeEnabled ? <VolumeUpIcon sx={{ color: '#16A34A' }} /> : <VolumeOffIcon sx={{ color: 'text.secondary' }} />}
              sx={{
                borderRadius: 3,
                minHeight: 44,
                bgcolor: 'background.paper',
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.85rem',
              }}
            >
              {chimeEnabled ? 'Chime: ON' : 'Chime: OFF'}
            </Button>
            <IconButton
              onClick={toggleFullscreen}
              sx={{
                bgcolor: 'background.paper',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 3,
                width: 44,
                height: 44,
              }}
            >
              <FullscreenIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Station Filter Chips & Urgency Legend */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 1.5,
            mt: 2,
            pt: 1,
          }}
        >
          {/* Station Filters */}
          <Box className="no-scrollbar" sx={{ display: 'flex', gap: 1, overflowX: 'auto', width: { xs: '100%', md: 'auto' } }}>
            {[
              { key: 'all', label: `All Stations (${activeTicketsTotal})` },
              { key: 'hot', label: 'Hot Kitchen / Grills (4)' },
              { key: 'cold', label: 'Cold Prep / Canapés (2)' },
              { key: 'bakery', label: 'Bakery & Pastry (1)' },
              { key: 'beverage', label: 'Beverage Bar (1)' },
            ].map((st) => {
              const isActive = stationFilter === st.key;
              return (
                <Button
                  key={st.key}
                  size="small"
                  onClick={() => setStationFilter(st.key)}
                  sx={{
                    borderRadius: 9999,
                    px: 2,
                    py: 0.6,
                    whiteSpace: 'nowrap',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    bgcolor: isActive ? '#F97316' : 'background.paper',
                    color: isActive ? '#FFFFFF' : 'text.secondary',
                    boxShadow: isActive ? '0 2px 8px rgba(249, 115, 22, 0.25)' : 'none',
                    border: isActive ? 'none' : `1px solid ${theme.palette.divider}`,
                    '&:hover': {
                      bgcolor: isActive ? '#EA580C' : 'rgba(0,0,0,0.04)',
                    },
                  }}
                >
                  {st.label}
                </Button>
              );
            })}
          </Box>

          {/* Urgency Indicators Legend */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: '0.78rem', color: 'text.secondary', fontWeight: 600 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#DCFCE7', border: '2px solid #16A34A' }} />
              <span>Normal &lt;15m</span>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#FEF9C3', border: '2px solid #CA8A04' }} />
              <span>Warning 15-20m</span>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#FEE2E2', border: '2px solid #DC2626' }} />
              <span>Urgent &gt;20m</span>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* KANBAN TICKET COLUMNS */}
      <Box sx={{ flex: 1, p: { xs: 2, sm: 3 }, overflowY: 'auto' }}>
        <Grid container spacing={3}>
          {/* Column 1: New Orders */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 2,
                  py: 1.2,
                  borderRadius: 3,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#F6ECE6',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#F97316' }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    New Orders
                  </Typography>
                </Box>
                <Chip
                  label={`${newOrders.length} TICKETS`}
                  size="small"
                  sx={{ bgcolor: 'background.paper', fontWeight: 800, fontSize: '0.72rem' }}
                />
              </Box>

              {/* Tickets list */}
              {newOrders.map((order) => (
                <Card
                  key={order.id}
                  sx={{
                    borderRadius: 3.5,
                    p: 2.5,
                    bgcolor: 'background.paper',
                    border: `1px solid ${theme.palette.divider}`,
                    borderTop: '5px solid #F97316',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 900 }}>
                          #{order.id}
                        </Typography>
                        <Chip
                          label={order.guestCount || '18 PAX'}
                          size="small"
                          sx={{ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#F0E6E0', fontWeight: 800, fontSize: '0.72rem' }}
                        />
                      </Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.3 }}>
                        Sched: <strong>{order.eventTime || '12:45 PM'}</strong> • {order.orderType || 'Luncheon Buffet'}
                      </Typography>
                    </Box>
                    <ElapsedTimer createdAt={order.createdAt} />
                  </Box>

                  {/* Allergen Callout (if any) */}
                  <Box
                    sx={{
                      bgcolor: '#FEE2E2',
                      color: '#B91C1C',
                      px: 1.5,
                      py: 0.8,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 2,
                      fontSize: '0.78rem',
                      fontWeight: 700,
                    }}
                  >
                    <WarningAmberIcon sx={{ fontSize: 18 }} />
                    <span>Allergen Notice: Nut Allergy & Halal Only</span>
                  </Box>

                  {/* Course Item Checklist */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                    {(order.items || []).map((item, idx) => {
                      const isDone = completedItems[`${order.id}-${idx}`];
                      return (
                        <Box
                          key={idx}
                          onClick={() => handleToggleItemCheck(order.id, idx)}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            p: 1,
                            borderRadius: 2,
                            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FCF2EB',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            opacity: isDone ? 0.45 : 1,
                            textDecoration: isDone ? 'line-through' : 'none',
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Checkbox checked={!!isDone} size="small" sx={{ p: 0.2, color: '#F97316' }} />
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              {item.quantity}x {item.name}
                            </Typography>
                          </Box>
                          {item.specialNote && (
                            <Typography variant="caption" sx={{ color: '#C2410C', fontWeight: 600, fontSize: '0.72rem' }}>
                              {item.specialNote}
                            </Typography>
                          )}
                        </Box>
                      );
                    })}
                  </Box>

                  {/* Action CTA */}
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => updateOrderStatus(order.id, 'Cooking')}
                    startIcon={<PlayArrowIcon />}
                    sx={{
                      bgcolor: '#F97316',
                      borderRadius: 9999,
                      minHeight: 46,
                      fontWeight: 800,
                      boxShadow: '0 4px 12px rgba(249, 115, 22, 0.25)',
                      '&:hover': { bgcolor: '#EA580C' },
                    }}
                  >
                    Start Cooking
                  </Button>
                </Card>
              ))}
            </Box>
          </Grid>

          {/* Column 2: In Preparation */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 2,
                  py: 1.2,
                  borderRadius: 3,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#F6ECE6',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#CEA700' }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Preparing
                  </Typography>
                </Box>
                <Chip
                  label={`${cookingOrders.length} TICKETS`}
                  size="small"
                  sx={{ bgcolor: 'background.paper', fontWeight: 800, fontSize: '0.72rem' }}
                />
              </Box>

              {/* Tickets list */}
              {cookingOrders.map((order) => (
                <Card
                  key={order.id}
                  sx={{
                    borderRadius: 3.5,
                    p: 2.5,
                    bgcolor: 'background.paper',
                    border: `1px solid ${theme.palette.divider}`,
                    borderTop: '5px solid #CEA700',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 900 }}>
                          #{order.id}
                        </Typography>
                        <Chip
                          label={order.guestCount || '25 PAX'}
                          size="small"
                          sx={{ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#F0E6E0', fontWeight: 800, fontSize: '0.72rem' }}
                        />
                      </Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.3 }}>
                        Sched: <strong>{order.eventTime || '01:15 PM'}</strong> • {order.customerName}
                      </Typography>
                    </Box>
                    <ElapsedTimer createdAt={order.createdAt} />
                  </Box>

                  {/* Course Item Checklist */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                    {(order.items || []).map((item, idx) => {
                      const isDone = completedItems[`${order.id}-${idx}`];
                      return (
                        <Box
                          key={idx}
                          onClick={() => handleToggleItemCheck(order.id, idx)}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            p: 1,
                            borderRadius: 2,
                            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FCF2EB',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            opacity: isDone ? 0.45 : 1,
                            textDecoration: isDone ? 'line-through' : 'none',
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Checkbox checked={!!isDone} size="small" sx={{ p: 0.2, color: '#CEA700' }} />
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              {item.quantity}x {item.name}
                            </Typography>
                          </Box>
                          {item.specialNote && (
                            <Typography variant="caption" sx={{ color: '#C2410C', fontWeight: 600, fontSize: '0.72rem' }}>
                              {item.specialNote}
                            </Typography>
                          )}
                        </Box>
                      );
                    })}
                  </Box>

                  {/* Action CTA */}
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => updateOrderStatus(order.id, 'Ready')}
                    startIcon={<CheckCircleIcon />}
                    sx={{
                      bgcolor: '#16A34A',
                      borderRadius: 9999,
                      minHeight: 46,
                      fontWeight: 800,
                      boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)',
                      '&:hover': { bgcolor: '#15803D' },
                    }}
                  >
                    Mark Ready for Dispatch
                  </Button>
                </Card>
              ))}
            </Box>
          </Grid>

          {/* Column 3: Ready for Dispatch */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 2,
                  py: 1.2,
                  borderRadius: 3,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#F6ECE6',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#16A34A' }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Ready for Dispatch
                  </Typography>
                </Box>
                <Chip
                  label={`${readyOrders.length} TICKETS`}
                  size="small"
                  sx={{ bgcolor: 'background.paper', fontWeight: 800, fontSize: '0.72rem' }}
                />
              </Box>

              {/* Tickets list */}
              {readyOrders.map((order) => (
                <Card
                  key={order.id}
                  sx={{
                    borderRadius: 3.5,
                    p: 2.5,
                    bgcolor: 'background.paper',
                    border: `1px solid ${theme.palette.divider}`,
                    borderTop: '5px solid #16A34A',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 900 }}>
                          #{order.id}
                        </Typography>
                        <Chip
                          label={order.guestCount || '15 PAX'}
                          size="small"
                          sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 800, fontSize: '0.72rem' }}
                        />
                      </Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.3 }}>
                        Destination: <strong>{order.deliveryAddress || 'Banquet Suite'}</strong>
                      </Typography>
                    </Box>
                    <Chip
                      label="PACKED HOT"
                      size="small"
                      sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 800 }}
                    />
                  </Box>

                  {/* Summary of items */}
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                    {(order.items || []).map((i) => `${i.quantity}x ${i.name}`).join(' • ')}
                  </Typography>

                  {/* Action CTA */}
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => updateOrderStatus(order.id, 'Delivered')}
                    startIcon={<LocalShippingIcon />}
                    sx={{
                      bgcolor: '#1F1B17',
                      borderRadius: 9999,
                      minHeight: 46,
                      fontWeight: 800,
                      '&:hover': { bgcolor: '#342F2B' },
                    }}
                  >
                    Hand Off to Courier
                  </Button>
                </Card>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
