const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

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

function main() {
  // Creating the stub (client wrapper)
  const client = new paymentPackage.PaymentService(
    'localhost:50051',
    grpc.credentials.createInsecure()
  );

  const payload = {
    orderId: 'ORDER-99281', // Sent as camelCase, matched with proto's snake_case automatically
    amount: 150.00,
    currency: 'USD'
  };

  console.log(`[gRPC Client] Sending request...`);

  // Remote Call
  client.processPayment(payload, (error, response) => {
    if (error) {
      console.error('Error occurred:', error);
      return;
    }
    console.log(`[gRPC Client] Response Received!`);
    console.log(`Status: ${response.status}`);
    console.log(`Transaction ID: ${response.transactionId}`);
  });
}

main();