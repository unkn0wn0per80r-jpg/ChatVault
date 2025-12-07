# ChatVault

A secure, end-to-end encrypted vault for storing chat conversations from any AI assistant.

## Features

- **End-to-End Encryption**: All conversations encrypted client-side using Web Crypto API (AES-256-GCM)
- **Universal Import**: Copy/paste conversations from ChatGPT, Claude, Gemini, or any chatbot
- **AI-Powered Search**: Built-in agent to search through your conversation history
- **Auto-Sync**: Automatically sync conversations from ChatGPT, Claude, and Gemini APIs
- **Secure Storage**: Local storage with zero-knowledge architecture
- **ASCII Art Interface**: Minimalist black & white aesthetic inspired by cline.bot and bittensor
- **Export Options**: Download conversations as text files or copy to clipboard
- **Keyboard Shortcuts**: Fast navigation with hotkeys
- **Floating Particles**: Subtle animated background effects

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Firebase (Auth + Firestore)
- Web Crypto API for E2E encryption

## Setup

### 1. Install Dependencies

```bash
cd chatvault
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Email/Password authentication
3. Create a Firestore database
4. Copy your Firebase config and update `src/firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Firestore Security Rules

Add these rules to your Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /conversations/{conversationId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                       request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:5173

## Usage

1. **Create Account**: Sign up with email and password
2. **Import Conversation**: Click "NEW_CHAT" or press `N` and paste your chat history
3. **Supported Formats**:
   ```
   You: Hello!
   Assistant: Hi there!
   
   User: What's AI?
   AI: Artificial Intelligence is...
   ```
4. **AI Agent**: Press `A` or click "AGENT" to search your conversations
5. **Auto-Sync**: Click "SYNC" to configure API keys for automatic syncing
6. **View & Export**: Click any conversation to view, copy, or download

### Keyboard Shortcuts

- `N` - Create new conversation
- `A` - Open AI agent
- `ESC` - Close modals
- `/` - Focus search (coming soon)

## Security

- All conversations are encrypted client-side before upload
- Encryption key derived from user ID using PBKDF2
- Zero-knowledge: Server never sees unencrypted data
- AES-GCM 256-bit encryption

## Build for Production

```bash
npm run build
```

Deploy the `dist` folder to your hosting provider.

## License

MIT
