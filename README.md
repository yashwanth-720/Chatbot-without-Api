# Customer Support Chatbot

A comprehensive customer support chatbot built with Node.js, Express, and Natural Language Processing (NLP). This chatbot includes intent recognition, entity extraction, context management, and a web-based chat interface.

## Features

- **Intent Recognition**: Automatically detects user intent (greeting, product inquiry, pricing, order status, etc.)
- **Entity Extraction**: Extracts relevant entities like email, phone number, order number, and dates
- **Context Management**: Maintains conversation history and user preferences
- **Dialogue Flow Engine**: Manages conversation flow and suggests next actions
- **Response Generation**: Generates contextual responses with suggested actions
- **Web Chat Interface**: User-friendly web-based chat UI
- **REST API**: Backend API for integration with other systems
- **Session Management**: Handles multiple concurrent conversations

## Architecture

```
┌─────────────────────────────────────────────────┐
│         Web Chat Interface (React/Vanilla JS)   │
└────────────────────┬────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────┐
│         Express.js REST API Server              │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │        Chatbot Engine                    │  │
│  │  ┌─────────────────────────────────────┐ │  │
│  │  │  Dialogue Flow Engine               │ │  │
│  │  │  - Intent Recognition               │ │  │
│  │  │  - Entity Extraction                │ │  │
│  │  │  - Response Generation              │ │  │
│  │  │  - Context Management               │ │  │
│  │  └─────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────┘  │
│                                                 │
└─────────────────────────────────────────────────┘
```

## Project Structure

```
customer-support-chatbot/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── js/
│       └── chatbot-client.js
├── src/
│   ├── server.js
│   ├── modules/
│   │   ├── chatbotEngine.js
│   │   ├── dialogueFlowEngine.js
│   │   ├── intentRecognizer.js
│   │   ├── entityExtractor.js
│   │   ├── responseGenerator.js
│   │   └── contextManager.js
│   └── __tests__/
│       └── chatbot.test.js
├── package.json
└── README.md
```

## Installation

1. **Clone the repository** (or navigate to the project directory)
```bash
cd customer-support-chatbot
```

2. **Install dependencies**
```bash
npm install
```

## Usage

### Start the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:5000`

### Access the Web Interface

Open your browser and navigate to:
```
http://localhost:5000
```

### API Endpoints

#### Send a Message
```
POST /api/chat
Content-Type: application/json

{
  "message": "How much does the product cost?",
  "userId": "user123",
  "conversationId": "conv456"  // Optional, auto-generated if not provided
}

Response:
{
  "success": true,
  "conversationId": "conv456",
  "userId": "user123",
  "botResponse": "Our products range from $10 to $500...",
  "intent": "pricing",
  "confidence": 0.95,
  "entities": {
    // extracted entities
  },
  "suggestedActions": ["Compare products", "View details", "Make purchase"],
  "nextActions": ["product_inquiry", "payment"]
}
```

#### Get Conversation History
```
GET /api/conversation/:userId

Response:
{
  "conversationHistory": [
    {
      "conversationId": "conv456",
      "startTime": "2024-01-15T10:30:00Z",
      "messageCount": 5,
      "lastActivity": "2024-01-15T10:35:00Z"
    }
  ]
}
```

#### Health Check
```
GET /api/health

Response:
{
  "status": "OK",
  "message": "Chatbot is running"
}
```

## Supported Intents

The chatbot recognizes the following intents:

1. **greeting** - Greetings and salutations
2. **product_inquiry** - Questions about products/features
3. **pricing** - Price and cost inquiries
4. **order_status** - Order tracking and delivery status
5. **return_policy** - Return, refund, and exchange questions
6. **technical_support** - Technical issues and problems
7. **account** - Account-related questions
8. **payment** - Payment and billing inquiries
9. **goodbye** - Farewell messages
10. **unknown** - Unrecognized intents

## Entity Types

The chatbot can extract the following entities:

- **email**: Email addresses
- **phone**: Phone numbers
- **order_number**: Order identification numbers
- **date**: Date references (today, tomorrow, specific dates)
- **name**: Person names

## Configuration

### Intent Training Data

To add more intents or training examples, edit the `IntentRecognizer` class in `src/modules/intentRecognizer.js`:

```javascript
this.intents = {
  your_intent: ['example1', 'example2', 'example3'],
  // Add more intents here
};
```

### Response Templates

To customize responses, edit the `ResponseGenerator` class in `src/modules/responseGenerator.js`:

```javascript
this.templates = {
  your_intent: [
    'Your response 1',
    'Your response 2',
    'Your response 3'
  ],
  // Add more responses here
};
```

### Dialogue Flow Rules

To define dialogue flows, update the `flowRules` in `src/modules/dialogueFlowEngine.js`:

```javascript
this.flowRules = {
  your_intent: {
    next: ['next_intent1', 'next_intent2'],
    requiresAction: true
  }
};
```

## Testing

Run the test suite:
```bash
npm test
```

Tests are located in `src/__tests__/chatbot.test.js` and cover:
- Intent recognition
- Entity extraction
- Conversation context management
- End-to-end chatbot functionality

## Advanced Features

### Session Management
- Automatic conversation cleanup (default: 60 minutes)
- User profile and preference tracking
- Multi-user conversation support

### NLP Capabilities
- Bayesian text classification for intent recognition
- Regex-based entity extraction
- Tokenization and text normalization

### Scalability
- Stateless API design for horizontal scaling
- Context stored in-memory (can be extended to database)
- Conversation cleanup to manage memory usage

## Future Enhancements

1. Database integration for persistent storage
2. Machine learning model training with real user data
3. Multi-language support
4. Sentiment analysis
5. Integration with external APIs (weather, payment, etc.)
6. Bot escalation to human agents
7. Advanced NLP using transformers (BERT, GPT)
8. Conversation analytics and insights

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing middleware
- **natural**: NLP library for tokenization and classification
- **uuid**: UUID generation for conversation IDs
- **nodemon**: Development auto-reload (dev only)
- **jest**: Testing framework (dev only)

## License

MIT

## Support

For issues or questions, please create an issue in the repository.

## Example Conversations

### Example 1: Product Inquiry
```
User: Hi there!
Bot: Hello! How can I assist you today?

User: Tell me about your premium products
Bot: I can help you learn more about our products. Which one interests you?
[Suggested Actions: View pricing, Add to cart, Read reviews]

User: How much are they?
Bot: Our products range from $10 to $500 depending on features and quality.
[Suggested Actions: Compare products, View details, Make purchase]
```

### Example 2: Order Tracking
```
User: Where's my order?
Bot: I can help you track your order. Please provide your order number.

User: It's order #789456
Bot: [Using extracted order number] Let me check that for you...

User: When will it arrive?
Bot: To check your order status, I'll need your order number.
```

## Integration Example

```javascript
// Using the chatbot in your own Node.js application
const { ChatbotEngine } = require('./src/modules/chatbotEngine');

const chatbot = new ChatbotEngine();

const response = chatbot.processMessage(
  "How much does it cost?",
  "user123",
  "conversation456"
);

console.log(response.botResponse);
// Output: "Our products range from $10 to $500 depending on features and quality."
```

---

Built with ❤️ using Node.js and Natural Language Processing
