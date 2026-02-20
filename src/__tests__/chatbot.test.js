const { ChatbotEngine } = require('../src/modules/chatbotEngine');
const { IntentRecognizer } = require('../src/modules/intentRecognizer');
const { EntityExtractor } = require('../src/modules/entityExtractor');

describe('Chatbot Integration Tests', () => {
  let chatbot;

  beforeEach(() => {
    chatbot = new ChatbotEngine();
  });

  test('should process greeting message', () => {
    const result = chatbot.processMessage('Hello');

    expect(result.success).toBe(true);
    expect(result.intent).toBe('greeting');
    expect(result.botResponse).toBeDefined();
    expect(result.conversationId).toBeDefined();
  });

  test('should process product inquiry', () => {
    const result = chatbot.processMessage('Tell me about your products');

    expect(result.success).toBe(true);
    expect(result.intent).toBe('product_inquiry');
    expect(result.botResponse).toBeDefined();
  });

  test('should process pricing inquiry', () => {
    const result = chatbot.processMessage('How much do they cost?');

    expect(result.success).toBe(true);
    expect(result.intent).toBe('pricing');
  });

  test('should process order status request', () => {
    const result = chatbot.processMessage('Where is my order?');

    expect(result.success).toBe(true);
    expect(['order_status', 'unknown']).toContain(result.intent);
  });

  test('should maintain conversation context', () => {
    const userId = 'test_user_123';
    const result1 = chatbot.processMessage('Hi', userId);
    const conversationId = result1.conversationId;

    const result2 = chatbot.processMessage('I need help', userId, conversationId);

    expect(result2.conversationId).toBe(conversationId);
    expect(result2.success).toBe(true);
  });

  test('should handle unknown intent gracefully', () => {
    const result = chatbot.processMessage('xyzabc12345');

    expect(result.success).toBe(true);
    expect(result.botResponse).toBeDefined();
  });

  test('should retrieve conversation history', () => {
    const userId = 'test_user_456';
    chatbot.processMessage('Hello', userId);
    chatbot.processMessage('How are you?', userId);

    const history = chatbot.getConversationHistory(userId);

    expect(history.length).toBeGreaterThan(0);
  });
});

describe('Intent Recognition Tests', () => {
  let recognizer;

  beforeEach(() => {
    recognizer = new IntentRecognizer();
  });

  test('should recognize greeting intent', () => {
    const result = recognizer.recognize('hello');

    expect(result.intent).toBe('greeting');
    expect(result.confidence).toBeGreaterThan(0);
  });

  test('should recognize product inquiry intent', () => {
    const result = recognizer.recognize('tell me about products');

    expect(result.intent).toBe('product_inquiry');
  });

  test('should recognize pricing intent', () => {
    const result = recognizer.recognize('what is the price');

    expect(result.intent).toBe('pricing');
  });

  test('should tokenize message', () => {
    const result = recognizer.recognize('hello how are you');

    expect(Array.isArray(result.tokens)).toBe(true);
    expect(result.tokens.length).toBeGreaterThan(0);
  });
});

describe('Entity Extraction Tests', () => {
  let extractor;

  beforeEach(() => {
    extractor = new EntityExtractor();
  });

  test('should extract email address', () => {
    const result = extractor.extract('my email is john@example.com');

    expect(result.email).toBeDefined();
    expect(result.email[0]).toBe('john@example.com');
  });

  test('should extract phone number', () => {
    const result = extractor.extract('my phone is 555-123-4567');

    expect(result.phone).toBeDefined();
  });

  test('should extract order number', () => {
    const result = extractor.extract('my order number is 123456');

    expect(result.order_number).toBeDefined();
  });

  test('should extract name', () => {
    const result = extractor.extract('my name is John Smith');

    expect(result.name).toBeDefined();
  });
});
