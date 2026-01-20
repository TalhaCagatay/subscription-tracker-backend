# Subscription Tracker API

A robust REST API for managing subscriptions with automated email reminders. Built with Node.js and Express, featuring advanced security and workflow automation.

## 🗄️ Database

This project uses **MongoDB** as the primary database, managed through **Mongoose** ODM. The database stores:

- **Users**: User accounts with authentication credentials
- **Subscriptions**: Subscription details including pricing, frequency, renewal dates, and status

### Database Models

- **User Model**: Stores user information (name, email, password)
- **Subscription Model**: Tracks subscription details with automatic renewal date calculation and status management

## ✨ Features

### Authentication
- User registration (sign up)
- User login (sign in)
- User logout (sign out)
- JWT-based authentication
- Password hashing with bcryptjs

### Subscription Management
- Create new subscriptions
- View all subscriptions (admin)
- View user-specific subscriptions
- Get individual subscription details
- Automatic renewal date calculation based on frequency
- Subscription status tracking (active, cancelled, expired)
- Support for multiple currencies (USD, EUR, GBP, TRY)
- Multiple subscription frequencies (daily, weekly, monthly, yearly)
- Category-based organization (sports, news, entertainment, lifestyle, technology, finance, politics, other)

### Email Reminders
- Automated email reminders via Upstash Workflows
- Multiple reminder intervals: 7, 5, 2, and 1 day before renewal
- Customizable email templates
- Email delivery via Nodemailer

## 🛡️ Arcjet Bot Protection

This project integrates **Arcjet** for comprehensive security and bot protection:

- **Shield Protection**: Live mode protection against malicious requests
- **Bot Detection**: Automatically detects and blocks bots (allows search engines)
- **Rate Limiting**: Token bucket algorithm with configurable limits
  - Refill rate: 5 tokens per interval
  - Interval: 10 seconds
  - Capacity: 10 tokens

The Arcjet middleware protects API endpoints from:
- Bot traffic
- Rate limit abuse
- Malicious requests
- Automated attacks

## ⚡ Upstash Workflows for Email Reminders

**Upstash Workflows** powers the automated email reminder system:

- **Workflow Automation**: Triggers email reminders at scheduled intervals
- **Reliable Execution**: Ensures reminders are sent even if the service is temporarily unavailable
- **Multiple Reminders**: Sends reminders at 7, 5, 2, and 1 day before subscription renewal
- **Smart Scheduling**: Automatically calculates reminder dates based on renewal dates
- **Workflow Tracking**: Each subscription creation returns a workflow run ID for monitoring

### How It Works

1. When a subscription is created, a workflow is triggered via Upstash
2. The workflow calculates reminder dates (7, 5, 2, 1 days before renewal)
3. The workflow sleeps until each reminder date
4. On each reminder date, an email is automatically sent to the user
5. The workflow stops if the subscription is cancelled or expired

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB database
- Arcjet account and API key
- Upstash account with QStash token
- Email service credentials (for Nodemailer)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd subscription-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create `.env.development.local` or `.env.production.local` files with:

```env
# Server
PORT=3000
NODE_ENV=development
SERVER_URL=http://localhost:3000

# MongoDB
DB_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d

# Arcjet
ARCJET_KEY=your_arcjet_api_key

# Upstash QStash
QSTASH_URL=your_qstash_url
QSTASH_TOKEN=your_qstash_token

# Nodemailer
EMAIL_HOST=your_email_host
EMAIL_PORT=587
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_password
ACCOUNT_EMAIL=your_account_email
```

4. Start the development server:
```bash
npm run dev
```

5. Start the production server:
```bash
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/sign-up` - Register a new user
- `POST /api/v1/auth/sign-in` - Login user
- `POST /api/v1/auth/sign-out` - Logout user

### Subscriptions
- `POST /api/v1/subscriptions` - Create a new subscription (requires auth)
- `GET /api/v1/subscriptions` - Get all subscriptions (requires auth)
- `GET /api/v1/subscriptions/:id` - Get a specific subscription (requires auth)
- `GET /api/v1/subscriptions/user/:id` - Get user's subscriptions (requires auth)

### Workflows
- `POST /api/v1/workflows/subscription/reminder` - Workflow endpoint for email reminders (internal)

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Arcjet (bot protection, rate limiting)
- **Workflows**: Upstash Workflows (QStash)
- **Email**: Nodemailer
- **Date Handling**: Day.js
- **Password Hashing**: bcryptjs

## 📝 Project Structure

```
subscription-tracker/
├── app.js
├── config/
│   ├── arcjet.js
│   ├── env.js
│   ├── nodemailer.js
│   └── upstash.js
├── controllers/
│   ├── auth.controller.js
│   ├── subscription.controller.js
│   ├── user.controller.js
│   └── workflow.controller.js
├── database/
│   └── mongodb.js
├── middlewares/
│   ├── arcjet.middleware.js
│   ├── auth.middleware.js
│   └── error.middleware.js
├── models/
│   ├── subscription.model.js
│   └── user.model.js
├── routes/
│   ├── auth.routes.js
│   ├── subscription.routes.js
│   ├── user.routes.js
│   └── workflow.routes.js
└── utils/
    ├── email-template.js
    └── send-email.js
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Arcjet bot protection and rate limiting
- Input validation and sanitization
- Error handling middleware
- Secure cookie management

## 📧 Email Reminder System

The email reminder system uses Upstash Workflows to ensure reliable delivery:

- Reminders are sent at 7, 5, 2, and 1 day before renewal
- Emails include subscription details, renewal date, and payment information
- Workflows automatically handle scheduling and retries
- System checks subscription status before sending reminders