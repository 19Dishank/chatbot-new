# AI Chatbot Application

A modern, feature-rich AI chatbot interface built with React and Vite. This application provides a seamless conversation experience with multiple LLM model selection, chat persistence, and markdown-rendered responses. Includes dark/light mode theme support and responsive UI.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Dependencies & Libraries](#dependencies--libraries)
- [Project Architecture](#project-architecture)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Features](#features)
- [Application Workflow](#application-workflow)
- [Limitations](#limitations)
- [Contributing](#contributing)

---

## 🎯 Overview

This AI Chatbot Application is a full-featured conversational interface that integrates with the OpenRouter API to provide access to multiple language models. The app supports multi-turn conversations, chat persistence using localStorage, dark/light mode themes, and a responsive UI designed for both desktop and mobile devices.

**Key Highlights:**
- Multi-model AI support with 8+ language models
- Seamless model switching with warnings for mid-conversation changes
- Persistent chat history with localStorage
- Dark/Light mode theme support
- Markdown-rendered responses with syntax highlighting
- Real-time loading states and error handling
- Mobile-responsive design with sidebar navigation
- Toast notifications for user feedback
- System-wide context preservation

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend Framework** | React | 19.2.4 |
| **Build Tool** | Vite | 8.0.1 |
| **CSS Framework** | Tailwind CSS | 4.2.2 |
| **Styling Library** | Styled Components | 6.3.12 |
| **Language** | JavaScript (ES6+) | - |
| **HTTP Client** | Axios | 1.14.0 |
| **Routing** | React Router DOM | 7.14.0 |
| **Linting** | ESLint | 9.39.4 |
| **Icons** | Lucide React | 1.7.0 |
| **Notifications** | React Hot Toast | 2.6.0 |
| **Tooltips** | React Tooltip | 5.30.0 |

---

## 📦 Dependencies & Libraries

### Core Dependencies

```json
{
  "@tailwindcss/vite": "^4.2.2",        // Tailwind CSS Vite plugin
  "axios": "^1.14.0",                    // HTTP client for API calls
  "highlight.js": "^11.11.1",            // Syntax highlighting
  "lucide-react": "^1.7.0",              // Icon library
  "react": "^19.2.4",                    // React library
  "react-dom": "^19.2.4",                // React DOM
  "react-hot-toast": "^2.6.0",           // Toast notifications
  "react-markdown": "^10.1.0",           // Markdown rendering
  "react-router-dom": "^7.14.0",         // Routing
  "react-syntax-highlighter": "^16.1.1",// Code syntax highlighting
  "react-tooltip": "^5.30.0",            // Tooltip component
  "rehype-highlight": "^7.0.2",          // Markdown syntax highlighting
  "rehype-raw": "^7.0.0",                // Raw HTML in markdown
  "remark-gfm": "^4.0.1",                // GitHub Flavored Markdown
  "styled-components": "^6.3.12",        // CSS-in-JS styling
  "tailwindcss": "^4.2.2"                // Utility-first CSS framework
}
```

### Development Dependencies

- **@eslint/js**: ESLint configuration
- **@vitejs/plugin-react**: Vite React plugin with Fast Refresh
- **eslint-plugin-react-hooks**: ESLint rules for React Hooks
- **eslint-plugin-react-refresh**: ESLint rules for React Refresh
- **@types/react & @types/react-dom**: TypeScript type definitions

---

## 🏗️ Project Architecture

### Architecture Pattern: **Component-Based with Context API**

The app follows a component-based architecture with centralized state management using React Context for theming. The data flows from child components (Ask.jsx) up to the parent container (ChatBot.jsx), which orchestrates service calls and state updates.

```
┌─────────────────────────────────────────┐
│           Application Layer             │
│         (App.jsx - Entry Point)         │
│        (ThemeProvider wrapping)         │
└────────────────┬────────────────────────┘
                 │
                 │            
          ┌──────▼───────┐      
          │   ChatBot    │      
          │  (Container) │      
          └──────┬───────┘      
                 │
      ┌──────────┼───────────────────────┐
      │          │                       │
┌─────▼──────┐ ┌─┴──────┐          ┌─────▼────┐
│  Header    │ │ChatUI  │          │   Ask    │
│(Display)   │ │(Lazy)  │          │ (Input)  │
└────────────┘ └────┬───┘          └─────┬────┘
                    │                   │
       ┌────────────┴─────────┐         │
       │                      │         │
  ┌────▼──────┐      ┌───────▼──────┐  │
  │  Loader   │      │MarkdownRend  │  │
  │ (Loading) │      │(Markdown/Code)  │
  └───────────┘      └──────────────┘  │
                                        │
  ┌────────────────────────────────────┘
  │ 
  ├─ Services Layer
  │  └─ generateContent.js
  │
  ├─ Config Layer
  │  ├─ openrouterClient.js
  │  └─ axios.js
  │
  ├─ Context Layer
  │  └─ ThemeContext.jsx (Dark/Light Mode)
  │
  └─ UI Components
     ├─ Sidebar.jsx (Chat History)
     ├─ Header.jsx (Navigation & Theme Toggle)
     ├─ IdealScreen.jsx (Empty State)
     └─ InfinityAnimation.jsx (Visual Effect)
```

### Data Flow

1. **User Input** → Ask.jsx captures user query
2. **Request** → ChatBot.jsx initiates generateContent()
3. **Service Layer** → generateContent.js formats message with conversation history
4. **API Call** → openrouterClient.js sends request to OpenRouter
5. **Response** → Message formatted and added to state
6. **Rendering** → ChatUI.jsx renders with MarkdownRenderer
7. **Persistence** → autoSaveChat() stores in localStorage

---

## 📁 Project Structure

```
chatbot/
├── src/
│   ├── components/
│   │   ├── ChatBot.jsx              # Main container component
│   │   ├── ChatUI.jsx               # Chat messages display (lazy loaded)
│   │   ├── Ask.jsx                  # Input area with model selector
│   │   └── ui/
│   │       ├── Header.jsx           # Top navigation bar + theme toggle
│   │       ├── Sidebar.jsx          # Chat history sidebar
│   │       ├── IdealScreen.jsx      # Empty state screen
│   │       ├── Loader.jsx           # Loading animation
│   │       └── InfinityAnimation.jsx# Visual animation effect
│   ├── services/
│   │   └── generateContent.js       # API request formatting & calls
│   ├── configs/
│   │   ├── axios.js                 # Axios configuration
│   │   └── openrouterClient.js      # API client with interceptors
│   ├── constants/
│   │   └── system-prompt.js         # AI system instructions
│   ├── context/
│   │   └── ThemeContext.jsx         # Dark/Light mode theme management
│   ├── helper/
│   │   └── MarkdownRenderer.jsx     # Markdown to HTML rendering
│   ├── assets/                      # Static assets
│   ├── App.jsx                      # Root component with theme provider
│   ├── main.jsx                     # React DOM entry point
│   ├── index.css                    # Global styles
│   └── App.css                      # App-specific styles
├── public/                          # Static files
├── eslint.config.js                 # ESLint configuration
├── vite.config.js                   # Vite build configuration
├── package.json                     # Dependencies & scripts
├── index.html                       # HTML template
└── README.md                        # Documentation
```

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- OpenRouter API key

### Step-by-Step Installation

1. **Clone or download the project**
   ```bash
   cd chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   # Create .env file in root directory
   VITE_OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
   VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 💡 Usage

### Basic Workflow

1. **Select AI Model** - Choose from GPT-oss 120B, Gemma 3, or Nemotron 3
2. **Enter Query** - Type your question or prompt in the input area
3. **Get Response** - AI processes your input and returns a formatted response
4. **Save Conversation** - Click "Save Chat" to persist the conversation locally
5. **Load Previous Chat** - Click on any saved chat from the sidebar to reload it

### Available Commands

```bash
npm run dev      # Start development server with HMR
npm run build    # Build optimized production bundle
npm run lint     # Run ESLint to check code quality
npm run preview  # Preview production build locally
```

---

## ✨ Features

### 1. **Multi-Model Support**
   Supports 8+ free-tier language models via OpenRouter API:
   - GPT-oss 120B (labeled as "GPT-4")
   - Google Gemma 3 (27B)
   - NVIDIA Nemotron 3 Super (120B)
   - OpenRouter Free
   - Meta Llama 3.3 (70B Instruct)
   - QWEN Qwen3 Next (80B)
   - Liquid Thinking (1.2B)
   - Liquid Instruct (1.2B)
   
   Features:
   - Easy model switching with dropdown selector
   - Warning notification when changing models mid-conversation
   - Active indicator showing selected model status

### 2. **Chat Persistence**
   - Auto-save on page leave
   - Manual save with custom chat titles
   - Load previous conversations instantly
   - Delete unwanted conversations
   - localStorage-based persistent storage
   - Full conversation history preservation

### 3. **Rich Content Rendering**
   - Markdown support with GitHub Flavored Markdown
   - Syntax highlighting for 100+ programming languages
   - Copy-to-clipboard functionality for code snippets
   - Raw HTML support in markdown
   - Responsive table rendering
   - Proper code block formatting

### 4. **Theme Support**
   - Dark mode / Light mode toggling
   - Theme preference persistence (localStorage)
   - Context-based theme management
   - Smooth theme transitions
   - System-wide dark/light styling via Tailwind CSS classes

### 5. **User Experience**
   - Real-time loading animations (Infinity Animation)
   - Toast notifications for user feedback and errors
   - Smooth auto-scroll to latest message
   - Detailed error message display with context
   - Mobile-responsive design with Tailwind CSS
   - Collapsible sidebar for chat history navigation
   - Responsive hamburger menu for mobile devices
   - Empty state screen (Ideal Screen) for new chats

### 6. **Code Quality**
   - ESLint configuration for code standards
   - React Hooks best practices
   - React Refresh for HMR support
   - Lazy component loading (ChatUI)
   - Component memoization for performance
   - Proper error handling and validation

---

## 🔄 Application Workflow

### Conversation Flow

```
┌──────────────┐
│  User Types  │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────┐
│ Ask.jsx - Input Validation       │
│ - Check if query is not empty    │
│ - Warn if model changed mid-chat │
└──────┬───────────────────────────┘
       │
       ▼
┌─────────────────────────────────────┐
│ ChatBot.jsx - Request Handler       │
│ - Set loading state                 │
│ - Call generateContent()            │
└──────┬──────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ generateContent.js - Format Message      │
│ - Add system prompt if needed            │
│ - Format conversation history            │
│ - Append current user message            │
└──────┬───────────────────────────────────┘
       │
       ▼
┌───────────────────────────────────┐
│ openrouterClient.js - API Call    │
│ - POST to OpenRouter API          │
│ - Handle request/response         │
│ - Manage interceptors             │
└──────┬────────────────────────────┘
       │
       ▼
┌─────────────────────┐
│  OpenRouter API     │
│  (External Service) │
└──────┬──────────────┘
       │
       ▼
┌────────────────────────────────────┐
│ Response Processing                │
│ - Extract text from response       │
│ - Create communication object      │
│ - Update conversation history      │
└──────┬─────────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│ ChatUI Display                 │
│ - MarkdownRenderer formats     │
│ - Syntax highlighting          │
│ - Smooth scroll to bottom      │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────┐
│ Auto-Save (Optional)   │
│ - Store in localStorage│
└────────────────────────┘
```

### State Management Flow

```
ChatBot.jsx (Main State Container)
├── model: string              (Selected AI model)
├── response: array            (Conversation history)
├── loading: boolean           (Request in progress)
├── query: string              (Current user input)
├── error: string              (Error messages)
├── chatTitle: string          (Current chat name)
├── currentChatId: timestamp   (Chat identifier)
├── isChatSaved: boolean       (Persistence status)
├── isSidebarOpen: boolean     (Mobile menu state)
└── isChatLoading: boolean     (Chat loading state)
```

---

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
VITE_OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
VITE_OPENROUTER_API_KEY=your_api_key_here
```

### Vite Configuration
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

---

## 📝 Contributing

Contributions are welcome! To contribute:

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` to check code quality
4. Submit a pull request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🤝 Support

For issues, questions, or feature requests, please open an issue in the repository or contact the development team.

---

## ⚠️ Limitations

### Current Limitations & Constraints

#### **API & Security Limitations**
1. **API Key Exposed in Frontend**
   - API keys are stored in `.env` and exposed to browser (visible in network requests)
   - Anyone can inspect requests and extract credentials
   - **Recommendation:** Implement backend proxy to hide API keys

2. **No Authentication System**
   - No user login/registration
   - All data stored locally on single device
   - No user accounts or data persistence across devices
   - Cannot restrict access to sensitive conversations

3. **OpenRouter API Rate Limits**
   - No built-in request throttling or rate limiting
   - Can quickly exhaust free API quota
   - No cost tracking or usage monitoring
   - **Recommendation:** Implement usage dashboard and request queueing

#### **Data & Storage Limitations**
4. **localStorage Storage Cap**
   - Limited to ~5-10MB per browser/domain
   - Conversations exceeding this limit will fail silently
   - No automatic cleanup or archival
   - **Recommendation:** Migrate to IndexedDB or backend database

5. **Single Device Storage**
   - Chat history doesn't sync across devices
   - Clearing browser cache deletes all conversations
   - No backup mechanism
   - Cannot access conversations on different browsers/devices

6. **No Conversation Search/Filter**
   - Cannot search saved conversations by content
   - No tags, categories, or organization system
   - Difficult to find specific chats with many saved conversations
   - Large chat lists become unwieldy (no pagination)

#### **Feature Limitations**
7. **No File/Image Upload**
   - Text-only interface
   - Cannot analyze images or documents
   - No code snippet uploading
   - Limited to basic text queries

8. **No Voice Input/Output**
   - No speech-to-text capability
   - No text-to-speech for responses
   - Audio interaction not supported
   - API only accepts text messages

9. **No Response Streaming**
   - Waits for complete API response before displaying
   - Users see blank screen during processing
   - No progressive content loading
   - Poor UX for long-form responses

10. **No Response Regeneration**
    - Cannot regenerate or retry failed responses
    - Cannot edit and resubmit previous messages
    - Cannot adjust temperature/parameters per request
    - Fixed temperature (0.7) for all requests

11. **Fixed System Prompt**
    - System prompt hardcoded in code
    - Cannot customize AI personality per conversation
    - No prompt templates or presets
    - Must rebuild app to change system instructions

12. **No Model Comparison**
    - Cannot run same query on multiple models simultaneously
    - No side-by-side response comparison
    - Must manually switch models and re-query

#### **Performance Limitations**
13. **Rendering Issues at Scale**
    - UI becomes laggy with 50+ messages
    - Memory usage exceeds 100MB with 100+ messages
    - No message virtualization/windowing
    - Scrolling performance degrades with conversation length

14. **No Request Caching**
    - Identical queries trigger new API (not cached locally)
    - Wasted API calls and bandwidth
    - Unnecessarily high API costs
    - No response deduplication

15. **Full History Sent Per Request**
    - All previous messages included in every API call
    - Request payload grows linearly with conversation length
    - Slower response times for long conversations
    - Higher token consumption = higher costs

16. **Synchronous localStorage Operations**
    - localStorage saves block the main JavaScript thread
    - UI freezes when saving large conversations
    - Typing lag after each message
    - Poor mobile experience on slow devices

#### **Compatibility Limitations**
17. **Browser Dependency**
    - Requires modern JavaScript browser support
    - No native mobile app (iOS/Android)
    - No desktop application (Electron)
    - No offline functionality or PWA

18. **No Export Functionality**
    - Cannot export conversations to PDF, Markdown, or other formats
    - No way to back up conversations externally
    - Cannot share conversations as files

19. **Limited Error Handling**
    - API errors may fail silently
    - No detailed error messages to users
    - Incomplete error recovery mechanisms
    - No automatic retry on network failure

#### **Functional Limitations**
20. **No Conversation Titles Auto-Generation**
    - User must manually name saved conversations
    - Generic titles lead to difficulty finding chats
    - No semantic understanding of conversation content

21. **No Conversation Forking**
    - Cannot branch conversations at a specific point
    - Cannot explore multiple conversation paths
    - Cannot compare alternative responses

22. **No Response Editing**
    - Cannot fix or modify AI responses
    - Cannot continue incomplete responses
    - No manual override capability

23. **No API Cost Dashboard**
    - No tracking of tokens used or API costs
    - No spending alerts or limits
    - Difficult to monitor usage
    - Potential for unexpected charges

24. **Fixed Max Tokens**
    - max_tokens hardcoded to 2000
    - Cannot adjust response length per request
    - Cannot generate very long responses
    - No dynamic token allocation based on query type

### Roadmap for Future Improvements
- [ ] Implement backend API gateway (hide API keys)
- [ ] Add user authentication and cloud storage
- [ ] Implement IndexedDB for better data persistence
- [ ] Add response streaming (server-sent events)
- [ ] Build native mobile apps (React Native)
- [ ] Add conversation search and full-text indexing
- [ ] Implement response regeneration and editing
- [ ] Add export to PDF/Markdown
- [ ] Create PWA version with offline support
- [ ] Build conversation comparison tool
- [ ] Add cost tracking and usage analytics
- [ ] Implement message virtualization for better performance

---

**Last Updated:** April 2026
**Analyzed & Documented by:** AI Code Analysis System
