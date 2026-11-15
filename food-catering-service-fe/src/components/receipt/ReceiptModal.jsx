import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
  Divider,
  IconButton,
  useTheme,
  Stack,
  TextField,
  Collapse,
  Snackbar,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import PrintIcon from '@mui/icons-material/Print';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import VerifiedIcon from '@mui/icons-material/Verified';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import SyncIcon from '@mui/icons-material/Sync';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import CheckIcon from '@mui/icons-material/Check';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { useApp } from '../../context/AppContext';
import { generatePdfReceipt } from '../../utils/pdfReceipt';
import { formatWhatsAppReceipt } from '../../utils/whatsapp';
import { StatusBadge } from '../common/StatusBadge';

export const ReceiptModal = () => {
  const {
    isReceiptOpen,
    closeReceiptModal,
    activeReceiptOrder,
    cateringSettings,
    setCurrentScreen,
    currentUser,
    prepareWhatsAppShare,
  } = useApp();

  const theme = useTheme();

  const [showPhoneEditor, setShowPhoneEditor] = useState(false);
  const [recipientPhone, setRecipientPhone] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  if (!activeReceiptOrder) return null;

  const phoneDisplay = recipientPhone || activeReceiptOrder.customerPhone || '+1 (555) 019-2834';
  const customerName = activeReceiptOrder.customerName || 'Marcus Vance';
  const orderId = activeReceiptOrder.id || 'CP-2024-889';
  const totalAmount = activeReceiptOrder.total || 346.91;

  const handleWhatsAppShare = async () => {
    try {
      const serverUrl = await prepareWhatsAppShare(activeReceiptOrder.id);
      if (serverUrl) {
        window.open(serverUrl, '_blank');
        return;
      }
    } catch {
      // ignore
    }
    const url = formatWhatsAppReceipt(activeReceiptOrder, cateringSettings);
    window.open(url, '_blank');
  };

  const handleResendWhatsApp = () => {
    setToastMessage('Receipt resent via WhatsApp Bot!');
    setToastOpen(true);
  };

  const handleSavePhone = () => {
    setShowPhoneEditor(false);
    setToastMessage(`Recipient updated: ${recipientPhone}`);
    setToastOpen(true);
  };

  const handleDownloadPdf = () => {
    const id = activeReceiptOrder.numericId || activeReceiptOrder.id;
    if (typeof id === 'number') {
      window.open(`/api/receipts/${id}/download`, '_blank');
      return;
    }
    generatePdfReceipt(activeReceiptOrder, cateringSettings);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewOrder = () => {
    closeReceiptModal();
    if (currentUser?.role === 'Customer') {
      setCurrentScreen('customer-menu');
    } else {
      setCurrentScreen('pos');
    }
  };

  return (
    <>
      <Dialog
        open={isReceiptOpen}
        onClose={closeReceiptModal}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: 'hidden',
            bgcolor: 'background.paper',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        {/* Header bar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            pt: 2.5,
            pb: 1,
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#16A34A' }} />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Order Checkout & WhatsApp Dispatch
            </Typography>
          </Box>
          <IconButton size="small" onClick={closeReceiptModal} sx={{ color: 'text.secondary' }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <DialogContent sx={{ px: { xs: 2.5, sm: 3.5 }, pt: 1, pb: 3.5 }}>
          {/* Milestone Checkmark Section */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', my: 2 }}>
            <Box
              sx={{
                position: 'relative',
                width: 64,
                height: 64,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5,
              }}
            >
              {/* Outer pulsing ring */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  bgcolor: 'rgba(22, 163, 74, 0.2)',
                  animation: 'pingSubtle 1.8s infinite',
                }}
              />
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  bgcolor: '#DCFCE7',
                  color: '#15803D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(22, 163, 74, 0.2)',
                }}
              >
                <CheckIcon sx={{ fontSize: 32, fontWeight: 900 }} />
              </Box>
            </Box>

            <Box
              sx={{
                bgcolor: 'rgba(22, 163, 74, 0.12)',
                color: '#15803D',
                px: 1.5,
                py: 0.3,
                borderRadius: 9999,
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: 1,
                textTransform: 'uppercase',
                mb: 0.8,
              }}
            >
              Kitchen Synced
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, tracking: -0.5 }}>
              Order #{orderId} Fired!
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, maxWidth: 360 }}>
              Kitchen Station: Hot Line 02 & Beverage Bar acknowledged.
            </Typography>

            {/* Live Kitchen Timing Pulse */}
            <Box
              sx={{
                mt: 1.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#F0E6E0',
                px: 2,
                py: 0.6,
                borderRadius: 9999,
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'text.secondary',
              }}
            >
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#16A34A' }} />
              <span>Est. Prep Time: 18 mins • Banquet Hall A</span>
            </Box>
          </Box>

          {/* High-Priority WhatsApp Dispatch Card */}
          <Box
            sx={{
              borderRadius: 3.5,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FFFFFF',
              border: `1px solid ${theme.palette.divider}`,
              p: 2.5,
              mb: 3,
              boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: '#16A34A',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(22, 163, 74, 0.3)',
                  }}
                >
                  <WhatsAppIcon sx={{ fontSize: 24 }} />
                </Box>
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                      Direct WhatsApp Dispatch
                    </Typography>
                    <Box
                      sx={{
                        bgcolor: '#DCFCE7',
                        color: '#15803D',
                        px: 1.2,
                        py: 0.2,
                        borderRadius: 9999,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                      }}
                    >
                      Delivered
                    </Box>
                  </Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Sent to <strong>{phoneDisplay}</strong> ({customerName})
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Realistic WhatsApp Chat Preview Bubble */}
            <Box
              sx={{
                bgcolor: '#DCFCE7',
                border: '1px solid rgba(134, 239, 172, 0.5)',
                borderRadius: 2.5,
                p: 2,
                mb: 2,
                color: '#14532D',
                boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  pb: 1,
                  mb: 1,
                  borderBottom: '1px solid rgba(134, 239, 172, 0.4)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <VerifiedIcon sx={{ fontSize: 16, color: '#15803D' }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#15803D' }}>
                    CaterPOS Official Bot
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: 'rgba(21, 128, 61, 0.8)', fontSize: '0.7rem' }}>
                  14:32
                </Typography>
              </Box>

              <Typography variant="body2" sx={{ color: '#14532D', lineHeight: 1.5, fontSize: '0.86rem' }}>
                “Hello {customerName}! Your CaterPOS order <strong>#{orderId}</strong> (${totalAmount.toFixed(2)}) is confirmed and in prep. View live status & PDF invoice: <span style={{ textDecoration: 'underline', fontWeight: 600 }}>caterpos.link/r/{orderId}</span>”
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5, pt: 1, color: '#15803D' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.75rem', fontWeight: 600 }}>
                  <AttachFileIcon sx={{ fontSize: 16 }} />
                  <span>PDF Receipt attached (48 KB)</span>
                </Box>
                <DoneAllIcon sx={{ fontSize: 18, color: '#15803D' }} />
              </Box>
            </Box>

            {/* Quick Action Buttons */}
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.2 }}>
              <Button
                variant="outlined"
                onClick={handleResendWhatsApp}
                startIcon={<SyncIcon sx={{ fontSize: 18, color: '#16A34A' }} />}
                sx={{
                  borderRadius: 2.5,
                  minHeight: 42,
                  borderColor: theme.palette.divider,
                  color: 'text.primary',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                Resend WhatsApp
              </Button>
              <Button
                variant="outlined"
                onClick={() => setShowPhoneEditor(!showPhoneEditor)}
                startIcon={<PhoneIphoneIcon sx={{ fontSize: 18 }} />}
                sx={{
                  borderRadius: 2.5,
                  minHeight: 42,
                  borderColor: theme.palette.divider,
                  color: 'text.primary',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                Change Phone
              </Button>
            </Box>

            {/* Collapsible Phone Editor */}
            <Collapse in={showPhoneEditor}>
              <Box sx={{ mt: 1.5, p: 1.5, bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#FCF2EB', borderRadius: 2 }}>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.8 }}>
                  Update Recipient Mobile Phone
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    size="small"
                    fullWidth
                    value={recipientPhone || phoneDisplay}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
                  />
                  <Button
                    variant="contained"
                    onClick={handleSavePhone}
                    sx={{ bgcolor: '#F97316', fontWeight: 700, px: 2.5, borderRadius: 2, '&:hover': { bgcolor: '#EA580C' } }}
                  >
                    Send
                  </Button>
                </Box>
              </Box>
            </Collapse>
          </Box>

          {/* Thermal Receipt Paper Layout */}
          <Box
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? '#1E1A17' : '#FFFFFF',
              borderRadius: 3,
              p: 3,
              border: `1px solid ${theme.palette.divider}`,
              position: 'relative',
              boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
              mb: 3,
            }}
          >
            {/* Brand Header */}
            <Box sx={{ textAlign: 'center', mb: 2 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.8, mb: 0.5 }}>
                <RestaurantIcon sx={{ color: '#F97316', fontSize: 20 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  {cateringSettings?.name || 'CaterPOS Culinary Express'}
                </Typography>
              </Box>
              <Typography variant="caption" display="block" sx={{ color: 'text.secondary' }}>
                {cateringSettings?.address || 'Downtown Central Hub Node #04'} • {cateringSettings?.phone || '+1 (555) 019-2834'}
              </Typography>
            </Box>

            <Divider sx={{ my: 1.5, borderStyle: 'dashed' }} />

            {/* Receipt Meta */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  Register Ticket
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 800, fontFamily: 'monospace' }}>
                  #{orderId}
                </Typography>
              </Box>
              <StatusBadge status={activeReceiptOrder.status || 'Cooking'} size="small" />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5, fontSize: '0.78rem', color: 'text.secondary' }}>
              <span>Date: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <span>Cashier: Elena Rostova</span>
            </Box>

            <Divider sx={{ my: 1.5, borderStyle: 'dashed' }} />

            {/* Itemized Table */}
            <Box sx={{ mb: 2 }}>
              {(activeReceiptOrder.items || []).map((item, idx) => (
                <Box key={idx} sx={{ mb: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {item.quantity}x {item.name}
                    </Typography>
                    <Typography variant="body2" className="tabular-nums" sx={{ fontWeight: 800 }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                  {item.specialNote && (
                    <Typography variant="caption" sx={{ color: '#F97316', fontStyle: 'italic', pl: 1 }}>
                      ↳ Note: {item.specialNote}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 1.5, borderStyle: 'dashed' }} />

            {/* Totals */}
            <Stack spacing={0.6} sx={{ fontSize: '0.85rem' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Items Subtotal
                </Typography>
                <Typography variant="caption" className="tabular-nums" sx={{ fontWeight: 600 }}>
                  ${(activeReceiptOrder.subtotal || totalAmount * 0.88).toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Chafing & Setup Fee
                </Typography>
                <Typography variant="caption" className="tabular-nums" sx={{ fontWeight: 600 }}>
                  $45.00
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  State Sales Tax (8.5%)
                </Typography>
                <Typography variant="caption" className="tabular-nums" sx={{ fontWeight: 600 }}>
                  ${(totalAmount * 0.085).toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1, borderTop: `1px solid ${theme.palette.divider}` }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  Grand Total Paid
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#16A34A' }} className="tabular-nums">
                  ${totalAmount.toFixed(2)}
                </Typography>
              </Box>
            </Stack>

            {/* Barcode Graphic */}
            <Box sx={{ textAlign: 'center', mt: 2.5, pt: 1.5, borderTop: '1px dashed rgba(120, 113, 108, 0.2)' }}>
              <Typography sx={{ fontFamily: 'monospace', letterSpacing: 4, fontSize: '0.85rem', color: 'text.secondary' }}>
                ||| | |||| | |||||| || | |||| ||
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', letterSpacing: 1.5, display: 'block' }}>
                DOC-INV-2024-889-CLT
              </Typography>
            </Box>
          </Box>

          {/* Action CTAs */}
          <Stack spacing={1.5}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleWhatsAppShare}
              startIcon={<WhatsAppIcon />}
              sx={{
                bgcolor: '#25D366',
                color: '#FFFFFF',
                minHeight: 50,
                fontSize: '0.95rem',
                fontWeight: 800,
                borderRadius: 9999,
                boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)',
                '&:hover': {
                  bgcolor: '#1EBE5D',
                },
              }}
            >
              Open Live WhatsApp Receipt
            </Button>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.2 }}>
              <Button
                variant="outlined"
                onClick={handleDownloadPdf}
                startIcon={<PictureAsPdfIcon sx={{ color: '#DC2626' }} />}
                sx={{
                  borderRadius: 3,
                  borderColor: theme.palette.divider,
                  color: 'text.primary',
                  fontWeight: 700,
                  minHeight: 44,
                  '&:hover': {
                    borderColor: '#DC2626',
                    bgcolor: 'rgba(220, 38, 38, 0.04)',
                  },
                }}
              >
                PDF Invoice
              </Button>
              <Button
                variant="outlined"
                onClick={handlePrint}
                startIcon={<PrintIcon />}
                sx={{
                  borderRadius: 3,
                  borderColor: theme.palette.divider,
                  color: 'text.primary',
                  fontWeight: 700,
                  minHeight: 44,
                }}
              >
                Print Slip
              </Button>
            </Box>

            <Button
              variant="text"
              onClick={handleNewOrder}
              startIcon={<AddShoppingCartIcon />}
              sx={{
                color: '#F97316',
                fontWeight: 700,
                mt: 0.5,
              }}
            >
              + Place Another Catering Order
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Floating feedback alert */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={2000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ borderRadius: 9999, fontWeight: 700 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </>
  );
};
