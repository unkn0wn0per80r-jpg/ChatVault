# ChatVault User Testing Checklist

## 🧪 Test Each Feature

### 1. Authentication
- [ ] Sign up with new email/password
- [ ] Login with existing account
- [ ] Logout
- [ ] Error messages display correctly

### 2. Import Conversation
**Test with this sample:**
```
You: Hello, can you help me with Python?
Assistant: Of course! I'd be happy to help you with Python.
You: How do I create a list?
Assistant: In Python, you can create a list using square brackets: my_list = [1, 2, 3]
```

- [ ] Click "NEW_CHAT" or press N
- [ ] Paste sample conversation
- [ ] Add title: "Python Help"
- [ ] Select source: "ChatGPT"
- [ ] Click SAVE
- [ ] Conversation appears in sidebar
- [ ] Click conversation to view
- [ ] Messages display correctly (user right, assistant left)

### 3. Folders
- [ ] Click "FOLDERS" to expand/collapse
- [ ] Click "All Conversations" - shows all
- [ ] Click "Uncategorized" - filters correctly
- [ ] Counts are accurate

### 4. Sources
- [ ] Click "SOURCES" to expand/collapse
- [ ] Sources list shows (ChatGPT, etc.)
- [ ] Click a source - filters conversations
- [ ] Counts are accurate

### 5. Search
- [ ] Type in search box
- [ ] Filters conversations by title
- [ ] Filters conversations by source
- [ ] Clear search shows all again

### 6. Tags
- [ ] Open a conversation
- [ ] Type tag name in input
- [ ] Press Enter to add tag
- [ ] Tag appears
- [ ] Click X on tag to remove
- [ ] Tags persist after refresh

### 7. Notes
- [ ] Click notes icon (sticky note)
- [ ] Notes panel opens
- [ ] Type markdown notes
- [ ] Click SAVE
- [ ] Notes persist

### 8. Export
- [ ] Click download icon
- [ ] Export modal opens
- [ ] Select TXT format
- [ ] Click EXPORT
- [ ] File downloads
- [ ] Try JSON, MD, CSV formats

### 9. Copy to Clipboard
- [ ] Click copy icon
- [ ] Success checkmark appears
- [ ] Paste elsewhere - content is there

### 10. AI Agent
- [ ] Click "AGENT" button
- [ ] Modal opens
- [ ] Type: "What conversations do I have?"
- [ ] Agent searches and responds
- [ ] (Optional) Add Groq API key for AI responses

### 11. Auto Sync
- [ ] Click "SYNC" button
- [ ] Modal opens
- [ ] Can paste API keys
- [ ] Info boxes display correctly

### 12. API Access
- [ ] Click "API" button
- [ ] Modal opens
- [ ] API key is generated
- [ ] Click copy on API key
- [ ] Click show/hide key
- [ ] Click regenerate key
- [ ] Code examples display
- [ ] Click copy on code examples

### 13. Settings
- [ ] Click settings gear icon
- [ ] Settings modal opens
- [ ] Click each tab (Account, Privacy, Notifications, Appearance, Data)
- [ ] Toggle switches work
- [ ] Dropdowns work
- [ ] Click SAVE_CHANGES
- [ ] Settings persist

### 14. Keyboard Shortcuts
- [ ] Press N - opens new conversation
- [ ] Press A - opens AI agent
- [ ] Press ESC - closes modals

### 15. Visual Elements
- [ ] ASCII art displays on welcome screen
- [ ] Animated borders on left/right sides
- [ ] Header displays correctly
- [ ] Sidebar displays correctly
- [ ] Empty states show when no conversations

### 16. Encryption
- [ ] Open browser console (F12)
- [ ] Save a conversation
- [ ] Look for console logs:
  - 🔒 Original data
  - 🔐 Encrypted data
- [ ] Check localStorage - data should be encrypted

### 17. Delete Conversation
- [ ] Hover over conversation in sidebar
- [ ] Trash icon appears
- [ ] Click trash icon
- [ ] Confirm deletion
- [ ] Conversation is removed

## 🐛 Known Issues to Check

1. **Messages not displaying**: Check console for errors
2. **Particles not visible**: Removed - using ASCII borders instead
3. **Modal not closing**: ESC key should work
4. **Search not working**: Check if filtering logic is correct
5. **Tags not saving**: Check localStorage

## ✅ Expected Behavior

- All data encrypted before storage
- Smooth animations
- No console errors
- Fast performance
- Clean black & white aesthetic
- Responsive design

## 🔧 If Something Doesn't Work

1. Check browser console for errors
2. Clear localStorage and try again
3. Refresh the page
4. Check if component is imported correctly
5. Verify state management is working
