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



## 🛠️ Step-by-Step M-Pesa STK Push Implementation

Follow these steps to implement M-Pesa STK Push in your own project:

### Step 1: Daraja Portal Setup
1.  Go to the [Safaricom Developer Portal](https://developer.safaricom.co.ke/) and create an account.
2.  Create a new **Sandbox App**. Select "Lipa na M-Pesa Sandbox".
3.  Copy your **Consumer Key** and **Consumer Secret**.
4.  Go to the "Test Credentials" page and copy the **LNM Passkey**.

### Step 2: Backend Configuration
Initialize your environment variables in a `.env` file:
```env
MPESA_CONSUMER_KEY=your_key
MPESA_CONSUMER_SECRET=your_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=https://your-domain.com/api/mpesa/callback
```

### Step 3: Generate OAuth Access Token
Create a utility to fetch the OAuth token from Safaricom. This token is required for all subsequent API calls.
*See: `backend/src/config/mpesa.js`*

### Step 4: Implement STK Push Initiation
Create a controller that:
1.  Generates a **Timestamp** (format: `YYYYMMDDHHmmss`).
2.  Creates a **Password** by base64 encoding `ShortCode + Passkey + Timestamp`.
3.  Sends a POST request to Safaricom's `/mpesa/stkpush/v1/processrequest`.
4.  **Important:** Save the `CheckoutRequestID` in your database to link the transaction with the callback later.
*See: `backend/src/controllers/payment.controller.js`*

### Step 5: Handle the Callback
Safaricom will call your `MPESA_CALLBACK_URL` once the user enters their PIN.
1.  Create a **public POST endpoint** (unprotected by Auth) for the callback.
2.  Extract `CheckoutRequestID` and `ResultCode`.
3.  If `ResultCode === 0`, update the transaction as successful.
*See: `backend/src/controllers/mpesa.controller.js`*

### Step 6: Frontend Polling
Since the callback happens between Safaricom and your server, the client-side needs a way to know when it's done:
1.  On the frontend, after initiating the push, get the `orderId`.
2.  Use `setInterval` to call a "Check Status" endpoint on your backend every 3-5 seconds.
3.  Stop polling once the backend reports the order is `completed` or `failed`.
*See: `frontend/components/CheckoutModal.jsx`*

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
