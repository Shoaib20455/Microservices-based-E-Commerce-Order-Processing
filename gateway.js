const express = require('express');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const app = express();
app.use(express.json()); // JSON data read karne ke liye

// ---- gRPC CLIENT SETUP ----
const PROTO_PATH = path.join(__dirname, 'protos', 'payment.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);
const paymentPackage = protoDescriptor.ecommerce.payment;

// gRPC Client/Stub banana
const grpcClient = new paymentPackage.PaymentService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);
// ---------------------------

// 🚀 REST API Endpoint (Jo frontend call kare ga)
app.post('/api/checkout', (req, res) => {
  const { orderId, amount, currency } = req.body;

  console.log(`[Express Gateway] Received checkout request for ${orderId}`);

  // Piche gRPC server ko call lagana
  grpcClient.processPayment({ orderId, amount, currency }, (error, response) => {
    if (error) {
      console.error('[Express Gateway] gRPC Error:', error);
      return res.status(500).json({ success: false, error: 'Payment failed via gRPC' });
    }

    console.log(`[Express Gateway] gRPC Response success! Sending back to client.`);
    
    // Frontend ko response wapas bhejna
    res.json({
      success: true,
      message: 'Order processed successfully',
      paymentStatus: response.status,
      transactionId: response.transactionId
    });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Express Gateway API running on http://localhost:${PORT}`);
});