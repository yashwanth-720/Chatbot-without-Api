const { DialogueFlowEngine } = require('./dialogueFlowEngine');
const { v4: uuidv4 } = require('uuid');

class ChatbotEngine {
  constructor() {
    this.dialogueFlowEngine = new DialogueFlowEngine();
    this.conversationSessions = new Map();
  }

  processMessage(message, userId = null, conversationId = null) {
    // Generate userId if not provided
    const actualUserId = userId || uuidv4();

    try {
      // Process message through dialogue flow engine
      const result = this.dialogueFlowEngine.processMessage(
        message,
        actualUserId,
        conversationId
      );

      // Store or update session
      this.conversationSessions.set(result.conversationId, {
        userId: actualUserId,
        conversationId: result.conversationId,
        lastMessageTime: new Date(),
        messageCount: (this.conversationSessions.get(result.conversationId)?.messageCount || 0) + 1
      });

      return result;
    } catch (error) {
      console.error('Error in ChatbotEngine.processMessage:', error);
      return {
        success: false,
        error: error.message,
        conversationId: conversationId
      };
    }
  }

  getConversationHistory(userId) {
    return this.dialogueFlowEngine.getConversationHistory(userId);
  }

  getSessionInfo(conversationId) {
    return this.conversationSessions.get(conversationId) || null;
  }

  closeSession(conversationId) {
    const result = this.dialogueFlowEngine.closeConversation(conversationId);
    if (result.success) {
      this.conversationSessions.delete(conversationId);
    }
    return result;
  }

  getAllActiveSessions() {
    return Array.from(this.conversationSessions.values());
  }

  clearExpiredSessions(maxAgeMinutes = 60) {
    const now = new Date();
    for (const [id, session] of this.conversationSessions.entries()) {
      const ageMinutes = (now - session.lastMessageTime) / (1000 * 60);
      if (ageMinutes > maxAgeMinutes) {
        this.conversationSessions.delete(id);
      }
    }
  }

  getStats() {
    return {
      activeSessions: this.conversationSessions.size,
      totalConversations: this.dialogueFlowEngine.contextManager.conversations.size,
      totalUsers: this.dialogueFlowEngine.contextManager.userProfiles.size
    };
  }
}

module.exports = { ChatbotEngine };
