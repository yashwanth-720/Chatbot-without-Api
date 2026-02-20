const { IntentRecognizer } = require('./intentRecognizer');
const { EntityExtractor } = require('./entityExtractor');
const { ResponseGenerator } = require('./responseGenerator');
const { ContextManager } = require('./contextManager');
const { v4: uuidv4 } = require('uuid');

class DialogueFlowEngine {
  constructor() {
    this.intentRecognizer = new IntentRecognizer();
    this.entityExtractor = new EntityExtractor();
    this.responseGenerator = new ResponseGenerator();
    this.contextManager = new ContextManager();

    // Define dialogue flow rules
    this.flowRules = {
      greeting: {
        next: null,
        requiresAction: false
      },
      product_inquiry: {
        next: ['pricing', 'technical_support'],
        requiresAction: true
      },
      pricing: {
        next: ['product_inquiry', 'payment'],
        requiresAction: false
      },
      order_status: {
        next: ['return_policy', 'technical_support'],
        requiresAction: true
      },
      return_policy: {
        next: ['order_status'],
        requiresAction: false
      },
      technical_support: {
        next: ['escalation'],
        requiresAction: true
      },
      account: {
        next: ['payment', 'technical_support'],
        requiresAction: false
      },
      payment: {
        next: ['account', 'order_status'],
        requiresAction: false
      },
      goodbye: {
        next: null,
        requiresAction: false
      }
    };
  }

  processMessage(userMessage, userId, conversationId) {
    // Get or create conversation
    const conversation = this.contextManager.getOrCreateConversation(userId, conversationId);
    const actualConversationId = conversation.id;

    // Step 1: Recognize intent
    const intentData = this.intentRecognizer.recognize(userMessage);

    // Step 2: Extract entities
    const entities = this.entityExtractor.extract(userMessage);

    // Step 3: Update context
    const currentContext = this.contextManager.getContext(actualConversationId);
    this.contextManager.updateContext(actualConversationId, {
      lastIntent: intentData.intent,
      lastEntity: entities,
      currentTopic: intentData.intent
    });

    // Step 4: Generate response
    const response = this.responseGenerator.generateResponse(
      intentData.intent,
      entities,
      currentContext
    );

    // Step 5: Add messages to conversation history
    this.contextManager.addMessage(actualConversationId, userMessage, 'user');
    this.contextManager.addMessage(actualConversationId, response.message, 'bot');

    // Step 6: Determine next dialogue action
    const nextActions = this.getNextActions(intentData.intent);

    return {
      success: true,
      conversationId: actualConversationId,
      userId: userId,
      botResponse: response.message,
      intent: intentData.intent,
      confidence: intentData.confidence,
      entities: entities,
      suggestedActions: response.suggestedActions,
      nextActions: nextActions,
      contextPreserved: true
    };
  }

  getNextActions(currentIntent) {
    const flowRule = this.flowRules[currentIntent];
    if (!flowRule || !flowRule.next) {
      return [];
    }

    return Array.isArray(flowRule.next) ? flowRule.next : [flowRule.next];
  }

  getConversationHistory(userId) {
    const userConversations = [];

    for (const [id, conversation] of this.contextManager.conversations.entries()) {
      if (conversation.userId === userId) {
        userConversations.push({
          conversationId: id,
          startTime: conversation.startTime,
          messageCount: conversation.messages.length,
          lastActivity: conversation.lastActivityTime
        });
      }
    }

    return userConversations;
  }

  closeConversation(conversationId) {
    const conversation = this.contextManager.conversations.get(conversationId);
    if (conversation) {
      return {
        success: true,
        conversationId: conversationId,
        duration: new Date() - conversation.startTime,
        messageCount: conversation.messages.length
      };
    }

    return {
      success: false,
      error: 'Conversation not found'
    };
  }
}

module.exports = { DialogueFlowEngine };
