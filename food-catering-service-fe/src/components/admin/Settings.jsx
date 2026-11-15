import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  Grid,
  TextField,
  Button,
  Switch,
  Divider,
  useTheme,
  Stack,
  Chip,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PrintIcon from '@mui/icons-material/Print';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SatelliteAltIcon from '@mui/icons-material/SatelliteAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedIcon from '@mui/icons-material/Verified';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { useApp } from '../../context/AppContext';

export const Settings = () => {
  const { cateringSettings, updateSettings } = useApp();
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState('whatsapp');
  const [formData, setFormData] = useState({
    ...cateringSettings,
    phoneNumberId: '381928491029410',
    businessAccountId: '291048201948192',
    webhookUrl: 'https://api.caterpos.com/v1/webhooks/whatsapp',
    verifyToken: 'caterpos_webhook_secret_2024',
    triggerOnOrder: true,
    triggerOnKitchen: true,
    triggerOnDelivery: true,
    attachPdfReceipt: true,
    messageTemplate: 'Hello {{customer_name}}! Your CaterPOS order #{{order_id}} (${{total_amount}}) is confirmed and in prep. View live status & PDF invoice: caterpos.link/r/{{order_id}}',
  });

  const [toastMessage, setToastMessage] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  const handleSave = () => {
    updateSettings({
      ...formData,
      taxRate: parseFloat(formData.taxRate) || 0.085,
    });
    setToastMessage('System preferences & WhatsApp settings saved!');
    setToastOpen(true);
  };

  const handleTestPing = () => {
    setToastMessage('WhatsApp Cloud API Ping: Status 200 OK (Latency 48ms)');
    setToastOpen(true);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.default', maxWidth: 1720, mx: 'auto' }}>
      {/* Breadcrumb & Top Command Bar */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontSize: '0.85rem' }}>
          <span>Home</span>
          <span>/</span>
          <span>Operations Admin</span>
          <span>/</span>
          <span style={{ fontWeight: 700, color: theme.palette.text.primary }}>System Settings &amp; Integrations</span>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', xl: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', xl: 'center' },
            gap: 2,
            pt: 1,
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              <Typography variant="h4" sx={{ fontWeight: 900, tracking: -0.5 }}>
                Settings &amp; WhatsApp Dispatch Engine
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
                Meta Cloud API v19.0 Live
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, maxWidth: 800 }}>
              Configure WhatsApp Cloud API webhook, automated order dispatch triggers, PDF receipt delivery, hardware peripherals, and catering operational policies.
            </Typography>
          </Box>

          {/* Action Control Group */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.2 }}>
            <Button
              variant="outlined"
              onClick={handleTestPing}
              startIcon={<SatelliteAltIcon sx={{ fontSize: 18, color: '#16A34A' }} />}
              sx={{
                borderRadius: 2.5,
                minHeight: 46,
                borderColor: theme.palette.divider,
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '0.85rem',
                bgcolor: 'background.paper',
              }}
            >
              Test WhatsApp Ping
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              startIcon={<CheckCircleIcon sx={{ fontSize: 20 }} />}
              sx={{
                borderRadius: 9999,
                minHeight: 46,
                bgcolor: '#F97316',
                fontWeight: 800,
                fontSize: '0.88rem',
                px: 3,
                boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)',
                '&:hover': { bgcolor: '#EA580C' },
              }}
            >
              Save System Preferences
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Main Workspace Layout */}
      <Grid container spacing={3}>
        {/* Left Column: Navigation Tabs */}
        <Grid item xs={12} lg={3}>
          <Card sx={{ p: 1.5, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: 0.8 }}>
            <Typography variant="caption" sx={{ px: 1.5, py: 0.5, textTransform: 'uppercase', color: 'text.secondary', fontWeight: 800, letterSpacing: 0.8 }}>
              Configuration Modules
            </Typography>

            {[
              { id: 'whatsapp', label: 'WhatsApp Cloud API & Messaging', icon: <WhatsAppIcon sx={{ fontSize: 20 }} />, badge: 'Connected' },
              { id: 'peripherals', label: 'Terminals & Peripherals', icon: <PrintIcon sx={{ fontSize: 20 }} />, badge: '4 Online' },
              { id: 'finance', label: 'Tax, Currencies & Surcharges', icon: <ReceiptLongIcon sx={{ fontSize: 20 }} />, badge: '8.75%' },
              { id: 'kitchen', label: 'Kitchen & Dispatch Rules', icon: <SoupKitchenIcon sx={{ fontSize: 20 }} />, badge: 'Cambro SLA' },
              { id: 'roles', label: 'Staff Roles & Permissions', icon: <AdminPanelSettingsIcon sx={{ fontSize: 20 }} />, badge: '3 Roles' },
            ].map((mod) => {
              const isSelected = activeTab === mod.id;
              return (
                <Box
                  key={mod.id}
                  onClick={() => setActiveTab(mod.id)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    p: 1.2,
                    borderRadius: 2.5,
                    cursor: 'pointer',
                    bgcolor: isSelected ? (theme.palette.mode === 'dark' ? 'rgba(249, 115, 22, 0.15)' : '#FCF2EB') : 'transparent',
                    color: isSelected ? '#F97316' : 'text.primary',
                    fontWeight: isSelected ? 800 : 600,
                    transition: 'all 0.15s',
                    '&:hover': {
                      bgcolor: isSelected ? undefined : 'rgba(0,0,0,0.03)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <Box sx={{ color: isSelected ? '#F97316' : 'text.secondary' }}>
                      {mod.icon}
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 'inherit', fontSize: '0.85rem' }}>
                      {mod.label}
                    </Typography>
                  </Box>
                  <Chip
                    label={mod.badge}
                    size="small"
                    sx={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      bgcolor: isSelected ? '#FFDBCA' : 'rgba(0,0,0,0.04)',
                      color: isSelected ? '#9D4300' : 'text.secondary',
                    }}
                  />
                </Box>
              );
            })}
          </Card>
        </Grid>

        {/* Right Column: Active Module Settings */}
        <Grid item xs={12} lg={9}>
          <Stack spacing={3}>
            {/* WhatsApp Integration Panel */}
            <Card sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2.5, bgcolor: '#16A34A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <WhatsAppIcon sx={{ fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Meta WhatsApp Business Cloud API Settings
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Connect direct to Meta Cloud API to dispatch digital receipts, notifications, and PDF invoices.
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ mb: 3 }} />

              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Phone Number ID"
                    fullWidth
                    value={formData.phoneNumberId}
                    onChange={(e) => setFormData({ ...formData, phoneNumberId: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="WhatsApp Business Account ID"
                    fullWidth
                    value={formData.businessAccountId}
                    onChange={(e) => setFormData({ ...formData, businessAccountId: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Webhook Callback URL"
                    fullWidth
                    value={formData.webhookUrl}
                    onChange={(e) => setFormData({ ...formData, webhookUrl: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Webhook Verify Token"
                    fullWidth
                    value={formData.verifyToken}
                    onChange={(e) => setFormData({ ...formData, verifyToken: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Official Sender Display Name"
                    fullWidth
                    value="CaterPOS Official Bot"
                    disabled
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>
                  Automated Dispatch Triggers
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { key: 'triggerOnOrder', label: 'Instant Order Confirmation on Checkout', desc: 'Dispatches message with live tracking link when register completes checkout' },
                    { key: 'triggerOnKitchen', label: 'Kitchen Preparation Acknowledgment', desc: 'Alerts customer when order enters Cooking status on KDS' },
                    { key: 'triggerOnDelivery', label: 'Driver Out for Delivery Notice', desc: 'Sends live GPS courier link when driver departs kitchen' },
                    { key: 'attachPdfReceipt', label: 'Attach Signed PDF Invoice', desc: 'Generates branded OpenPDF receipt attachment directly in chat' },
                  ].map((trig) => (
                    <Grid item xs={12} sm={6} key={trig.key}>
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2.5,
                          bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#FCF2EB',
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 1.5,
                        }}
                      >
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            {trig.label}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.3 }}>
                            {trig.desc}
                          </Typography>
                        </Box>
                        <Switch
                          checked={!!formData[trig.key]}
                          onChange={(e) => setFormData({ ...formData, [trig.key]: e.target.checked })}
                          color="primary"
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Live WhatsApp Template Preview */}
              <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>
                  WhatsApp Message Template &amp; Live Simulation
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={7}>
                    <TextField
                      label="Template Text Body"
                      fullWidth
                      multiline
                      rows={4}
                      value={formData.messageTemplate}
                      onChange={(e) => setFormData({ ...formData, messageTemplate: e.target.value })}
                      helperText="Available variables: {{customer_name}}, {{order_id}}, {{total_amount}}, {{delivery_time}}"
                    />
                  </Grid>

                  <Grid item xs={12} md={5}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        bgcolor: '#DCFCE7',
                        border: '1px solid rgba(134, 239, 172, 0.6)',
                        color: '#14532D',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1, mb: 1, borderBottom: '1px solid rgba(134, 239, 172, 0.4)' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <VerifiedIcon sx={{ fontSize: 16, color: '#15803D' }} />
                          <Typography variant="caption" sx={{ fontWeight: 800, color: '#15803D' }}>
                            CaterPOS Official Bot
                          </Typography>
                        </Box>
                        <Typography variant="caption" sx={{ color: 'rgba(21, 128, 61, 0.8)', fontSize: '0.7rem' }}>
                          Now
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
                        Hello Marcus Vance! Your CaterPOS order <strong>#CP-2024-884</strong> ($519.72) is confirmed and in prep. View live status &amp; PDF invoice: <span style={{ textDecoration: 'underline', fontWeight: 600 }}>caterpos.link/r/CP-2024-884</span>
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5, pt: 1, color: '#15803D' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.72rem', fontWeight: 700 }}>
                          <AttachFileIcon sx={{ fontSize: 15 }} />
                          <span>PDF Receipt attached (48 KB)</span>
                        </Box>
                        <DoneAllIcon sx={{ fontSize: 16 }} />
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Card>

            {/* Catering Service Profile Card */}
            <Card sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 3.5, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                Catering Service Profile (Printed on Invoices &amp; Receipts)
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
                Official brand identity, location address, and contact credentials.
              </Typography>

              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Catering Brand Name"
                    fullWidth
                    value={formData.name || 'CaterPOS Culinary Express'}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Official Contact Phone"
                    fullWidth
                    value={formData.phone || '+1 (555) 019-2834'}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Central Kitchen &amp; Dispatch Facility Address"
                    fullWidth
                    value={formData.address || 'Downtown Central Hub Node #04, 450 Market St'}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </Grid>
              </Grid>
            </Card>
          </Stack>
        </Grid>
      </Grid>

      {/* Floating feedback alert */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={2200}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ borderRadius: 9999, fontWeight: 700 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};
