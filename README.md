# RT Services – Service Center Appointment Automation

## Overview

**RT Services – Service Center Appointment Automation** is a full-stack application designed to streamline customer appointment booking and communication.

The system allows users to submit service appointment requests through a web interface and automatically sends a **professional confirmation email** containing all submitted details.

The project emphasizes **automation, reliability, and clear customer communication**, making it ideal for service centers, repair teams, and support operations that require structured appointment handling with minimal manual intervention.

---

## Key Features

* Online service appointment submission
* Automated workflow processing using **n8n**
* AI-generated, professional confirmation emails
* Clear and readable email format for customers
* All customer-submitted details included in emails
* Centralized automation and email handling
* Scalable and deployment-ready architecture

---

## Tech Stack

### Frontend & API

* **Next.js (App Router)**
* **TypeScript**
* **React**
* REST API using Next.js API routes

### Automation & AI

* **n8n** for workflow automation
* **AI Agent node** for generating structured email content
* **Structured JSON output parsing** for reliability

### Email

* **SMTP / Gmail integration** via n8n
* Custom sender name and branded email output

### Infrastructure & Deployment

* **GitHub** for source control
* **Vercel** for frontend hosting
* **Render** for hosting n8n workflows

> **Note:** All credentials, API keys, tokens, and personal identifiers are managed securely through environment variables and are not included in this repository.

---

## How It Works

1. A customer submits an appointment request through the web form
2. The form data is sent to a Next.js API endpoint
3. The API forwards the data to an n8n webhook
4. n8n processes the request:

   * Stores appointment details
   * Generates a professional confirmation email using AI
   * Sends the email to the customer
5. The customer receives a **structured, readable confirmation email** branded by RT Services

---

## Installation & Setup

### Prerequisites

* Node.js **v18 or later**
* npm or yarn
* n8n (local or hosted)
* SMTP or Gmail account for sending emails

---

### Run the Frontend Locally

```bash
npm install
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

---

### Run n8n Locally

```bash
n8n
```

The n8n editor will be available at:

```
http://localhost:5678
```

Import the provided workflow into n8n and configure credentials using environment variables.

---

## Security & Best Practices

* No API keys or credentials are committed to the repository
* All sensitive values are managed via environment variables
* Webhooks can be secured using tokens or custom headers
* Emails are generated using controlled prompts to avoid data leakage

---

## Use Cases

* Service center appointment confirmations
* Repair and maintenance scheduling
* Automated customer communication
* AI-assisted business workflows

---

## Company

**RT Services**

An automated solution for service appointment management and customer communication.
