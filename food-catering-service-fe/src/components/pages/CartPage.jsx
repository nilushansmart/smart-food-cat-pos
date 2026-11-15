import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Button,
  IconButton,
  Stack,
  Divider,
  TextField,
  Chip,
  useTheme,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import ScheduleIcon from '@mui/icons-material/Schedule';
import AlarmIcon from '@mui/icons-material/Alarm';
import PinDropIcon from '@mui/icons-material/PinDrop';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';
import { useApp } from '../../context/AppContext';

export const CartPage = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cateringSettings,
    createOrder,
    setCurrentScreen,
    currentUser,
  } = useApp();
  const theme = useTheme();

  // Event Dispatch Profile
  const [eventName, setEventName] = useState('Apex Tech Gala 2024');
  const [venueAddress, setVenueAddress] = useState('450 Market St, Suite 800, San Francisco, CA');
  const [hostName, setHostName] = useState('Marcus Vance');
  const [hostPhone, setHostPhone] = useState('+1 (555) 019-2834');
  const [unloadingNotes, setUnloadingNotes] = useState('Dock Gate #4491, check in with security, use freight elevator B directly to 8th floor banquet staging.');

  // Equipment add-ons
  const [chafingDishes, setChafingDishes] = useState(true);
  const [bambooCutlery, setBambooCutlery] = useState(true);

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const logisticsFee = subtotal > 0 ? 45.0 : 0.0;
  const taxRate = cateringSettings?.taxRate || 0.085;
  const tax = (subtotal + logisticsFee) * taxRate;
  const grandTotal = subtotal + logisticsFee + tax;
  const depositDueNow = grandTotal * 0.5;
  const balanceDueOnEvent = grandTotal * 0.5;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    createOrder({
      customerName: hostName,
      customerPhone: hostPhone,
      deliveryAddress: `${venueAddress} (Event: ${eventName})`,
      eventDate: new Date().toISOString().split('T')[0],
      eventTime: '11:30 AM – 12:00 PM',
      orderType: 'Event Catering Delivery',
      notes: `${unloadingNotes} | Chafing: ${chafingDishes ? 'Yes' : 'No'}`,
    });
  };

  return (
    <Box sx={{ pb: 12, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 4 } }}>
        {/* Screen Title & Delivery Countdown Banner */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Box>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', color: '#F97316', fontWeight: 800, letterSpacing: 1 }}>
                Review Order
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, tracking: -0.5 }}>
                Event Catering Cart
              </Typography>
            </Box>
            <Chip
              label={`${cart.reduce((s, i) => s + i.quantity, 0)} Line Items`}
              sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 800 }}
            />
          </Box>

          {/* Time Window Pill Banner */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 2,
              borderRadius: 3,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : '#F0E6E0',
              boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: '#FFDBCA', color: '#9D4300', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ScheduleIcon sx={{ fontSize: 20 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 600 }}>
                  Delivery Window Target
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                  Today, 11:30 AM – 12:00 PM
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, bgcolor: 'background.paper', px: 1.5, py: 0.5, borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <AlarmIcon sx={{ color: '#F97316', fontSize: 18 }} />
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#F97316' }}>
                42m left
              </Typography>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={3.5}>
          {/* Left Column: Event Profile & Items */}
          <Grid item xs={12} lg={7}>
            <Stack spacing={3}>
              {/* Event Dispatch Profile Card */}
              <Card sx={{ p: 2.5, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CorporateFareIcon sx={{ color: '#F97316' }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                      Event Dispatch Profile
                    </Typography>
                  </Box>
                  <Button size="small" startIcon={<EditIcon sx={{ fontSize: 16 }} />} sx={{ color: '#F97316', fontWeight: 700 }}>
                    Edit
                  </Button>
                </Box>

                <Stack spacing={1.8}>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <PinDropIcon sx={{ color: 'text.secondary', fontSize: 20, mt: 0.2 }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        Venue Address
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {venueAddress}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <PersonPinIcon sx={{ color: 'text.secondary', fontSize: 20, mt: 0.2 }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        On-Site Host &amp; Contact
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {hostName} • <span className="tabular-nums">{hostPhone}</span>
                      </Typography>
                    </Box>
                  </Box>

                  {/* Unloading Gate Instructions */}
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2.5,
                      bgcolor: theme.palette.mode === 'dark' ? 'rgba(249, 115, 22, 0.08)' : '#FCF2EB',
                      display: 'flex',
                      gap: 1.5,
                      alignItems: 'flex-start',
                    }}
                  >
                    <LocalShippingIcon sx={{ color: '#F97316', fontSize: 20, mt: 0.2 }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: '#9D4300', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block' }}>
                        Unloading Instructions
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        {unloadingNotes}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Card>

              {/* Line Items List */}
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>
                  Catering Packages &amp; Platters ({cart.length})
                </Typography>

                {cart.length === 0 ? (
                  <Card sx={{ p: 4, textAlign: 'center', borderRadius: 3.5 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      Your catering cart is currently empty.
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => setCurrentScreen('menu')}
                      sx={{ bgcolor: '#F97316', borderRadius: 9999, fontWeight: 700 }}
                    >
                      Browse Menu Catalog
                    </Button>
                  </Card>
                ) : (
                  <Stack spacing={1.5}>
                    {cart.map((item, idx) => (
                      <Card
                        key={`${item.id}-${idx}`}
                        sx={{
                          p: 2,
                          borderRadius: 3.5,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                        }}
                      >
                        <Box
                          component="img"
                          src={item.image}
                          alt={item.name}
                          sx={{ width: 72, height: 72, borderRadius: 2.5, objectFit: 'cover' }}
                        />
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                            {item.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.3 }}>
                            {item.pax || 'Serves 10-12 pax'} • ${item.price.toFixed(2)} each
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 800, color: '#F97316', mt: 0.5 }} className="tabular-nums">
                            ${(item.price * item.quantity).toFixed(2)}
                          </Typography>
                        </Box>

                        {/* Stepper */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <IconButton
                            size="small"
                            onClick={() => updateCartQuantity(item.id, item.specialNote, -1)}
                            sx={{ border: `1px solid ${theme.palette.divider}`, width: 32, height: 32 }}
                          >
                            <RemoveIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                          <Typography variant="body2" sx={{ fontWeight: 800, px: 0.5 }} className="tabular-nums">
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => updateCartQuantity(item.id, item.specialNote, 1)}
                            sx={{ border: `1px solid ${theme.palette.divider}`, width: 32, height: 32, color: '#F97316' }}
                          >
                            <AddIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => removeFromCart(item.id, item.specialNote)}
                            sx={{ color: '#DC2626', ml: 0.5 }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Card>
                    ))}
                  </Stack>
                )}
              </Box>
            </Stack>
          </Grid>

          {/* Right Column: Pricing Breakdown & 50% Deposit */}
          <Grid item xs={12} lg={5}>
            <Card sx={{ p: 3, borderRadius: 3.5, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              <Typography variant="h6" sx={{ fontWeight: 900, mb: 2 }}>
                Catering Billing Summary
              </Typography>

              {/* Equipment checkboxes */}
              <Box sx={{ mb: 2.5, p: 2, borderRadius: 2.5, bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FCF2EB' }}>
                <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5, color: 'text.secondary', display: 'block', mb: 1 }}>
                  Catering Equipment &amp; Service
                </Typography>
                <FormControlLabel
                  control={<Checkbox checked={chafingDishes} onChange={(e) => setChafingDishes(e.target.checked)} color="primary" size="small" />}
                  label={<Typography variant="body2" sx={{ fontWeight: 600 }}>Commercial Chafing Dishes &amp; Sternos (Included)</Typography>}
                />
                <FormControlLabel
                  control={<Checkbox checked={bambooCutlery} onChange={(e) => setBambooCutlery(e.target.checked)} color="primary" size="small" />}
                  label={<Typography variant="body2" sx={{ fontWeight: 600 }}>Bamboo Eco Cutlery &amp; Napkin Packs (Complimentary)</Typography>}
                />
              </Box>

              {/* Numbers */}
              <Stack spacing={1} sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Catering Packages Subtotal</span>
                  <span style={{ fontWeight: 700, color: theme.palette.text.primary }} className="tabular-nums">${subtotal.toFixed(2)}</span>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Catering Logistics &amp; Setup Surcharge</span>
                  <span style={{ fontWeight: 700, color: theme.palette.text.primary }} className="tabular-nums">${logisticsFee.toFixed(2)}</span>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>State Tax (8.5%)</span>
                  <span style={{ fontWeight: 700, color: theme.palette.text.primary }} className="tabular-nums">${tax.toFixed(2)}</span>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    Grand Total
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#F97316' }} className="tabular-nums">
                    ${grandTotal.toFixed(2)}
                  </Typography>
                </Box>

                {/* 50% Deposit Breakdown */}
                <Box sx={{ mt: 1.5, p: 1.5, borderRadius: 2, bgcolor: '#DCFCE7', color: '#15803D' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                    <span>50% Booking Deposit Due Now</span>
                    <span className="tabular-nums">${depositDueNow.toFixed(2)}</span>
                  </Box>
                  <Typography variant="caption" sx={{ color: '#14532D', display: 'block', mt: 0.3 }}>
                    Remaining 50% (${balanceDueOnEvent.toFixed(2)}) auto-settled upon arrival.
                  </Typography>
                </Box>
              </Stack>

              {/* Big 56px CTA */}
              <Button
                variant="contained"
                fullWidth
                disabled={cart.length === 0}
                onClick={handleCheckout}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  minHeight: 56,
                  borderRadius: 9999,
                  bgcolor: '#F97316',
                  fontWeight: 900,
                  fontSize: '1.05rem',
                  boxShadow: '0 8px 24px rgba(249, 115, 22, 0.35)',
                  '&:hover': { bgcolor: '#EA580C' },
                }}
              >
                Pay 50% Deposit &amp; Confirm Booking
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
