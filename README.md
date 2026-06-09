# Microservices-based E-Commerce Order Processing
## (Hybrid REST & gRPC Architecture)

## Overview

This repository demonstrates a modern backend architectural pattern using a hybrid approach: REST API for external client-to-server communication and gRPC over HTTP/2 for high-performance, low-latency internal microservices communication.

Instead of traditional JSON payloads between internal backend systems, this project utilizes Protocol Buffers (Protobuf) to serialize data into binary format, drastically reducing payload sizes and increasing serialization speeds.

---

## Architectural Workflow

1. **Client Request:** The client (Frontend/Postman/PowerShell) triggers an HTTP POST request to the public gateway service.

2. **API Gateway (REST Server):** An Express.js server acts as the API Gateway, handling authentication, validation, and routing.

3. **gRPC Client (Inside Gateway):** The Express server acts as a gRPC Client, serializing the incoming data into binary using Protobuf contracts.

4. **Internal Microservice (gRPC Server):** The Payment microservice accepts the type-safe payload via HTTP/2, processes the action-oriented request (`ProcessPayment`), and returns a binary response instantly.

---

## Features

- **Hybrid Setup:** Combines the flexibility of REST APIs for public access with the raw performance of gRPC for internal systems.
- **Type-Safe Contract:** Built strictly on Protocol Buffers (`.proto`) sharing an immutable, type-safe interface between services.
- **Action-Oriented Design:** Avoids awkward REST resource mappings for system actions by leveraging functional Remote Procedure Calls.
- **Optimal Serialization:** Replaces verbose text-based JSON keys with integer-aliased binary payloads, saving network bandwidth.
- **Modern Standards:** Implements purely non-blocking, modern JavaScript APIs like `server.bindAsync()` and pure JS `@grpc/grpc-js`.

---

## Tools & Technologies Used

- **Node.js** — Runtime Environment
- **Express.js** — REST API Gateway Framework
- **@grpc/grpc-js** — Modern pure-JavaScript gRPC library
- **@grpc/proto-loader** — Dynamic Protocol Buffer loader
- **Protocol Buffers / proto3** — Serialization Framework
- **HTTP/2** — Underlying gRPC high-performance transport

---

## Repository Structure

```
grpc-ecommerce-demo/
├── protos/
│   └── payment.proto    # The Shared Microservice Contract
├── server.js            # gRPC Payment Microservice Server
├── gateway.js           # Express API Gateway (REST Server + gRPC Client)
├── package.json         # Node.js dependencies
└── README.md            # Project Documentation
```

---

## Step-by-Step Guide to Run the Project

### 1. Dependency Installation

Open your terminal inside the project directory and run:

```bash
npm install
```

### 2. Start the gRPC Payment Microservice

Open **Terminal Tab 1** and spin up the standalone internal payment server:

```bash
node server.js
```

### 3. Start the Express API Gateway

Open **Terminal Tab 2** and spin up the public-facing REST gateway server:

```bash
node gateway.js
```

### 4. Simulate a Checkout Request (Testing)

Open **Terminal Tab 3** to act as the client. Send an HTTP POST request using any of the following methods:

#### Method A: Windows PowerShell

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/checkout" -Method Post -ContentType "application/json" -Body '{"orderId": "ORDER-777", "amount": 299.99, "currency": "PKR"}'
```

#### Method B: Linux/macOS cURL

```bash
curl -X POST http://localhost:3000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{"orderId": "ORDER-777", "amount": 299.99, "currency": "PKR"}'
```
