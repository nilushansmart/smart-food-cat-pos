import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  TextField,
  InputAdornment,
  Stack,
  Dialog,
  DialogContent,
  IconButton,
  Divider,
  useTheme,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedIcon from '@mui/icons-material/Verified';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import GroupsIcon from '@mui/icons-material/Groups';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useApp } from '../../context/AppContext';

export const MenuPage = () => {
  const { menuItems, categories, addToCart, cart, setCurrentScreen, cateringSettings } = useApp();
  const theme = useTheme();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Dish Customizer Modal state
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemQuantity, setItemQuantity] = useState(1);
  const [doneness, setDoneness] = useState('standard');
  const [includeChafing, setIncludeChafing] = useState(true);
  const [includeServingTongs, setIncludeServingTongs] = useState(true);
  const [specialNote, setSpecialNote] = useState('');

  const filteredItems = menuItems.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch && item.available;
  });

  const handleOpenItem = (item) => {
    setSelectedItem(item);
    setItemQuantity(1);
    setDoneness('standard');
    setIncludeChafing(true);
    setIncludeServingTongs(true);
    setSpecialNote('');
  };

  const handleAddToCartFromModal = () => {
    if (selectedItem) {
      const notes = [
        `Doneness: ${doneness === 'standard' ? 'Tender Fall-off-bone' : 'Extra Charred Crust'}`,
        includeChafing ? 'With Chafing Dish' : null,
        includeServingTongs ? 'Serving Tongs included' : null,
        specialNote.trim() ? specialNote.trim() : null,
      ]
        .filter(Boolean)
        .join(' | ');

      addToCart(selectedItem, itemQuantity, notes);
      setSelectedItem(null);
    }
  };

  const modalComputedTotal = selectedItem ? selectedItem.price * itemQuantity : 0;

  return (
    <Box sx={{ pb: 12, bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Banner */}
      <Box
        sx={{
          py: { xs: 4, md: 5 },
          bgcolor: theme.palette.mode === 'dark' ? '#181412' : '#FCF2EB',
          borderBottom: `1px solid ${theme.palette.divider}`,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'center' }, gap: 2 }}>
            <Box>
              <Chip
                label="CULINARY CATERING CATALOG"
                size="small"
                sx={{ bgcolor: '#FFDBCA', color: '#9D4300', fontWeight: 800, mb: 1 }}
              />
              <Typography variant="h3" sx={{ fontWeight: 900, tracking: -0.5 }}>
                Catering Menu &amp; Party Trays
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Gourmet party platters, slow-braised meats, aromatic rice trays &amp; dessert buffets.
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<ShoppingBagIcon />}
              onClick={() => setCurrentScreen('cart')}
              sx={{
                bgcolor: '#F97316',
                borderRadius: 9999,
                px: 3,
                minHeight: 48,
                fontWeight: 800,
                boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)',
                '&:hover': { bgcolor: '#EA580C' },
              }}
            >
              View Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Search & Category Filter Row */}
        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Search catering platters, dietary tags, desserts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              mb: 2.5,
              '& .MuiOutlinedInput-root': {
                height: 48,
                borderRadius: 3,
                bgcolor: 'background.paper',
              },
            }}
          />

          <Box className="no-scrollbar" sx={{ display: 'flex', gap: 1.2, overflowX: 'auto', pb: 0.5 }}>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <Button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  sx={{
                    borderRadius: 9999,
                    px: 2.5,
                    py: 0.8,
                    fontWeight: isSelected ? 800 : 600,
                    fontSize: '0.85rem',
                    whiteSpace: 'nowrap',
                    bgcolor: isSelected ? '#F97316' : 'background.paper',
                    color: isSelected ? '#FFFFFF' : 'text.primary',
                    border: isSelected ? 'none' : `1px solid ${theme.palette.divider}`,
                    boxShadow: isSelected ? '0 2px 8px rgba(249, 115, 22, 0.25)' : 'none',
                    '&:hover': { bgcolor: isSelected ? '#EA580C' : 'rgba(0,0,0,0.04)' },
                  }}
                >
                  {cat}
                </Button>
              );
            })}
          </Box>
        </Box>

        {/* Catalog Grid */}
        <Grid container spacing={3}>
          {filteredItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card
                sx={{
                  borderRadius: 3.5,
                  overflow: 'hidden',
                  bgcolor: 'background.paper',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                  transition: 'all 0.25s',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
                  },
                }}
              >
                <Box sx={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={item.image}
                    alt={item.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      bgcolor: 'rgba(255, 255, 255, 0.92)',
                      px: 1.2,
                      py: 0.3,
                      borderRadius: 9999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#16A34A',
                    }}
                  >
                    {item.dietary?.[0] || 'Halal'}
                  </Box>
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      bgcolor: 'rgba(31, 27, 23, 0.85)',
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

                <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.25, mb: 1 }}>
                    {item.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      mb: 2,
                      flex: 1,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.description}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                    <Typography variant="h5" sx={{ fontWeight: 900 }} className="tabular-nums">
                      ${item.price.toFixed(2)}
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => handleOpenItem(item)}
                      sx={{
                        bgcolor: '#F97316',
                        borderRadius: 9999,
                        fontWeight: 700,
                        px: 2.5,
                        '&:hover': { bgcolor: '#EA580C' },
                      }}
                    >
                      Customize
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* DISH DETAILS CUSTOMIZER MODAL (Matching Stitch dish_details_customizer) */}
      <Dialog
        open={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: 'hidden',
            bgcolor: 'background.paper',
          },
        }}
      >
        {selectedItem && (
          <>
            {/* Platter Hero Image with gradient overlay */}
            <Box sx={{ position: 'relative', height: 220, overflow: 'hidden' }}>
              <Box
                component="img"
                src={selectedItem.image}
                alt={selectedItem.name}
                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <IconButton
                onClick={() => setSelectedItem(null)}
                sx={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  bgcolor: 'rgba(0,0,0,0.5)',
                  color: '#FFFFFF',
                  '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
              <Box sx={{ position: 'absolute', bottom: 12, left: 16, display: 'flex', gap: 1 }}>
                <Chip
                  icon={<VerifiedIcon sx={{ fontSize: 14, color: '#FFFFFF !important' }} />}
                  label="Halal Certified"
                  size="small"
                  sx={{ bgcolor: '#16A34A', color: '#FFFFFF', fontWeight: 800 }}
                />
                <Chip
                  icon={<LocalFireDepartmentIcon sx={{ fontSize: 14, color: '#FFFFFF !important' }} />}
                  label="Bestseller"
                  size="small"
                  sx={{ bgcolor: '#F97316', color: '#FFFFFF', fontWeight: 800 }}
                />
              </Box>
            </Box>

            <DialogContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#F97316', fontWeight: 700, mb: 0.5 }}>
                <GroupsIcon sx={{ fontSize: 18 }} />
                <span>{selectedItem.pax || 'Platter · Serves 10–12 Guests'}</span>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mb: 1 }}>
                {selectedItem.name}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 900, color: '#F97316', mb: 2 }} className="tabular-nums">
                ${selectedItem.price.toFixed(2)} <span style={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>/ warm thermal platter</span>
              </Typography>

              {/* Culinary Notes Card */}
              <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB', mb: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', mb: 0.5 }}>
                  <RestaurantIcon sx={{ fontSize: 16, color: '#CEA700' }} />
                  <span>Catering Culinary Notes</span>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                  {selectedItem.description || 'Delivered piping warm in insulated commercial Cambro container.'}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 1.5, pt: 1, borderTop: `1px solid ${theme.palette.divider}`, fontSize: '0.75rem', color: '#16A34A', fontWeight: 700 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CheckCircleIcon sx={{ fontSize: 16 }} />
                    <span>Includes Serving Tongs</span>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CheckCircleIcon sx={{ fontSize: 16 }} />
                    <span>Thermal Retention 3h</span>
                  </Box>
                </Box>
              </Box>

              {/* Doneness Radio Group */}
              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Meat Doneness &amp; Preparation Cut
              </Typography>
              <RadioGroup value={doneness} onChange={(e) => setDoneness(e.target.value)} sx={{ mb: 2.5 }}>
                <Box sx={{ p: 1.2, borderRadius: 2, border: `1px solid ${doneness === 'standard' ? '#F97316' : theme.palette.divider}`, bgcolor: doneness === 'standard' ? 'rgba(249,115,22,0.05)' : 'transparent', mb: 1 }}>
                  <FormControlLabel
                    value="standard"
                    control={<Radio size="small" sx={{ color: '#F97316' }} />}
                    label={<Box><Typography variant="body2" sx={{ fontWeight: 700 }}>Standard Tender Fall-Off-Bone</Typography><Typography variant="caption" sx={{ color: 'text.secondary' }}>Slow braised gently, melt-in-mouth texture</Typography></Box>}
                  />
                </Box>
                <Box sx={{ p: 1.2, borderRadius: 2, border: `1px solid ${doneness === 'charred' ? '#F97316' : theme.palette.divider}`, bgcolor: doneness === 'charred' ? 'rgba(249,115,22,0.05)' : 'transparent' }}>
                  <FormControlLabel
                    value="charred"
                    control={<Radio size="small" sx={{ color: '#F97316' }} />}
                    label={<Box><Typography variant="body2" sx={{ fontWeight: 700 }}>Extra Charred Crust Finish</Typography><Typography variant="caption" sx={{ color: 'text.secondary' }}>High-heat salamander glaze finish</Typography></Box>}
                  />
                </Box>
              </RadioGroup>

              {/* Equipment Add-ons */}
              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Catering Add-ons &amp; Gear
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 2 }}>
                <FormControlLabel
                  control={<Checkbox checked={includeChafing} onChange={(e) => setIncludeChafing(e.target.checked)} color="primary" size="small" />}
                  label={<Typography variant="body2" sx={{ fontWeight: 600 }}>Commercial Wire Chafing Dish &amp; Sterno Can</Typography>}
                />
                <FormControlLabel
                  control={<Checkbox checked={includeServingTongs} onChange={(e) => setIncludeServingTongs(e.target.checked)} color="primary" size="small" />}
                  label={<Typography variant="body2" sx={{ fontWeight: 600 }}>Stainless Steel Serving Tongs (Complimentary)</Typography>}
                />
              </Box>

              {/* Quantity Stepper & Add CTA */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                {/* Stepper */}
                <Box sx={{ display: 'flex', alignItems: 'center', border: `1px solid ${theme.palette.divider}`, borderRadius: 9999, p: 0.5 }}>
                  <IconButton size="small" onClick={() => setItemQuantity(Math.max(1, itemQuantity - 1))}>
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography variant="body1" sx={{ fontWeight: 800, px: 2 }} className="tabular-nums">
                    {itemQuantity}
                  </Typography>
                  <IconButton size="small" onClick={() => setItemQuantity(itemQuantity + 1)} sx={{ color: '#F97316' }}>
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>

                {/* Confirm Button */}
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleAddToCartFromModal}
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    minHeight: 52,
                    borderRadius: 9999,
                    bgcolor: '#F97316',
                    fontWeight: 900,
                    fontSize: '1rem',
                    boxShadow: '0 4px 14px rgba(249, 115, 22, 0.35)',
                    '&:hover': { bgcolor: '#EA580C' },
                  }}
                >
                  Add to Order • ${modalComputedTotal.toFixed(2)}
                </Button>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};
