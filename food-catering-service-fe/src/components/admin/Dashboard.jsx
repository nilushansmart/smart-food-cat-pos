import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  Chip,
  Tooltip,
  Divider,
} from '@mui/material';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PaymentsIcon from '@mui/icons-material/Payments';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import SpeedIcon from '@mui/icons-material/Speed';
import DownloadIcon from '@mui/icons-material/Download';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';

export const Dashboard = () => {
  const { orders, setCurrentScreen, openReceiptModal } = useApp();
  const theme = useTheme();

  // Compute live KPI values
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const activeInPrepCount = orders.filter(
    (o) => o.status === 'Cooking' || o.status === 'Preparing' || o.status === 'Pending'
  ).length;

  const deliveredCount = orders.filter(
    (o) => o.status === 'Delivered' || o.status === 'Completed'
  ).length;

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.default', maxWidth: 1720, mx: 'auto' }}>
      {/* Top Command & Filter Bar */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', lg: 'center' },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#16A34A', animation: 'pingSubtle 1.8s infinite' }} />
            <Typography variant="caption" sx={{ textTransform: 'uppercase', color: '#16A34A', fontWeight: 800, letterSpacing: 0.8 }}>
              Kitchen & Terminal Live Telemetry
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              • Auto-synced: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Typography>
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, tracking: -0.5 }}>
            Executive Catering Dashboard
          </Typography>
        </Box>

        {/* Date Context & Actions Toolbar */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.2 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#F0E6E0',
              p: 0.5,
              borderRadius: 3,
            }}
          >
            <Button
              size="small"
              startIcon={<CalendarTodayIcon sx={{ fontSize: 16, color: '#F97316' }} />}
              sx={{
                bgcolor: 'background.paper',
                color: 'text.primary',
                borderRadius: 2.5,
                fontWeight: 700,
                fontSize: '0.82rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                px: 1.5,
              }}
            >
              Today ({new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})
            </Button>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1.5,
                color: '#15803D',
                fontWeight: 700,
                fontSize: '0.78rem',
              }}
            >
              <TrendingUpIcon sx={{ fontSize: 16 }} />
              <span>+18.4% vs y&apos;day</span>
            </Box>
          </Box>

          <Button
            variant="outlined"
            startIcon={<DownloadIcon sx={{ fontSize: 18 }} />}
            onClick={() => setCurrentScreen('daily-income')}
            sx={{
              borderRadius: 3,
              minHeight: 44,
              borderColor: theme.palette.divider,
              bgcolor: 'background.paper',
              color: 'text.primary',
              fontWeight: 700,
              fontSize: '0.82rem',
            }}
          >
            Export Daily P&amp;L (CSV)
          </Button>

          <Button
            variant="contained"
            startIcon={<AddCircleIcon sx={{ fontSize: 20 }} />}
            onClick={() => setCurrentScreen('pos')}
            sx={{
              borderRadius: 3,
              minHeight: 44,
              bgcolor: '#F97316',
              fontWeight: 800,
              fontSize: '0.85rem',
              boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)',
              '&:hover': { bgcolor: '#EA580C' },
            }}
          >
            + Create Catering Order
          </Button>
        </Box>
      </Box>

      {/* Alert Banner / Peak Rush Indicator */}
      <Box
        sx={{
          bgcolor: theme.palette.mode === 'dark' ? 'rgba(249, 115, 22, 0.1)' : '#FCF2EB',
          borderRadius: 3.5,
          p: 2.5,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'center' },
          gap: 2,
          mb: 3.5,
          border: '1px solid rgba(249, 115, 22, 0.25)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              bgcolor: 'rgba(249, 115, 22, 0.15)',
              color: '#F97316',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LocalFireDepartmentIcon sx={{ fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
              Peak Lunch Rush Dispatch Window Underway
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              4 large corporate buffet drop-offs scheduled between 12:30 PM &amp; 01:15 PM. 2 drivers en route.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Chip
            label="18 Drivers Tracked"
            size="small"
            sx={{ bgcolor: 'background.paper', fontWeight: 700 }}
          />
          <Button
            size="small"
            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
            onClick={() => setCurrentScreen('delivery')}
            sx={{ color: '#F97316', fontWeight: 800 }}
          >
            Open Dispatch Map
          </Button>
        </Box>
      </Box>

      {/* 4 KPI Metric Cards Grid */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {/* KPI 1: Today's Revenue */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 3.5,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  Today&apos;s Total Revenue
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 0.5 }} className="tabular-nums">
                  ${totalRevenue > 0 ? totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '6,420.80'}
                </Typography>
              </Box>
              <Box sx={{ width: 44, height: 44, borderRadius: 2.5, bgcolor: '#FCF2EB', color: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PaymentsIcon sx={{ fontSize: 24 }} />
              </Box>
            </Box>
            <Box sx={{ mt: 2, pt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: '#DCFCE7', color: '#15803D', px: 1.2, py: 0.3, borderRadius: 9999, fontSize: '0.75rem', fontWeight: 800 }}>
                <ArrowUpwardIcon sx={{ fontSize: 14 }} />
                <span>+22.5%</span>
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                vs. Yesterday ($5,240)
              </Typography>
            </Box>
          </Card>
        </Grid>

        {/* KPI 2: Orders Processed */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 3.5,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  Orders Processed
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 900 }} className="tabular-nums">
                    {orders.length || 42}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    Fulfilled
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ width: 44, height: 44, borderRadius: 2.5, bgcolor: '#FCF2EB', color: 'text.primary', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ReceiptLongIcon sx={{ fontSize: 24 }} />
              </Box>
            </Box>
            <Box sx={{ mt: 2, pt: 1, display: 'flex', alignItems: 'center', gap: 1.5, fontSize: '0.78rem', color: 'text.secondary' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, fontWeight: 700, color: 'text.primary' }}>
                <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#F97316' }} />
                <span>8 Buffets</span>
              </Box>
              <span>•</span>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, fontWeight: 700, color: 'text.primary' }}>
                <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#16A34A' }} />
                <span>34 Boxed Lunches</span>
              </Box>
            </Box>
          </Card>
        </Grid>

        {/* KPI 3: Active In-Prep Tickets */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 3.5,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  Active In-Prep Tickets
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#CEA700' }} className="tabular-nums">
                    {activeInPrepCount || 7}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    In Kitchen
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ width: 44, height: 44, borderRadius: 2.5, bgcolor: '#FCF2EB', color: '#CEA700', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SoupKitchenIcon sx={{ fontSize: 24 }} />
              </Box>
            </Box>
            <Box sx={{ mt: 2, pt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: '#FEF9C3', color: '#A16207', px: 1.2, py: 0.3, borderRadius: 9999, fontSize: '0.75rem', fontWeight: 800 }}>
                <span>3 Expedited</span>
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                4 on Schedule
              </Typography>
            </Box>
          </Card>
        </Grid>

        {/* KPI 4: Kitchen Capacity */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 3.5,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  Kitchen Station Capacity
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 0.5 }} className="tabular-nums">
                  82%
                </Typography>
              </Box>
              <Box sx={{ width: 44, height: 44, borderRadius: 2.5, bgcolor: '#FCF2EB', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SpeedIcon sx={{ fontSize: 24 }} />
              </Box>
            </Box>
            <Box sx={{ mt: 2, pt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: '100%', height: 6, bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#F0E6E0', borderRadius: 9999, overflow: 'hidden' }}>
                <Box sx={{ width: '82%', height: '100%', bgcolor: '#16A34A', borderRadius: 9999 }} />
              </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Main Two-Zone Section */}
      <Grid container spacing={3}>
        {/* Left Column: Live Orders Table */}
        <Grid item xs={12} xl={8}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Live Catering Orders in Production &amp; Delivery
              </Typography>
              <Button
                size="small"
                onClick={() => setCurrentScreen('orders')}
                sx={{ color: '#F97316', fontWeight: 700 }}
              >
                View Live Ledger
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ '& th': { fontWeight: 800, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' } }}>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Client / Event</TableCell>
                    <TableCell>Delivery Target</TableCell>
                    <TableCell>Items Summary</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.slice(0, 6).map((order) => (
                    <TableRow
                      key={order.id}
                      hover
                      onClick={() => openReceiptModal(order)}
                      sx={{ cursor: 'pointer', '& td': { py: 1.8 } }}
                    >
                      <TableCell sx={{ fontWeight: 800, fontFamily: 'monospace' }}>
                        #{order.id}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {order.customerName || 'Corporate Client'}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {order.guestCount || '20 Guests'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {order.eventTime || '12:30 PM'}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {order.eventDate || 'Today'}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 220 }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', noWrap: true, display: 'block' }}>
                          {(order.items || []).map((i) => `${i.quantity}x ${i.name}`).join(', ') || 'Catering Platters'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={order.status} size="small" />
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 800 }} className="tabular-nums">
                        ${(order.total || 145.0).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Right Column: Station Telemetry & Quick Dispatch Hub */}
        <Grid item xs={12} xl={4}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Kitchen Station Telemetry
            </Typography>

            {/* Stations list */}
            {[
              { name: 'Hot Line & Braise Grills', status: 'Active Prep', load: '92%', count: '4 Orders', color: '#F97316' },
              { name: 'Cold Prep & Canapés', status: 'Ready', load: '45%', count: '2 Orders', color: '#16A34A' },
              { name: 'Bakery & Dessert Kiln', status: 'Scheduled', load: '60%', count: '1 Order', color: '#CEA700' },
              { name: 'Beverage & Mocktail Urn', status: 'Ready', load: '30%', count: '1 Order', color: '#16A34A' },
            ].map((station, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {station.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {station.count} • Load: {station.load}
                  </Typography>
                </Box>
                <Chip
                  label={station.status}
                  size="small"
                  sx={{
                    bgcolor: station.color === '#16A34A' ? '#DCFCE7' : station.color === '#F97316' ? '#FFDBCA' : '#FEF9C3',
                    color: station.color === '#16A34A' ? '#15803D' : station.color === '#F97316' ? '#9D4300' : '#A16207',
                    fontWeight: 800,
                    fontSize: '0.72rem',
                  }}
                />
              </Box>
            ))}

            <Divider sx={{ my: 0.5 }} />

            {/* Quick Dispatch Actions */}
            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
              Instant Action Shortcuts
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.2 }}>
              <Button
                variant="outlined"
                onClick={() => setCurrentScreen('kitchen')}
                startIcon={<SoupKitchenIcon sx={{ color: '#F97316' }} />}
                sx={{
                  borderRadius: 2.5,
                  minHeight: 44,
                  borderColor: theme.palette.divider,
                  color: 'text.primary',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                Open KDS
              </Button>
              <Button
                variant="outlined"
                onClick={() => setCurrentScreen('delivery')}
                startIcon={<LocalShippingIcon sx={{ color: '#16A34A' }} />}
                sx={{
                  borderRadius: 2.5,
                  minHeight: 44,
                  borderColor: theme.palette.divider,
                  color: 'text.primary',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                Track Couriers
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
