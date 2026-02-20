const { v4: uuidv4 } = require('uuid');

class ContextManager {
  constructor() {
    this.conversations = new Map();
    this.userProfiles = new Map();
  }

  createConversation(userId) {
    const conversationId = uuidv4();
    const conversation = {
      id: conversationId,
      userId: userId,
      messages: [],
      context: {
        lastIntent: null,
        lastEntity: null,
        currentTopic: null,
        userPreferences: {}
      },
      startTime: new Date(),
      lastActivityTime: new Date()
    };

    this.conversations.set(conversationId, conversation);
    return conversationId;
  }

  getOrCreateConversation(userId, conversationId) {
    if (conversationId && this.conversations.has(conversationId)) {
      const conversation = this.conversations.get(conversationId);
      conversation.lastActivityTime = new Date();
      return conversation;
    }

    // Create new conversation if not found or not provided
    return this.createConversation(userId);
  }

  updateContext(conversationId, contextData) {
    if (this.conversations.has(conversationId)) {
      const conversation = this.conversations.get(conversationId);
      conversation.context = { ...conversation.context, ...contextData };
      conversation.lastActivityTime = new Date();
    }
  }

  addMessage(conversationId, message, sender = 'user') {
    if (this.conversations.has(conversationId)) {
      const conversation = this.conversations.get(conversationId);
      conversation.messages.push({
        sender: sender,
        text: message,
        timestamp: new Date()
      });
      conversation.lastActivityTime = new Date();
    }
  }

  getConversationHistory(conversationId, limit = 10) {
    if (this.conversations.has(conversationId)) {
      const conversation = this.conversations.get(conversationId);
      return {
        conversationId: conversation.id,
        userId: conversation.userId,
        messages: conversation.messages.slice(-limit),
        context: conversation.context
      };
    }
    return null;
  }

  getContext(conversationId) {
    if (this.conversations.has(conversationId)) {
      return this.conversations.get(conversationId).context;
    }
    return null;
  }

  setUserPreference(userId, key, value) {
    let profile = this.userProfiles.get(userId);
    if (!profile) {
      profile = { userId: userId, preferences: {} };
      this.userProfiles.set(userId, profile);
    }
    profile.preferences[key] = value;
  }

  getUserPreferences(userId) {
    const profile = this.userProfiles.get(userId);
    return profile ? profile.preferences : {};
  }

  clearOldConversations(maxAgeMinutes = 60) {
    const now = new Date();
    for (const [id, conversation] of this.conversations.entries()) {
      const ageMinutes = (now - conversation.lastActivityTime) / (1000 * 60);
      if (ageMinutes > maxAgeMinutes) {
        this.conversations.delete(id);
      }
    }
  }
}

module.exports = { ContextManager };
