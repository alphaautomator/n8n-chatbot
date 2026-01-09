# History Chatbot - n8n Chat Integration

A React application that integrates with n8n's chat module, allowing users to connect to their n8n webhook and start chatting.

## Features

- 🎯 Simple webhook URL input interface
- 💬 Full integration with @n8n/chat module
- 🎨 Beautiful, modern UI with gradient design
- 📱 Fully responsive design
- 🚀 Ready to deploy to Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- An n8n instance with a configured webhook

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## How to Use

1. **Create an n8n Workflow:**
   - Log into your n8n instance
   - Create a new workflow
   - Add a "Webhook" trigger node
   - Add a "Chat" node and configure it with your AI/LLM integration
   - Activate the workflow and copy the production webhook URL

2. **Use the App:**
   - Enter your webhook URL in the input field
   - Click "Start Chat"
   - Begin chatting with your n8n-powered bot!

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)

3. Click "Add New Project"

4. Import your repository

5. Vercel will automatically detect the Vite configuration

6. Click "Deploy"

### Option 3: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/history-chatbot)

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Project Structure

```
history-chatbot/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **@n8n/chat** - n8n chat integration module
- **CSS3** - Styling with gradients and modern design

## Environment Variables

This app doesn't require any environment variables as the webhook URL is provided by the user at runtime.

## Troubleshooting

### Chat doesn't appear
- Make sure your webhook URL is correct
- Verify your n8n workflow is activated
- Check the browser console for errors

### Styling issues
- Clear your browser cache
- Make sure `@n8n/chat/style.css` is imported

## License

MIT

## Support

For issues with:
- **This app**: Open an issue in this repository
- **n8n chat module**: Visit [n8n documentation](https://docs.n8n.io/)
- **Vercel deployment**: Check [Vercel documentation](https://vercel.com/docs)
