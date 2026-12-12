# React Demo App

A responsive three-page React application built with JavaScript, React Hooks, Context API, React Router, and Jest + React Testing Library.

## Features

1. **Login Page (`/login`)**
   - Phone number validation (required field, must start with `+254` and contain 9 digits)
   - Mock authentication accepting `+254712345678`
   - Inline error messages and persistent login state via `localStorage`
   - Automatic redirect to the Main Page upon login

2. **Main Page (`/`)**
   - Fetches member profiles from `https://jsonplaceholder.typicode.com/users`
   - Handles loading and retryable error states
   - Dynamic search filtering across name, username, email, company, and city
   - Clicking any card opens the corresponding Detail Page

3. **Detail Page (`/items/:id`)**
   - Fetches detailed profile information and recent posts from JSONPlaceholder
   - Includes loading/error handling and a link to return to the Main Page

## Project Structure

```text
src/
  __tests__/        # Jest & React Testing Library test suites
  components/       # Reusable UI & route-guard components
  context/          # AuthContext for login state and localStorage persistence
  pages/            # LoginPage, MainPage, DetailPage
  services/         # REST API client for JSONPlaceholder
  styles/           # Global responsive CSS
  utils/            # Phone validation and mock auth helpers
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open the local URL printed in the terminal (by default `http://localhost:5173`) and sign in with `+254712345678`.

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```

