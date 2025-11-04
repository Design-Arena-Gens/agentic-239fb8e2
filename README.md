# AI Instagram Influencer

Automated Instagram content generation system powered by AI. Generate daily posts and videos with AI-generated images, captions, and hashtags.

## 🚀 Live Demo

**[https://agentic-239fb8e2.vercel.app](https://agentic-239fb8e2.vercel.app)**

## ✨ Features

- **AI-Generated Content**: Creates engaging captions using GPT-4
- **Image Generation**: Generates beautiful images using DALL-E 3
- **Video Support**: Supports video post generation
- **Auto Scheduling**: Schedule posts to publish daily automatically
- **Instagram Integration**: Ready to post directly to Instagram (credentials required)
- **Theme Customization**: Generate content around specific themes
- **Daily Cron Jobs**: Automated daily posting via Vercel Cron

## 🛠️ Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenAI API** - GPT-4 for captions, DALL-E 3 for images
- **Replicate** - Alternative image/video generation
- **Vercel** - Hosting and deployment
- **Vercel Cron** - Scheduled daily posts

## 📦 Setup

### 1. Clone and Install

```bash
git clone <your-repo>
cd ai-influencer
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file:

```env
# Required for AI generation
OPENAI_API_KEY=your_openai_api_key_here

# Optional - for enhanced image/video generation
REPLICATE_API_TOKEN=your_replicate_api_token_here

# Optional - for actual Instagram posting
INSTAGRAM_USERNAME=your_instagram_username
INSTAGRAM_PASSWORD=your_instagram_password

# Optional - for cron job security
CRON_SECRET=your_secret_here

# Your deployment URL
NEXT_PUBLIC_URL=https://agentic-239fb8e2.vercel.app
```

### 3. Run Locally

```bash
npm run dev
```

### 4. Deploy to Vercel

```bash
vercel deploy --prod
```

## 📝 How to Use

1. **Generate Content**: Choose image/video, optionally specify theme, click "Generate Content"
2. **Preview**: Review AI-generated content, caption, and hashtags
3. **Publish**: Post now or schedule for daily automation

## 🤖 Automated Daily Posts

Vercel Cron job runs daily at 10 AM UTC (configured in `vercel.json`)

## 🔑 API Keys Required

- **OpenAI API Key** (Required): https://platform.openai.com/api-keys
- **Instagram Credentials** (Optional): For direct posting
- **Replicate Token** (Optional): https://replicate.com/account

## 📂 Project Structure

```
├── app/
│   ├── api/          # API endpoints
│   ├── page.tsx      # Main UI
│   └── globals.css   # Styles
└── vercel.json       # Cron config
```

Built with Next.js, OpenAI, and Vercel
