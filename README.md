# MosaLingua Clone - Language Learning Platform

This project is a full-stack language learning platform inspired by MosaLingua. It includes a React/TypeScript frontend, a Node.js/Express backend, and a MySQL database.

## Project Structure

- `frontend/`: Contains the React.js frontend application.
- `backend/`: Contains the Node.js (Express) backend API.
- `sql/`: Contains the `init.sql` script to set up the MySQL database.

---

## 1. Local Setup (using WAMP or similar stack)

### Prerequisites

- [WAMP Server](https://www.wampserver.com/en/) (or XAMPP/MAMP) with Apache and MySQL (64-bit).
- [Node.js](https://nodejs.org/) (LTS version recommended).

### Step 1: Database Setup

1.  **Start WAMP Server**: Ensure Apache and MySQL services are running.
2.  **Open phpMyAdmin**:
    -   Click on the WAMP icon in the system tray.
    -   Go to `phpMyAdmin` (default user is `root` with no password).
3.  **Import the SQL Script**:
    -   Create a new database named `mosalingua_clone`.
    -   Select the `mosalingua_clone` database.
    -   Go to the "Import" tab.
    -   Click "Choose File" and select the `sql/init.sql` file from this project.
    -   Click "Go" to run the script. The tables and sample data will be created.

### Step 2: Backend Setup

1.  **Navigate to the backend directory**:
    ```bash
    cd backend
    ```
2.  **Create a `.env` file**:
    -   Copy the contents of `.env.example` into a new file named `.env`.
    -   Update the database credentials if you have a password for your MySQL `root` user.
    ```
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=YOUR_WAMP_MYSQL_PASSWORD  # Often empty by default
    DB_NAME=mosalingua_clone
    JWT_SECRET=a_very_secret_key_for_jwt
    PORT=5000
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Run the backend server**:
    ```bash
    npm run dev
    ```
    The backend API will be running on `http://localhost:5000`.

### Step 3: Frontend Setup

1.  **Open a new terminal**.
2.  **Navigate to the frontend directory**:
    ```bash
    cd frontend
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Run the frontend development server**:
    ```bash
    npm run dev
    ```
    The frontend application will be available at `http://localhost:3000`. It is pre-configured to proxy API requests to the backend.

---

## 2. Online Deployment (Render.com)

Render is a great choice for hosting this type of project. We will deploy the backend as a "Web Service" and the frontend as a "Static Site". We will also use Render's managed MySQL for the database.

### Step 1: Push to GitHub/GitLab

- Create a new repository on GitHub or GitLab and push the entire project (`backend`, `frontend`, `sql`, `README.md`).

### Step 2: Deploy the Database

1.  From the Render dashboard, click **New +** > **MySQL**.
2.  Give it a name (e.g., `mosalingua-db`) and choose a region.
3.  Click **Create Database**.
4.  Once created, go to the database's "Info" page and copy the **Internal Connection String**. You will need this for the backend.

### Step 3: Deploy the Backend (Web Service)

1.  Click **New +** > **Web Service**.
2.  Connect your GitHub/GitLab repository and select it.
3.  Configure the service:
    -   **Name**: `mosalingua-backend` (or similar).
    -   **Root Directory**: `backend`.
    -   **Environment**: `Node`.
    -   **Build Command**: `npm install && npm run build`.
    -   **Start Command**: `npm start`.
4.  Go to the **Environment** tab and add the following secrets/variables:
    -   `DB_HOST`: From your Render MySQL connection details.
    -   `DB_USER`: From your Render MySQL connection details.
    -   `DB_PASSWORD`: From your Render MySQL connection details.
    -   `DB_NAME`: From your Render MySQL connection details.
    -   `JWT_SECRET`: A strong, randomly generated string.
    -   `PORT`: `5000` (Render will map this internally).
5.  Click **Create Web Service**.
6.  **Important**: Once the backend is deployed, you need to populate the database.
    -   Go to your database's "Connect" tab on Render and use a tool like DBeaver, TablePlus, or the `mysql` CLI to connect to it.
    -   Run the contents of the `sql/init.sql` script to create the tables.

### Step 4: Deploy the Frontend (Static Site)

1.  Click **New +** > **Static Site**.
2.  Select the same repository.
3.  Configure the site:
    -   **Name**: `mosalingua-frontend` (or similar).
    -   **Root Directory**: `frontend`.
    -   **Build Command**: `npm install && npm run build`.
    -   **Publish Directory**: `dist`.
4.  Add a **Rewrite Rule** to handle client-side routing:
    -   **Source**: `/*`
    -   **Destination**: `/index.html`
    -   **Action**: `Rewrite`
5.  Add an **Environment Variable** to point to your backend API:
    -   **Key**: `VITE_API_URL`
    -   **Value**: The URL of your deployed backend service (e.g., `https://mosalingua-backend.onrender.com`).
    -   *Note*: You would need to modify the frontend code (`axios` instances) to use `import.meta.env.VITE_API_URL` instead of the proxy for production builds. The current code uses a proxy for development and would need this adjustment for a production deployment.
6.  Click **Create Static Site**.

Your application is now live! The static site will be your main URL.
