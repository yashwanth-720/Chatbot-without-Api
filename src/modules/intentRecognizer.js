const natural = require('natural');

class IntentRecognizer {
  constructor() {
    this.classifier = new natural.BayesClassifier();
    this.intents = {
      greeting: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon'],
      product_inquiry: ['product', 'item', 'details', 'information', 'what', 'tell me about', 'features'],
      pricing: ['price', 'cost', 'how much', 'expensive', 'fee', 'rate', 'charges'],
      order_status: ['order', 'status', 'tracking', 'delivery', 'shipped', 'when will', 'where is'],
      return_policy: ['return', 'refund', 'exchange', 'policy', 'warranty', 'guarantee'],
      technical_support: ['problem', 'issue', 'error', 'broken', 'not working', 'help', 'support', 'fix'],
      account: ['account', 'password', 'login', 'register', 'profile', 'update'],
      payment: ['payment', 'pay', 'card', 'billing', 'invoice'],
      goodbye: ['bye', 'goodbye', 'see you', 'later', 'farewell', 'exit']
    };

    this.trainClassifier();
  }

  trainClassifier() {
    // Train the classifier with intent examples
    for (const [intent, examples] of Object.entries(this.intents)) {
      examples.forEach(example => {
        this.classifier.addDocument(example, intent);
      });
    }

    this.classifier.train();
  }

  recognize(message) {
    const normalizedMessage = message.toLowerCase().trim();
    const tokens = normalizedMessage.split(/\s+/);

    // Get classification result
    const classifications = this.classifier.getClassifications(normalizedMessage);

    if (classifications.length > 0) {
      const intent = classifications[0].label;
      const confidence = classifications[0].value;

      return {
        intent: intent,
        confidence: confidence,
        tokens: tokens
      };
    }

    return {
      intent: 'unknown',
      confidence: 0,
      tokens: tokens
    };
  }
}

module.exports = { IntentRecognizer };
