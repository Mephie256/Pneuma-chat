# Pneuma AI Chatbot 🤖⛪

A modern, intelligent church assistant chatbot for **Freedom Experience Ministry**. Built with Next.js, React, and powered by AI to provide spiritual guidance, church information, and biblical wisdom.

## ✨ Features

- **🎨 Modern WhatsApp-style UI** - Clean, responsive chat interface
- **🤖 AI-Powered Responses** - Uses OpenRouter API with free AI models
- **⛪ Church-Focused** - Specifically designed for Freedom Experience Ministry
- **🌐 Live Website Integration** - Scrapes real content from church website
- **📱 Mobile-First Design** - Fully responsive for all devices
- **🌙 Dark/Light Mode** - Toggle between themes
- **⚡ Real-time Chat** - Instant responses with typing indicators
- **🙏 Spiritual Guidance** - Biblical wisdom and prayer support

## 🚀 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenRouter API (Free models)
- **Web Scraping**: Cheerio
- **Icons**: Lucide React
- **Font**: Inter

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Mephie256/pneuma-chatbot.git
   cd pneuma-chatbot
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:

   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔑 Getting OpenRouter API Key

1. Visit [OpenRouter.ai](https://openrouter.ai/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to your `.env.local` file

## 🎯 Usage

- **Ask about the church**: "Tell me about Freedom Experience Ministry"
- **Service times**: "What are your service times?"
- **Prayer requests**: "I need prayer for..."
- **Biblical guidance**: "What does the Bible say about..."
- **Church programs**: "What programs do you offer?"

## 🤖 AI Models Used

The bot automatically tries multiple free AI models:

- `meta-llama/llama-3.1-8b-instruct:free`
- `meta-llama/llama-3.2-3b-instruct:free`
- `google/gemma-2-9b-it:free`
- `microsoft/phi-3-mini-128k-instruct:free`

## 🌐 Website Integration

The bot scrapes live content from [freedomexperienceministry.org](https://freedomexperienceministry.org/) to provide accurate, up-to-date information about:

- Church services and events
- Mission and values
- Programs and ministries
- Contact information

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `OPENROUTER_API_KEY` environment variable
4. Deploy!

---

**Built with ❤️ for Freedom Experience Ministry**

_"For where two or three gather in my name, there am I with them." - Matthew 18:20_
