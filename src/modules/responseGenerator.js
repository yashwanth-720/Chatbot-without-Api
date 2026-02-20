class ResponseGenerator {
  constructor() {
    this.templates = {
      greeting: [
        "Hello! How can I assist you today?",
        "Hi there! What can I help you with?",
        "Welcome! How may I help you?"
      ],
      product_inquiry: [
        "What product would you like to know about?",
        "I can help you learn more about our products. Which one interests you?",
        "Tell me which product you'd like to explore."
      ],
      pricing: [
        "Our products range from $10 to $500 depending on features and quality.",
        "I can provide pricing information. Which product are you interested in?",
        "Pricing varies by product. What would you like to know the price for?"
      ],
      order_status: [
        "I can help you track your order. Please provide your order number.",
        "To check your order status, I'll need your order number.",
        "Let me help you track that. Can you share your order number?"
      ],
      return_policy: [
        "We offer a 30-day return policy for most products. Would you like more details?",
        "You can return items within 30 days of purchase in original condition.",
        "Our return policy allows returns within 30 days. What else would you like to know?"
      ],
      technical_support: [
        "I understand you're experiencing an issue. Can you describe the problem?",
        "Let me help you troubleshoot. What seems to be the problem?",
        "I'm here to help. Can you tell me more about the issue?"
      ],
      account: [
        "I can help you with account-related questions. What do you need assistance with?",
        "What account issue can I help you resolve?",
        "How can I assist you with your account?"
      ],
      payment: [
        "I can help with payment information. What do you need?",
        "How can I assist you with your payment?",
        "What payment-related question do you have?"
      ],
      goodbye: [
        "Thank you for contacting us! Have a great day!",
        "Goodbye! Feel free to reach out anytime.",
        "Thanks for chatting. We're here if you need anything else!"
      ],
      unknown: [
        "I'm not sure I understood that. Could you rephrase?",
        "I didn't quite catch that. Can you tell me more?",
        "That's interesting, but could you provide more details?"
      ],
      escalation: [
        "This issue might require our support team. Would you like to escalate?",
        "I recommend speaking with a support specialist for this matter.",
        "This seems complex. Let me connect you with our support team."
      ]
    };
  }

  generateResponse(intent, entities = {}, context = {}) {
    const templates = this.templates[intent] || this.templates.unknown;
    const response = this.getRandomTemplate(templates);

    return {
      message: response,
      intent: intent,
      suggestedActions: this.getSuggestedActions(intent, entities),
      entities: entities
    };
  }

  getRandomTemplate(templates) {
    return templates[Math.floor(Math.random() * templates.length)];
  }

  getSuggestedActions(intent, entities) {
    const actions = {
      greeting: ['Browse products', 'Check order status', 'Contact support'],
      product_inquiry: ['View pricing', 'Add to cart', 'Read reviews'],
      pricing: ['Compare products', 'View details', 'Make purchase'],
      order_status: ['Track order', 'View receipt', 'Contact support'],
      return_policy: ['Start return', 'View policy', 'Contact support'],
      technical_support: ['Share error code', 'Troubleshoot', 'Escalate'],
      account: ['Update profile', 'Change password', 'View settings'],
      payment: ['Update payment method', 'View invoice', 'Contact support'],
      goodbye: ['Start new chat', 'Rate experience'],
      unknown: ['Clarify', 'Speak with agent']
    };

    return actions[intent] || ['Help', 'Contact support'];
  }

  fillTemplate(template, data) {
    let filledTemplate = template;

    for (const [key, value] of Object.entries(data)) {
      const placeholder = `{{${key}}}`;
      filledTemplate = filledTemplate.replace(new RegExp(placeholder, 'g'), value);
    }

    return filledTemplate;
  }
}

module.exports = { ResponseGenerator };
