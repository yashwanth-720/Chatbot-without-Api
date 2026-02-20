class ChatbotClient {
  constructor() {
    this.userId = this.generateUserId();
    this.conversationId = null;
    this.messageCount = 0;
    this.isInitialized = false;

    this.elements = {
      chatMessages: document.getElementById('chatMessages'),
      userInput: document.getElementById('userInput'),
      sendBtn: document.getElementById('sendBtn'),
      suggestedActions: document.getElementById('suggestedActions'),
      intentInfo: document.getElementById('intentInfo'),
      clearChat: document.getElementById('clearChat')
    };

    this.init();
  }

  init() {
    // Attach event listeners
    this.elements.sendBtn.addEventListener('click', () => this.sendMessage());
    this.elements.userInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.sendMessage();
      }
    });

    this.elements.clearChat.addEventListener('click', () => this.clearChat());

    // Focus input on load
    this.elements.userInput.focus();

    this.isInitialized = true;
  }

  generateUserId() {
    let userId = localStorage.getItem('chatbot_user_id');
    if (!userId) {
      userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('chatbot_user_id', userId);
    }
    return userId;
  }

  async sendMessage() {
    const message = this.elements.userInput.value.trim();

    if (!message) {
      return;
    }

    // Clear input
    this.elements.userInput.value = '';
    this.elements.userInput.focus();

    // Add user message to chat
    this.addMessageToChat(message, 'user');
    this.messageCount++;

    // Show typing indicator
    this.showTypingIndicator();

    try {
      // Send message to server
      const response = await this.fetchChatResponse(message);

      // Remove typing indicator
      this.removeTypingIndicator();

      if (response.success) {
        // Store conversation ID
        this.conversationId = response.conversationId;

        // Add bot response to chat
        this.addMessageToChat(response.botResponse, 'bot');

        // Display suggested actions
        this.displaySuggestedActions(response.suggestedActions);

        // Display intent info
        this.displayIntentInfo(response.intent, response.confidence);
      } else {
        this.addMessageToChat('Sorry, I encountered an error processing your message. Please try again.', 'bot');
      }
    } catch (error) {
      this.removeTypingIndicator();
      console.error('Error sending message:', error);
      this.addMessageToChat('Sorry, I couldn\'t connect to the server. Please check your connection and try again.', 'bot');
    }
  }

  async fetchChatResponse(message) {
    const payload = {
      message: message,
      userId: this.userId,
      conversationId: this.conversationId
    };

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }

  addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${this.escapeHtml(message)}</p>`;

    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = this.getCurrentTime();

    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);

    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.id = 'typing-indicator';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';

    messageDiv.appendChild(contentDiv);
    this.elements.chatMessages.appendChild(messageDiv);
    this.scrollToBottom();
  }

  removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  displaySuggestedActions(actions) {
    this.elements.suggestedActions.innerHTML = '';

    if (actions && actions.length > 0) {
      actions.forEach(action => {
        const btn = document.createElement('button');
        btn.className = 'action-btn';
        btn.textContent = action;
        btn.addEventListener('click', () => {
          this.elements.userInput.value = action;
          this.elements.userInput.focus();
        });

        this.elements.suggestedActions.appendChild(btn);
      });
    }
  }

  displayIntentInfo(intent, confidence) {
    if (intent && intent !== 'unknown') {
      const confidencePercent = (confidence * 100).toFixed(2);
      this.elements.intentInfo.textContent = `Detected intent: ${intent} (${confidencePercent}% confidence)`;
    } else {
      this.elements.intentInfo.textContent = '';
    }
  }

  scrollToBottom() {
    setTimeout(() => {
      this.elements.chatMessages.scrollTop = this.elements.chatMessages.scrollHeight;
    }, 0);
  }

  getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  clearChat() {
    if (confirm('Are you sure you want to clear the chat history?')) {
      this.elements.chatMessages.innerHTML = '';
      this.elements.suggestedActions.innerHTML = '';
      this.elements.intentInfo.textContent = '';
      this.conversationId = null;
      this.messageCount = 0;

      // Add welcome message
      this.addMessageToChat('Hello! The chat has been cleared. How can I help you today?', 'bot');
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.chatbot = new ChatbotClient();
});
