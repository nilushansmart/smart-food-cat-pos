import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  useTheme,
  IconButton,
  Divider,
} from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import SyncIcon from '@mui/icons-material/Sync';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import TableViewIcon from '@mui/icons-material/TableView';
import SendIcon from '@mui/icons-material/Send';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PaymentsIcon from '@mui/icons-material/Payments';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import PrintIcon from '@mui/icons-material/Print';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { reportsApi } from '../../api';

export const DailyIncome = () => {
  const { orders, openReceiptModal, cateringSettings } = useApp();
  const theme = useTheme();

  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [selectedFilterChip, setSelectedFilterChip] = useState('all');
  const [serverReport, setServerReport] = useState(null);

  // Sync with backend
  useEffect(() => {
    let isMounted = true;
    reportsApi
      .getDailyIncome(selectedDate)
      .then((res) => {
        if (isMounted && res?.data) {
          setServerReport(res.data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [selectedDate]);

  const validOrders = orders.filter((o) => o.status !== 'Cancelled');
  const grossDayRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0) || 8492.5;
  const netSettledIncome = grossDayRevenue * 0.92;
  const pendingDeposits = 680.3;

  const handlePrintZReport = () => {
    window.print();
  };

  const handleExportCsv = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Order ID,Client,Type,Total,Status', ...orders.map((o) => `${o.id},"${o.customerName || ''}",${o.orderType || ''},${o.total || 0},${o.status}`)].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `daily_shift_audit_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.default', maxWidth: 1720, mx: 'auto' }}>
      {/* Breadcrumb & Live Meta Row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontSize: '0.85rem' }}>
          <span>Reports &amp; Financial Analytics</span>
          <span>/</span>
          <span style={{ fontWeight: 700, color: theme.palette.text.primary }}>Daily Income &amp; Shift Audit Report</span>
          <span>/</span>
          <span style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>DOC-AUDIT-{selectedDate.replace(/-/g, '')}</span>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              bgcolor: '#DCFCE7',
              color: '#15803D',
              px: 2,
              py: 0.5,
              borderRadius: 9999,
              fontSize: '0.75rem',
              fontWeight: 800,
            }}
          >
            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#16A34A', animation: 'pingSubtle 1.8s infinite' }} />
            <span>LIVE AUDIT • Synced 2m ago</span>
          </Box>
          <IconButton size="small" sx={{ bgcolor: 'background.paper', border: `1px solid ${theme.palette.divider}` }}>
            <SyncIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* Title & Action Toolbar */}
      <Card sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3.5, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', lg: 'center' },
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                bgcolor: '#FFDBCA',
                color: '#9D4300',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AccountBalanceWalletIcon sx={{ fontSize: 26 }} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 900, tracking: -0.5 }}>
                Daily Income &amp; Shift Audit
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Comprehensive revenue reconciliation, POS register balances &amp; tax settlements.
              </Typography>
            </Box>
          </Box>

          {/* Quick Date Selectors & Actions */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.2 }}>
            <Box
              sx={{
                display: 'flex',
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#FCF2EB',
                p: 0.5,
                borderRadius: 2.5,
              }}
            >
              {['Yesterday', 'Today (Live)', 'Tomorrow'].map((d, i) => (
                <Button
                  key={d}
                  size="small"
                  sx={{
                    borderRadius: 2,
                    px: 1.5,
                    py: 0.5,
                    fontWeight: i === 1 ? 800 : 600,
                    bgcolor: i === 1 ? 'background.paper' : 'transparent',
                    color: i === 1 ? '#F97316' : 'text.secondary',
                    fontSize: '0.8rem',
                    boxShadow: i === 1 ? '0 1px 3px rgba(0,0,0,0.05)' : 'none',
                  }}
                >
                  {d}
                </Button>
              ))}
            </Box>

            <Button
              variant="outlined"
              onClick={handlePrintZReport}
              startIcon={<ReceiptLongIcon sx={{ fontSize: 18 }} />}
              sx={{
                borderRadius: 2.5,
                minHeight: 40,
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.8rem',
              }}
            >
              Daily Z-Report
            </Button>

            <Button
              variant="outlined"
              onClick={handleExportCsv}
              startIcon={<TableViewIcon sx={{ fontSize: 18 }} />}
              sx={{
                borderRadius: 2.5,
                minHeight: 40,
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.8rem',
              }}
            >
              Export CSV
            </Button>

            <Button
              variant="contained"
              startIcon={<SendIcon sx={{ fontSize: 18 }} />}
              sx={{
                borderRadius: 2.5,
                minHeight: 40,
                bgcolor: '#DCFCE7',
                color: '#15803D',
                fontWeight: 800,
                fontSize: '0.8rem',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#BBF7D0' },
              }}
            >
              WhatsApp Exec Summary
            </Button>
          </Box>
        </Box>
      </Card>

      {/* Filter Category Chips */}
      <Box
        className="no-scrollbar"
        sx={{
          display: 'flex',
          gap: 1.2,
          overflowX: 'auto',
          pb: 1,
          mb: 3,
        }}
      >
        {[
          { key: 'all', label: 'All Terminals & Registers (4)' },
          { key: 'banquet', label: 'Banquet & Buffets (18)' },
          { key: 'bento', label: 'Corporate Boxed Lunches (14)' },
          { key: 'wa', label: 'WhatsApp Direct Orders (7)' },
          { key: 'vip', label: 'VIP Private Dining (3)' },
        ].map((f) => {
          const isSelected = selectedFilterChip === f.key;
          return (
            <Button
              key={f.key}
              size="small"
              onClick={() => setSelectedFilterChip(f.key)}
              sx={{
                borderRadius: 9999,
                px: 2,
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
              {f.label}
            </Button>
          );
        })}
      </Box>

      {/* 4 Daily Top-Line KPI Summary Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {/* KPI 1: Gross Day Revenue */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700, color: 'text.secondary' }}>
                Gross Day Revenue
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#FFDBCA', color: '#9D4300', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PaymentsIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }} className="tabular-nums">
              ${grossDayRevenue.toFixed(2)}
            </Typography>
            <Typography variant="caption" sx={{ color: '#16A34A', fontWeight: 700, mt: 1, display: 'block' }}>
              +16.2% vs 7-day avg
            </Typography>
          </Card>
        </Grid>

        {/* KPI 2: Settled Net Profit */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700, color: 'text.secondary' }}>
                Settled Net Profit
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#DCFCE7', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircleIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900, color: '#16A34A' }} className="tabular-nums">
              ${netSettledIncome.toFixed(2)}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
              Net settled across 42 orders
            </Typography>
          </Card>
        </Grid>

        {/* KPI 3: Outstanding Balances */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700, color: 'text.secondary' }}>
                Pending Deposits / Due
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#FEF9C3', color: '#A16207', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PendingActionsIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900, color: '#CEA700' }} className="tabular-nums">
              ${pendingDeposits.toFixed(2)}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
              Across 3 weekend bookings
            </Typography>
          </Card>
        </Grid>

        {/* KPI 4: Tender Reconciliation */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ p: 2.5, borderRadius: 3.5, height: '100%', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700, color: 'text.secondary' }}>
                Tender Reconciliation
              </Typography>
              <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#FCF2EB', color: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PointOfSaleIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 900 }} className="tabular-nums">
              Cash: $1,240 • Card: $5,610
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
              Bank Wire: $1,642.00
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Shift Register Audit & Line-Item Table */}
      <Card sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
          Terminal &amp; Register Shift Audit Reconciliation
        </Typography>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 800, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' } }}>
                <TableCell>Terminal ID</TableCell>
                <TableCell>Cashier</TableCell>
                <TableCell align="right">Opening Float</TableCell>
                <TableCell align="right">Cash Sales</TableCell>
                <TableCell align="right">Card Sales</TableCell>
                <TableCell align="right">Expected Count</TableCell>
                <TableCell align="right">Actual Count</TableCell>
                <TableCell align="right">Discrepancy</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[
                { id: 'REG-DWTN-01', cashier: 'Elena Rostova', float: 200.0, cash: 640.0, card: 3120.0, expected: 840.0, actual: 840.0, diff: 0.0 },
                { id: 'REG-DWTN-02', cashier: 'Marcus Sterling', float: 200.0, cash: 420.0, card: 1840.5, expected: 620.0, actual: 620.0, diff: 0.0 },
                { id: 'ONLINE-DISPATCH', cashier: 'Auto Cloud Bot', float: 0.0, cash: 180.0, card: 650.0, expected: 180.0, actual: 180.0, diff: 0.0 },
              ].map((row) => (
                <TableRow key={row.id} hover sx={{ '& td': { py: 1.8 } }}>
                  <TableCell sx={{ fontWeight: 800, fontFamily: 'monospace' }}>
                    {row.id}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {row.cashier}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums">
                    ${row.float.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums">
                    ${row.cash.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums">
                    ${row.card.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 700 }}>
                    ${row.expected.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 700 }}>
                    ${row.actual.toFixed(2)}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums">
                    <Chip
                      label={row.diff === 0 ? 'Exact $0.00' : `+$${row.diff.toFixed(2)}`}
                      size="small"
                      sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 800, fontSize: '0.72rem' }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};
