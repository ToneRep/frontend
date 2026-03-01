# ToneRep

ToneRep is an AI-powered tool that analyzes and replicates writing styles. It allows users to create "tone profiles" from their own writing or from other authors, which can then be used to generate content that matches that specific voice.

## Features

-   **Analyze Your Voice**: Connect Gmail, Google Drive, or upload files to create a personal tone profile.
-   **Explore Voices**: Browse trending authors or search for specific profiles (LinkedIn, X, Substack, etc.).
-   **Tone Replication**: Generate a "Master Prompt" that instructs AI models (ChatGPT, Claude, Gemini) to write in a specific style.
-   **Platform Detection**: Automatically detects platforms from links.

## Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v4
-   **Animations**: Motion (formerly Framer Motion)
-   **Icons**: Lucide React

## Getting Started

### Prerequisites

-   Node.js 18+
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/tonerep.git
    cd tonerep
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  Set up environment variables:
    Copy `.env.example` to `.env.local` and add your API keys (if any).
    ```bash
    cp .env.example .env.local
    ```

4.  Run the development server:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `/app`: Next.js App Router pages and layouts.
-   `/app/components`: Reusable UI components.
-   `/app/dashboard`: Dashboard page logic.
-   `/app/how-it-works`: "How it Works" page.

## Contributing

1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## License

Distributed under the MIT License. See `LICENSE` for more information.
