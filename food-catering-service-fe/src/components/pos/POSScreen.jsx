import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  TextField,
  Chip,
  InputAdornment,
  useTheme,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import EditNoteIcon from '@mui/icons-material/EditNote';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import CallIcon from '@mui/icons-material/Call';
import ScheduleIcon from '@mui/icons-material/Schedule';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RemoveIcon from '@mui/icons-material/Remove';
import { useApp } from '../../context/AppContext';
import { MobileCartDrawer } from './CartDrawer';
import { NumberCounter } from '../common/NumberCounter';

export const POSScreen = () => {
  const {
    menuItems,
    categories,
    addToCart,
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    createOrder,
    cateringSettings,
    openReceiptModal,
  } = useApp();
  const theme = useTheme();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPackageFilter, setSelectedPackageFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  // Client info for draft register order
  const [clientName, setClientName] = useState('Marcus Vance (Apex Tech Gala)');
  const [clientPhone, setClientPhone] = useState('+1 (555) 019-2834');
  const [deliverySchedule, setDeliverySchedule] = useState('Tomorrow, 11:30 AM');

  // Note dialog state for custom item notes
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [itemForNote, setItemForNote] = useState(null);
  const [noteText, setNoteText] = useState('');

  // Floating toast feedback state
  const [toastMessage, setToastMessage] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  // Animated clicked card ID for pulse animation
  const [pulsingCardId, setPulsingCardId] = useState(null);

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch && item.available;
  });

  const handleQuickAdd = (item) => {
    setPulsingCardId(item.id);
    addToCart(item, 1, '');
    setToastMessage(`Added: ${item.name}`);
    setToastOpen(true);
    setTimeout(() => setPulsingCardId(null), 300);
  };

  const handleOpenNoteDialog = (item) => {
    setItemForNote(item);
    setNoteText('');
    setNoteDialogOpen(true);
  };

  const handleAddWithNote = () => {
    if (itemForNote) {
      addToCart(itemForNote, 1, noteText.trim());
      setToastMessage(`Added with note: ${itemForNote.name}`);
      setToastOpen(true);
      setNoteDialogOpen(false);
      setItemForNote(null);
      setNoteText('');
    }
  };

  // Calculations
  const itemsSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const setupChafingFee = cart.length > 0 ? 45.0 : 0.0;
  const taxRate = cateringSettings?.taxRate || 0.085;
  const taxAmount = (itemsSubtotal + setupChafingFee) * taxRate;
  const grandTotal = itemsSubtotal + setupChafingFee + taxAmount;
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleConfirmOrder = () => {
    if (cart.length === 0) return;
    createOrder({
      customerName: clientName,
      customerPhone: clientPhone,
      deliveryAddress: 'Banquet Hall 4A, Apex Tech Tower',
      eventDate: new Date().toISOString().split('T')[0],
      eventTime: '11:30 AM',
      orderType: 'Banquet Delivery',
      notes: 'Chafing dish setup & warm thermal delivery included.',
    });
  };

  return (
    <Box sx={{ display: 'flex', height: '100%', overflow: 'hidden', bgcolor: 'background.default' }}>
      {/* Left/Center Area: Menu & Items (Zone 1 & 2) */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflowY: 'auto',
          p: { xs: 2, sm: 3 },
          pb: { xs: 12, md: 3 },
        }}
      >
        {/* ZONE 1: TOP SEARCH & FILTER BAR */}
        <Box
          sx={{
            bgcolor: 'background.paper',
            borderRadius: 3.5,
            p: { xs: 2, sm: 2.5 },
            mb: 2.5,
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          {/* Search Row with Package Quick Toggles */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'stretch', md: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              mb: 2,
            }}
          >
            {/* Search Input */}
            <TextField
              fullWidth
              placeholder="Search catering menu items, dietary tags, packages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    {searchQuery ? (
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    ) : (
                      <Box
                        sx={{
                          bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#F0E6E0',
                          px: 1,
                          py: 0.3,
                          borderRadius: 1.5,
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'text.secondary',
                        }}
                      >
                        ⌘K
                      </Box>
                    )}
                  </InputAdornment>
                ),
              }}
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  height: 48,
                  borderRadius: 3,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
                },
              }}
            />

            {/* Event Package Quick Toggles */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.8,
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
                p: 0.5,
                borderRadius: 3,
                overflowX: 'auto',
              }}
            >
              {[
                { label: 'Buffet Sets', key: 'Buffet' },
                { label: 'Individual Bento', key: 'Bento' },
                { label: 'Cocktail Platters', key: 'Platters' },
              ].map((pkg) => {
                const isActive = selectedPackageFilter === pkg.key;
                return (
                  <Button
                    key={pkg.key}
                    size="small"
                    onClick={() =>
                      setSelectedPackageFilter(isActive ? 'All' : pkg.key)
                    }
                    sx={{
                      borderRadius: 2.5,
                      px: 2,
                      py: 0.8,
                      minHeight: 38,
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      whiteSpace: 'nowrap',
                      bgcolor: isActive ? '#FFFFFF' : 'transparent',
                      color: isActive ? '#F97316' : 'text.secondary',
                      boxShadow: isActive ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                      '&:hover': {
                        bgcolor: isActive ? '#FFFFFF' : 'rgba(0,0,0,0.04)',
                      },
                    }}
                  >
                    {pkg.label}
                  </Button>
                );
              })}
            </Box>
          </Box>

          {/* Category Filter Chips with counts */}
          <Box
            className="no-scrollbar"
            sx={{
              display: 'flex',
              gap: 1.2,
              overflowX: 'auto',
              pb: 0.5,
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? menuItems.length
                  : menuItems.filter((i) => i.category === cat).length;

              return (
                <Button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  sx={{
                    borderRadius: 9999,
                    px: 2.2,
                    py: 0.8,
                    minHeight: 40,
                    fontWeight: isSelected ? 700 : 500,
                    fontSize: '0.85rem',
                    whiteSpace: 'nowrap',
                    bgcolor: isSelected
                      ? '#F97316'
                      : theme.palette.mode === 'dark'
                      ? 'rgba(255,255,255,0.05)'
                      : '#FCF2EB',
                    color: isSelected ? '#FFFFFF' : 'text.primary',
                    border: isSelected ? 'none' : `1px solid ${theme.palette.divider}`,
                    boxShadow: isSelected ? '0 3px 10px rgba(249, 115, 22, 0.3)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    '&:hover': {
                      bgcolor: isSelected ? '#EA580C' : theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : '#F0E6E0',
                    },
                  }}
                >
                  <span>{cat}</span>
                  <Box
                    component="span"
                    sx={{
                      bgcolor: isSelected
                        ? 'rgba(255,255,255,0.25)'
                        : theme.palette.mode === 'dark'
                        ? 'rgba(255,255,255,0.1)'
                        : '#EAE1DA',
                      color: isSelected ? '#FFFFFF' : 'text.secondary',
                      px: 1,
                      py: 0.1,
                      borderRadius: 9999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                    }}
                  >
                    {count}
                  </Box>
                </Button>
              );
            })}
          </Box>
        </Box>

        {/* ZONE 2: CENTRAL CATALOG GRID */}
        {filteredItems.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 700 }}>
              No dishes found matching &quot;{searchQuery}&quot;
            </Typography>
            <Button
              variant="text"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedPackageFilter('All');
              }}
              sx={{ mt: 1, color: '#F97316', fontWeight: 700 }}
            >
              Reset filters
            </Button>
          </Box>
        ) : (
          <Grid container spacing={{ xs: 2, sm: 2.5 }}>
            {filteredItems.map((item) => {
              const isPulsing = pulsingCardId === item.id;
              const cartItem = cart.find((c) => c.id === item.id);

              return (
                <Grid item xs={12} sm={6} lg={4} xl={3} key={item.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3.5,
                      overflow: 'hidden',
                      bgcolor: 'background.paper',
                      border: cartItem
                        ? '2px solid #F97316'
                        : `1px solid ${theme.palette.divider}`,
                      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: isPulsing ? 'scale(0.97)' : 'scale(1)',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 24px rgba(120, 113, 108, 0.12)',
                      },
                    }}
                  >
                    {/* Food Image Container */}
                    <Box sx={{ position: 'relative', width: '100%', height: 160, overflow: 'hidden', bgcolor: '#F6ECE6' }}>
                      <CardMedia
                        component="img"
                        height="160"
                        image={item.image}
                        alt={item.name}
                        sx={{
                          objectFit: 'cover',
                          transition: 'transform 0.4s ease',
                          '&:hover': {
                            transform: 'scale(1.06)',
                          },
                        }}
                      />
                      {/* Dietary Tag (Top Left) */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                          bgcolor: 'rgba(255, 255, 255, 0.92)',
                          backdropFilter: 'blur(8px)',
                          px: 1.2,
                          py: 0.3,
                          borderRadius: 9999,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: '#16A34A',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                        }}
                      >
                        {item.dietary?.[0] || 'Halal'}
                      </Box>

                      {/* Servings pax capacity (Bottom Right) */}
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 8,
                          right: 8,
                          bgcolor: 'rgba(31, 27, 23, 0.85)',
                          backdropFilter: 'blur(6px)',
                          color: '#FFFFFF',
                          px: 1.2,
                          py: 0.3,
                          borderRadius: 2,
                          fontSize: '0.72rem',
                          fontWeight: 600,
                        }}
                      >
                        {item.pax || 'Serves 10-12 pax'}
                      </Box>
                    </Box>

                    {/* Card Body */}
                    <CardContent sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          lineHeight: 1.25,
                          mb: 0.5,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontSize: '0.8rem',
                          mb: 1.5,
                          flex: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.description}
                      </Typography>

                      {/* Price & Add Button Row */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', pt: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 800, color: 'text.primary' }}
                          className="tabular-nums"
                        >
                          {cateringSettings?.currency || '$'}{item.price.toFixed(2)}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 0.8, alignItems: 'center' }}>
                          <IconButton
                            size="small"
                            onClick={() => handleOpenNoteDialog(item)}
                            sx={{
                              border: `1px solid ${theme.palette.divider}`,
                              borderRadius: 2.5,
                              p: 0.7,
                              color: 'text.secondary',
                            }}
                            title="Add special instructions note"
                          >
                            <EditNoteIcon sx={{ fontSize: 18 }} />
                          </IconButton>

                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleQuickAdd(item)}
                            startIcon={<AddIcon sx={{ fontSize: 16 }} />}
                            sx={{
                              minHeight: 40,
                              borderRadius: 9999,
                              px: 2,
                              bgcolor: '#F97316',
                              fontWeight: 700,
                              fontSize: '0.85rem',
                              boxShadow: '0 2px 8px rgba(249, 115, 22, 0.25)',
                              '&:hover': {
                                bgcolor: '#EA580C',
                              },
                              '&:active': {
                                transform: 'scale(0.95)',
                              },
                            }}
                          >
                            Add
                          </Button>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>

      {/* ZONE 3: RIGHT CART & ORDER BUILDER PANEL (Fixed 380px Desktop) */}
      <Box
        component="aside"
        sx={{
          width: { md: 380, lg: 400 },
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          bgcolor: 'background.paper',
          borderLeft: `1px solid ${theme.palette.divider}`,
          height: '100%',
          overflow: 'hidden',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.03)',
        }}
      >
        {/* Order Header */}
        <Box
          sx={{
            p: 2.5,
            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FCF2EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Box>
            <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, color: 'text.secondary', fontWeight: 700 }}>
              Active Order
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              #CP-2024-884
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#EAE1DA',
              px: 1.5,
              py: 0.5,
              borderRadius: 9999,
            }}
          >
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#CEA700' }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Draft · Catering
            </Typography>
          </Box>
        </Box>

        {/* Customer & Event Logistics Form Card */}
        <Box sx={{ p: 2, bgcolor: 'background.paper', borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
              p: 1.2,
              borderRadius: 2.5,
              mb: 1.2,
            }}
          >
            <PersonIcon sx={{ color: '#F97316', fontSize: 20 }} />
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 600 }}>
                Client / Event
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, truncate: true }}>
                {clientName}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
                px: 1.2,
                py: 0.8,
                borderRadius: 2,
              }}
            >
              <CallIcon sx={{ color: 'text.secondary', fontSize: 16 }} />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Phone
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', noWrap: true }}>
                  {clientPhone}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
                px: 1.2,
                py: 0.8,
                borderRadius: 2,
              }}
            >
              <ScheduleIcon sx={{ color: 'text.secondary', fontSize: 16 }} />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  Delivery
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', noWrap: true }}>
                  {deliverySchedule}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Line Items Section (Scrollable Area) */}
        <Box sx={{ flex: 1, p: 2, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 0.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Order Items ({cart.length})
            </Typography>
            <Typography variant="caption" sx={{ color: '#F97316', fontWeight: 800 }}>
              {totalCartCount} Items Total
            </Typography>
          </Box>

          {cart.length === 0 ? (
            <Box sx={{ my: 'auto', textAlign: 'center', py: 6, color: 'text.secondary' }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                No dishes added yet
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                Tap items on the catalog grid to build the catering booking.
              </Typography>
            </Box>
          ) : (
            cart.map((item, idx) => (
              <Box
                key={`${item.id}-${idx}`}
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                  transition: 'background-color 0.2s',
                  '&:hover': {
                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#F6ECE6',
                  },
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box sx={{ minWidth: 0, pr: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                      {item.name}
                    </Typography>
                    {item.specialNote && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#C2410C',
                          fontWeight: 700,
                          bgcolor: 'rgba(249, 115, 22, 0.1)',
                          px: 1,
                          py: 0.2,
                          borderRadius: 1,
                          display: 'inline-block',
                          mt: 0.5,
                        }}
                      >
                        Note: {item.specialNote}
                      </Typography>
                    )}
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 800 }} className="tabular-nums">
                    {cateringSettings?.currency || '$'}{(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>

                {/* Price each & Pill Stepper */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {cateringSettings?.currency || '$'}{item.price.toFixed(2)} each
                  </Typography>

                  {/* Pill Stepper */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      bgcolor: 'background.paper',
                      borderRadius: 9999,
                      p: 0.3,
                      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <IconButton
                      size="small"
                      onClick={() => updateCartQuantity(item.id, item.specialNote, -1)}
                      sx={{ width: 28, height: 28, p: 0.2, '&:active': { transform: 'scale(0.9)' } }}
                    >
                      <RemoveIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    <Typography variant="body2" sx={{ fontWeight: 800, px: 1.2 }} className="tabular-nums">
                      {item.quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => updateCartQuantity(item.id, item.specialNote, 1)}
                      sx={{ width: 28, height: 28, p: 0.2, color: '#F97316', '&:active': { transform: 'scale(0.9)' } }}
                    >
                      <AddIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            ))
          )}
        </Box>

        {/* Bill Calculation & Actions Sticky Footer */}
        <Box
          sx={{
            p: 2.5,
            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FCF2EB',
            borderTop: `1px solid ${theme.palette.divider}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.8,
          }}
        >
          {/* Breakdown Numbers */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, fontSize: '0.85rem', color: 'text.secondary' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Items Subtotal</span>
              <span className="tabular-nums" style={{ fontWeight: 700, color: theme.palette.text.primary }}>
                {cateringSettings?.currency || '$'}{itemsSubtotal.toFixed(2)}
              </span>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Catering Setup & Chafing Fee</span>
              <span className="tabular-nums" style={{ fontWeight: 700, color: theme.palette.text.primary }}>
                {cateringSettings?.currency || '$'}{setupChafingFee.toFixed(2)}
              </span>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Tax ({(taxRate * 100).toFixed(1)}%)</span>
              <span className="tabular-nums" style={{ fontWeight: 700, color: theme.palette.text.primary }}>
                {cateringSettings?.currency || '$'}{taxAmount.toFixed(2)}
              </span>
            </Box>

            <Box sx={{ height: 1, bgcolor: theme.palette.divider, my: 0.5 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  Grand Total
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Includes setup and service taxes
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, color: '#F97316' }} className="tabular-nums">
                {cateringSettings?.currency || '$'}{grandTotal.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          {/* Primary Touch Action CTA (56px) */}
          <Button
            variant="contained"
            fullWidth
            disabled={cart.length === 0}
            onClick={handleConfirmOrder}
            endIcon={<ArrowForwardIcon sx={{ fontSize: 22 }} />}
            sx={{
              minHeight: 56,
              borderRadius: 9999,
              bgcolor: '#F97316',
              fontSize: '1rem',
              fontWeight: 800,
              boxShadow: '0 8px 24px rgba(249, 115, 22, 0.35)',
              transition: 'all 0.15s ease',
              '&:hover': {
                bgcolor: '#EA580C',
              },
              '&:active': {
                transform: 'scale(0.98)',
              },
            }}
          >
            Confirm & Generate Receipt
          </Button>

          {/* Secondary Register Actions */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<PauseCircleIcon sx={{ fontSize: 18 }} />}
              sx={{
                height: 44,
                borderRadius: 2.5,
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.8rem',
              }}
            >
              Park Order
            </Button>
            <Button
              variant="outlined"
              onClick={clearCart}
              disabled={cart.length === 0}
              startIcon={<DeleteSweepIcon sx={{ fontSize: 18, color: '#DC2626' }} />}
              sx={{
                height: 44,
                borderRadius: 2.5,
                borderColor: 'rgba(220, 38, 38, 0.25)',
                color: '#DC2626',
                fontWeight: 700,
                fontSize: '0.8rem',
                bgcolor: 'rgba(220, 38, 38, 0.04)',
                '&:hover': {
                  bgcolor: 'rgba(220, 38, 38, 0.08)',
                  borderColor: '#DC2626',
                },
              }}
            >
              Clear Cart
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Mobile Sticky Cart Bar (Shown on small screens) */}
      {cart.length > 0 && (
        <Box
          sx={{
            display: { xs: 'block', md: 'none' },
            position: 'fixed',
            bottom: 74,
            left: 16,
            right: 16,
            zIndex: 1050,
          }}
        >
          <Box
            onClick={() => setMobileCartOpen(true)}
            sx={{
              bgcolor: '#1F1B17',
              color: '#FFFFFF',
              borderRadius: 4,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              cursor: 'pointer',
              transition: 'transform 0.15s ease',
              '&:active': { transform: 'scale(0.98)' },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  bgcolor: '#F97316',
                  color: '#FFFFFF',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                }}
              >
                {totalCartCount}
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'block' }}>
                  View Cart
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }} className="tabular-nums">
                  ${grandTotal.toFixed(2)}
                </Typography>
              </Box>
            </Box>

            <Button
              variant="contained"
              size="small"
              sx={{
                bgcolor: '#F97316',
                borderRadius: 9999,
                fontWeight: 700,
                px: 2,
                '&:hover': { bgcolor: '#EA580C' },
              }}
            >
              Checkout
            </Button>
          </Box>
        </Box>
      )}

      {/* Mobile Bottom Sheet Cart Drawer */}
      <MobileCartDrawer open={mobileCartOpen} onClose={() => setMobileCartOpen(false)} />

      {/* Item Note Modal Dialog */}
      <Dialog
        open={noteDialogOpen}
        onClose={() => setNoteDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5 } }}
      >
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>
          Special Instructions Note
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>
            Adding note for <strong>{itemForNote?.name}</strong>:
          </Typography>
          <TextField
            autoFocus
            fullWidth
            multiline
            rows={3}
            placeholder="e.g. Extra garlic sauce in tub, allergy notes, mild spice..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setNoteDialogOpen(false)} sx={{ color: 'text.secondary', fontWeight: 600 }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAddWithNote}
            sx={{ bgcolor: '#F97316', borderRadius: 2.5, fontWeight: 700, '&:hover': { bgcolor: '#EA580C' } }}
          >
            Add to Order
          </Button>
        </DialogActions>
      </Dialog>

      {/* Animated Floating Toast for Quick Feedback */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={1800}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          icon={<CheckCircleIcon sx={{ color: '#7CF994' }} />}
          sx={{
            bgcolor: '#342F2B',
            color: '#F9EFE8',
            borderRadius: 9999,
            px: 2.5,
            fontWeight: 600,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        >
          {toastMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};
