# Backend Sledger

A backend ledger system built with **Node.js, Express.js, and MongoDB**. It provides user authentication, account management, ledger-based balance tracking, transaction processing, and email notifications.

## Features

- **User Authentication**
  - User registration and login
  - Password hashing using bcrypt
  - JWT-based authentication
  - Cookie-based token handling
  - Logout with token blacklisting

- **Account Management**
  - Create user accounts
  - Retrieve accounts belonging to an authenticated user
  - Check account balances
  - Account status management (`ACTIVE`, `FROZEN`, `CLOSED`)

- **Transaction Processing**
  - Transfer funds between accounts
  - Debit and credit ledger entries
  - Idempotency key support to identify duplicate transaction requests
  - Initial funds transaction through a system-user route

- **Ledger System**
  - Separate credit and debit entries
  - Calculate account balances from ledger records
  - Prevent modification of existing ledger entries

- **Email Notifications**
  - Registration confirmation emails
  - Transaction notifications
  - Gmail integration using Nodemailer and OAuth2

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Nodemailer | Email notifications |
| dotenv | Environment configuration |
| cookie-parser | Cookie handling |

## Project Structure

```text
Backend-sledger/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── account.controller.js
│   │   ├── auth.controllers.js
│   │   └── transaction.controller.js
│   │
│   ├── middlewares/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── account.model.js
│   │   ├── blacklist.model.js
│   │   ├── ledger.model.js
│   │   ├── transaction.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── account.routes.js
│   │   ├── auth.routes.js
│   │   └── transcations.routes.js
│   │
│   ├── services/
│   │   └── email.services.js
│   │
│   └── app.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/abhijeet0singh1-byte/Backend-sledger.git
```

### 2. Navigate to the project

```bash
cd Backend-sledger
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email
CLIENT_ID=your_google_oauth_client_id
CLIENT_SECRET=your_google_oauth_client_secret
REFRESH_TOKEN=your_google_oauth_refresh_token
```

Never commit your `.env` file or expose your credentials.

### 5. Start the development server

```bash
npm run dev
```

For production-style startup:

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |

### Accounts

These endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/accounts` | Create an account |
| GET | `/api/accounts` | Get authenticated user's accounts |
| GET | `/api/accounts/balance/:accountId` | Get account balance |

### Transactions

These endpoints use authentication middleware.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/transactions` | Create a fund transfer |
| POST | `/api/transactions/system/inital-funds` | Create an initial funds transaction using the system-user middleware |

## Example Requests

### Register User

`POST /api/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "your_password"
}
```

### Login

