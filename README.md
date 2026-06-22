# E-Book Store with M-Pesa Integration

A clean, simple e-book store built to demonstrate **M-Pesa Express (STK Push)** integration using the Safaricom Sandbox.

## 🚀 Features

-   **Frontend**: Next.js 14 + Tailwind CSS (Clean, minimal checkout UI)
-   **Backend**: Node.js + Express + MongoDB
-   **Payments**: M-Pesa STK Push (Sandbox) with callback handling and status polling
-   **Architecture**: Decoupled Frontend and Backend

## 🛠️ Project Structure

```
/ebook-mpesa-test
│
├── frontend/        # Next.js App
│   ├── app/         # App Router Pages
│   ├── components/  # UI Components (BookCard, CheckoutModal)
│   └── ...
│
└── backend/         # Express API
    ├── src/
    │   ├── config/  # DB & M-Pesa Config
    │   ├── controllers/
    │   ├── models/
    │   └── routes/
    └── ...
```

## ⚙️ Prerequisites

-   Node.js (v18+)
-   MongoDB Atlas Connection String
-   Safaricom Daraja Sandbox Account (Consumer Key & Secret, Passkey)

## 🏃‍♂️ Local Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` in `backend/` based on `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://Francis:Frangretito@66@cluster0.ljppbbj.mongodb.net/?appName=Cluster0
# Get these from Safaricom Developer Portal (Sandbox)
MPESA_CONSUMER_KEY=...
MPESA_CONSUMER_SECRET=...
MPESA_PASSKEY=...
MPESA_CALLBACK_URL=https://your-ngrok-url.ngrok-free.app/api/mpesa/callback
```
*Note: For local testing, use ngrok to expose your localhost:5000 for callbacks.*

Run the server:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm install -D tailwindcss@3.4.1 postcss@8.4.35 autoprefixer@10.4.18
```

Create `.env` in `frontend/` (optional, defaults to localhost):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run the frontend:
```bash
npm run dev
```

Visit `http://localhost:3000`.

## 🧪 Testing M-Pesa (Sandbox)

1.  Open the app.
2.  Click **Buy with M-Pesa**.
3.  Enter a test phone number (e.g., `07...`).
4.  Check your phone (or simulator) for the STK Push.
5.  Enter PIN to complete.
6.  The app will poll for status and show a generic success message + download link.


## 📖 M-Pesa Integration Guide

This project implements M-Pesa Express (STK Push) using a decoupled architecture. Below is a breakdown of how to implement it:

### 1. Authentication
The `getAccessToken` method in `backend/src/config/mpesa.js` generates an OAuth token by passing your Consumer Key and Consumer Secret to Safaricom's OAuth API.

### 2. Initiating STK Push
The `initiatePay` function in `backend/src/controllers/payment.controller.js` does the following:
- Formats the phone number to `254XXXXXXXXX`.
- Generates a **Password** using `Base64(Shortcode + Passkey + Timestamp)`.
- Sends a POST request to Safaricom's STK Push endpoint.
- Saves the `CheckoutRequestID` to MongoDB to track the transaction.

### 3. Callback Handling
Safaricom sends an asynchronous response (callback) to the `MPESA_CALLBACK_URL` you provided.
- The `handleCallback` in `backend/src/controllers/mpesa.controller.js` processes this.
- If `ResultCode` is `0`, it marks the order as `completed` and stores the `MpesaReceiptNumber`.

### 4. Frontend Polling
Since callbacks are asynchronous, the frontend polls the backend endpoint `/api/payment-status/:orderId` every 3 seconds to check if the status has changed from `pending` to `completed` or `failed`.

---

## 📦 Deployment

### Backend (Render)
1.  Create a Web Service on Render connected to your repo (`backend` root).
2.  Set Build Command: `npm install`
3.  Set Start Command: `node src/server.js`
4.  Add Environment Variables from your `.env`.

### Frontend (Vercel)
1.  Import project to Vercel (`frontend` root).
2.  Add `NEXT_PUBLIC_API_URL` environment variable pointing to your Render backend URL.
3.  Deploy.

---
**Note**: This is a learning project, not for production use.
