cd path/to/your-project-folder
# CarrotToons - A Daily Goal Tracker

This is a Next.js starter project for a cute and aesthetic daily goal tracker app. It uses Genkit to power AI-driven motivational messages and sticker rewards.

## Getting Started Locally

To run this project on your own computer using VS Code, follow these steps:

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 20 or later) installed on your system.

### 2. Install Dependencies

Open your terminal in the project's root directory and run the following command to install the required packages:

```bash
npm install
```

### 3. Set Up Environment Variables

The application uses the Google AI API for its generative features. You'll need to provide your API key.

1.  Create a new file named `.env.local` in the root of the project.
2.  Visit [Google AI Studio](https://aistudio.google.com/app/apikey) to generate an API key.
3.  Add the following line to your `.env.local` file, replacing `YOUR_API_KEY_HERE` with the key you just created:

```
GEMINI_API_KEY=YOUR_API_KEY_HERE
```

### 4. Run the Development Server

Once the dependencies are installed and your environment variable is set, you can start the app with:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Key Files

-   **`src/app/page.tsx`**: The main entry point and layout of the application.
-   **`src/components/`**: Contains all the React components used to build the UI.
-   **`src/ai/flows/`**: Holds the Genkit flows that define the AI prompts and logic.
-   **`src/app/globals.css`**: The place to customize the application's color theme and global styles.
