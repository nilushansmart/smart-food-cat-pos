import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  Grid,
  Button,
  TextField,
  Switch,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CardMedia,
  CardContent,
  useTheme,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import TuneIcon from '@mui/icons-material/Tune';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import DonutLargeIcon from '@mui/icons-material/DonutLarge';
import PaymentsIcon from '@mui/icons-material/Payments';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import { useApp } from '../../context/AppContext';

export const MenuManagement = () => {
  const {
    menuItems,
    categories,
    addMenuItem,
    updateMenuItem,
    toggleItemAvailability,
    deleteMenuItem,
    cateringSettings,
  } = useApp();

  const theme = useTheme();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Rice',
    price: '',
    cost: '',
    description: '',
    image: '',
    pax: 'Serves 10-12 pax',
  });

  const filteredItems = menuItems.filter((item) => {
    return selectedCategory === 'All' || item.category === selectedCategory;
  });

  const handleOpenAddDialog = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'Rice',
      price: '',
      cost: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80',
      pax: 'Serves 10-12 pax',
    });
    setDialogOpen(true);
  };

  const handleOpenEditDialog = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price.toString(),
      cost: (item.price * 0.294).toFixed(2),
      description: item.description || '',
      image: item.image || '',
      pax: item.pax || 'Serves 10-12 pax',
    });
    setDialogOpen(true);
  };

  const handleSaveItem = () => {
    if (!formData.name.trim() || !formData.price) return;

    if (editingItem) {
      updateMenuItem(editingItem.id, {
        name: formData.name.trim(),
        category: formData.category,
        price: parseFloat(formData.price),
        description: formData.description.trim(),
        image: formData.image.trim(),
        pax: formData.pax.trim(),
      });
    } else {
      addMenuItem({
        name: formData.name.trim(),
        category: formData.category,
        price: parseFloat(formData.price),
        description: formData.description.trim(),
        image: formData.image.trim(),
        pax: formData.pax.trim(),
        available: true,
      });
    }
    setDialogOpen(false);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.default', maxWidth: 1720, mx: 'auto' }}>
      {/* Top Action Bar & Breadcrumbs */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontSize: '0.85rem', mb: 0.5 }}>
          <span>Menu &amp; Culinary Inventory</span>
          <span>/</span>
          <span style={{ fontWeight: 700, color: theme.palette.text.primary }}>Recipe Costing &amp; Menu Engineering</span>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', lg: 'center' },
            gap: 2,
            pt: 0.5,
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              <Typography variant="h4" sx={{ fontWeight: 900, tracking: -0.5 }}>
                Menu Costing &amp; Profit Yield
              </Typography>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.8,
                  bgcolor: '#DCFCE7',
                  color: '#15803D',
                  px: 1.5,
                  py: 0.3,
                  borderRadius: 9999,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                }}
              >
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#16A34A', animation: 'pingSubtle 1.8s infinite' }} />
                Live Central Kitchen Pricing · Real-time sync
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.2 }}>
            <Button
              variant="outlined"
              startIcon={<TuneIcon sx={{ fontSize: 18 }} />}
              sx={{
                borderRadius: 2.5,
                minHeight: 44,
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.82rem',
                bgcolor: 'background.paper',
              }}
            >
              Bulk Price Adjustment
            </Button>
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon sx={{ fontSize: 18 }} />}
              sx={{
                borderRadius: 2.5,
                minHeight: 44,
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.82rem',
                bgcolor: 'background.paper',
              }}
            >
              Export Food Cost Sheet
            </Button>
            <Button
              variant="contained"
              onClick={handleOpenAddDialog}
              startIcon={<AddIcon />}
              sx={{
                borderRadius: 9999,
                minHeight: 44,
                bgcolor: '#F97316',
                fontWeight: 800,
                fontSize: '0.85rem',
                boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)',
                '&:hover': { bgcolor: '#EA580C' },
              }}
            >
              Add New Catering Dish
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Culinary & Financial KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {/* KPI 1: Active Items */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Active Menu Items
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: '#FCF2EB', color: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <RestaurantMenuIcon sx={{ fontSize: 20 }} />
              </Box>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }} className="tabular-nums">
              {menuItems.length} Dishes
            </Typography>
            <Typography variant="caption" sx={{ color: '#16A34A', fontWeight: 700, mt: 1, display: 'block' }}>
              {menuItems.filter((i) => i.available).length} Live In-Stock
            </Typography>
          </Card>
        </Grid>

        {/* KPI 2: Weighted Food Cost (FC%) */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Weighted Food Cost (FC%)
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: '#DCFCE7', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <DonutLargeIcon sx={{ fontSize: 20 }} />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#15803D' }} className="tabular-nums">
                29.4%
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                / Target &le;32%
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#15803D', mt: 1, fontSize: '0.75rem', fontWeight: 700 }}>
              <TrendingDownIcon sx={{ fontSize: 16 }} />
              <span>-1.8% vs last month (Optimized)</span>
            </Box>
          </Card>
        </Grid>

        {/* KPI 3: Gross Menu Profit Potential */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Gross Menu Profit Potential
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: '#FFDBCA', color: '#9D4300', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PaymentsIcon sx={{ fontSize: 20 }} />
              </Box>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }} className="tabular-nums">
              70.6% Margin
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
              $182.40 Avg Gross Margin per Platter
            </Typography>
          </Card>
        </Grid>

        {/* KPI 4: Ingredient Volatility */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Ingredient Cost Volatility
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: '#DCFCE7', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircleIcon sx={{ fontSize: 20 }} />
              </Box>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900, color: '#15803D' }} className="tabular-nums">
              Stable
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
              Protein &amp; Dairy commodities locked
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Category Filter Chips */}
      <Box className="no-scrollbar" sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 1, mb: 3 }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <Button
              key={cat}
              size="small"
              onClick={() => setSelectedCategory(cat)}
              sx={{
                borderRadius: 9999,
                px: 2.2,
                py: 0.6,
                fontWeight: isSelected ? 800 : 600,
                fontSize: '0.82rem',
                whiteSpace: 'nowrap',
                bgcolor: isSelected ? '#F97316' : 'background.paper',
                color: isSelected ? '#FFFFFF' : 'text.secondary',
                border: isSelected ? 'none' : `1px solid ${theme.palette.divider}`,
                boxShadow: isSelected ? '0 2px 8px rgba(249, 115, 22, 0.25)' : 'none',
                '&:hover': {
                  bgcolor: isSelected ? '#EA580C' : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              {cat}
            </Button>
          );
        })}
      </Box>

      {/* Food Costing & Recipe Engineering Table */}
      <Card sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 800, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' } }}>
                <TableCell>Catering Dish &amp; Portion</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Food Cost (COGS)</TableCell>
                <TableCell align="right">Selling Price</TableCell>
                <TableCell align="center">Food Cost %</TableCell>
                <TableCell align="right">Gross Yield ($)</TableCell>
                <TableCell align="center">Live In-Stock</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredItems.map((item) => {
                const cogs = item.price * 0.294;
                const margin = item.price - cogs;
                const fcPercent = ((cogs / item.price) * 100).toFixed(1);

                return (
                  <TableRow key={item.id} hover sx={{ '& td': { py: 1.8 } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          component="img"
                          src={item.image}
                          alt={item.name}
                          sx={{ width: 44, height: 44, borderRadius: 2, objectFit: 'cover' }}
                        />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 800 }}>
                            {item.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {item.pax || 'Serves 10-12 pax'}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={item.category} size="small" sx={{ fontWeight: 700, fontSize: '0.72rem' }} />
                    </TableCell>
                    <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                      ${cogs.toFixed(2)}
                    </TableCell>
                    <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 800 }}>
                      ${item.price.toFixed(2)}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={`${fcPercent}%`}
                        size="small"
                        sx={{
                          bgcolor: Number(fcPercent) <= 30 ? '#DCFCE7' : '#FEF9C3',
                          color: Number(fcPercent) <= 30 ? '#15803D' : '#A16207',
                          fontWeight: 800,
                          fontSize: '0.72rem',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 800, color: '#16A34A' }}>
                      +${margin.toFixed(2)}
                    </TableCell>
                    <TableCell align="center">
                      <Switch
                        checked={item.available}
                        onChange={() => toggleItemAvailability(item.id)}
                        size="small"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleOpenEditDialog(item)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => deleteMenuItem(item.id)} sx={{ color: '#DC2626' }}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Add / Edit Dish Modal Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          {editingItem ? 'Edit Catering Recipe & Price' : 'Add New Catering Dish'}
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            label="Dish Name"
            fullWidth
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.category}
                label="Category"
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {categories.filter((c) => c !== 'All').map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Selling Price ($)"
              type="number"
              fullWidth
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField
              label="Serving Capacity"
              fullWidth
              value={formData.pax}
              onChange={(e) => setFormData({ ...formData, pax: e.target.value })}
            />
            <TextField
              label="Raw Food Cost (COGS) ($)"
              type="number"
              fullWidth
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
            />
          </Box>
          <TextField
            label="Image URL"
            fullWidth
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
          />
          <TextField
            label="Description & Culinary Notes"
            fullWidth
            multiline
            rows={2}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setDialogOpen(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveItem}
            sx={{ bgcolor: '#F97316', borderRadius: 2.5, fontWeight: 700, '&:hover': { bgcolor: '#EA580C' } }}
          >
            Save Recipe
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
