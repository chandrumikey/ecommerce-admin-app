import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Grid,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
} from '@mui/material';
import { ExpandMore, ShoppingCart, Receipt } from '@mui/icons-material';
import { ordersAPI } from '../lib/orders';

const statusColors = {
  PENDING: 'warning',
  PROCESSING: 'info',
  SHIPPED: 'primary',
  DELIVERED: 'success',
  CANCELLED: 'error',
};

export default function Orders() {
  const { data: orders = [], isLoading, error } = useQuery({
    queryKey: ['orders'],
    queryFn: ordersAPI.getAll,
  });

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography color="error">Failed to load orders. Please try again.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Orders Management
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Track and manage customer orders
      </Typography>

      <Grid container spacing={3}>
        {orders.map((order) => (
          <Grid item xs={12} key={order.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                      <Receipt color="primary" />
                      <Typography variant="h6" fontWeight="bold">
                        Order #{order.id}
                      </Typography>
                      <Chip
                        label={order.status}
                        color={statusColors[order.status]}
                        size="small"
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(order.createdAt).toLocaleString()}
                    </Typography>
                  </Box>
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    ${order.total?.toFixed(2)}
                  </Typography>
                </Box>

                {order.user && (
                  <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                    <Typography variant="body2">
                      <strong>Customer Information</strong><br />
                      Name: {order.user.name}<br />
                      Email: {order.user.email}
                    </Typography>
                  </Paper>
                )}

                <Accordion elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography>Order Items ({order.items?.length || 0} items)</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    {order.items?.map((item, index) => (
                      <Box key={item.id}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            {item.product?.imageUrl && (
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8 }}
                              />
                            )}
                            <Box>
                              <Typography variant="body1" fontWeight="500">
                                {item.product?.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Quantity: {item.quantity} × ${item.price?.toFixed(2)}
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="body1" fontWeight="bold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                    <Box sx={{ mt: 2, pt: 2, borderTop: '2px solid #e0e0e0', display: 'flex', justifyContent: 'flex-end' }}>
                      <Typography variant="h6">Total: ${order.total?.toFixed(2)}</Typography>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {orders.length === 0 && (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 8 }}>
                <ShoppingCart sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No orders found
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}