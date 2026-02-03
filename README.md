# TODO APP Backend

This is the backend API for the TODO APP project, built with Node.js and Express.

## Prerequisites

- Node.js installed on your machine.

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

### Development Mode

Runs the server with `nodemon` for hot-reloading.

```bash
npm run dev
```

### Production Mode

Runs the server using `node`.

```bash
npm start
```

The server will start on port **3000** (or the port defined in your `.env` file).

## API Endpoints

- **GET** `/api/main`
  - Returns a welcome message.

## Technologies Used

- **Express**: Fast, unopinionated, minimalist web framework for Node.js.
- **Dotenv**: Module to load environment variables from a `.env` file.
- **Morgan**: HTTP request logger middleware.
- **Cors**: Middleware to enable Cross-Origin Resource Sharing.
