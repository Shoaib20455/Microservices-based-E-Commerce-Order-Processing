const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const PROTO_PATH = path.join(__dirname, 'protos', 'payment.proto');

// Official recommended options for proto-loader
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,      // true ko false kiya taake order_id JavaScript me orderId (camelCase) ban jaye
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

// Package definition load karna
const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);
const paymentPackage = protoDescriptor.ecommerce.payment;

// Service Implementation
function processPayment(call, callback) {
  // Yahan request me 'order_id' camelCase ban chuka hai (orderId)
  const orderId = call.request.orderId; 
  const amount = call.request.amount;

  console.log(`[gRPC Server] Processing payment for ${orderId} of $${amount}`);

  // Response mapping
  callback(null, {
    status: 'SUCCESS',
    transactionId: `TXN-${Date.now()}`
  });
}

function main() {
  const server = new grpc.Server();
  
  // Official method to add service
  server.addService(paymentPackage.PaymentService.service, {
    processPayment: processPayment
  });

  // Modern bindAsync method (Purana syntax bind() tha jo ab deprecated hai)
  const address = '0.0.0.0:50051';
  server.bindAsync(address, grpc.ServerCredentials.createInsecure(), (error, port) => {
    if (error) {
      console.error('Server failed to bind:', error);
      return;
    }
    console.log(`Server running successfully on port: ${port}`);
  });
}

main();