const natural = require('natural');

class EntityExtractor {
  constructor() {
    this.patterns = {
      email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
      phone: /(\+?1[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}\b/g,
      orderNumber: /order\s*#?(\d+)|(\d{6,})/gi,
      date: /\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b|\b(today|tomorrow|yesterday)\b/gi,
      name: /(?:my name is|i'm|i am)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/gi
    };

    this.entityTypes = {
      EMAIL: 'email',
      PHONE: 'phone',
      ORDER_NUMBER: 'order_number',
      DATE: 'date',
      NAME: 'name'
    };
  }

  extract(message) {
    const entities = {};

    // Extract using regex patterns
    for (const [type, pattern] of Object.entries(this.patterns)) {
      const matches = message.match(pattern);
      if (matches) {
        const key = this.entityTypes[type.toUpperCase()] || type;
        entities[key] = matches;
      }
    }

    // Extract using tokenization and simple NER
    const tokens = new natural.WordTokenizer().tokenize(message);
    this.extractNamedEntities(tokens, entities);

    return entities;
  }

  extractNamedEntities(tokens, entities) {
    // Simple name entity extraction
    const capitalizedTokens = tokens.filter(token => /^[A-Z][a-z]+/.test(token));
    if (capitalizedTokens.length > 0 && !entities.name) {
      entities.name = capitalizedTokens.join(' ');
    }

    return entities;
  }

  getEntityType(value) {
    for (const [pattern, type] of Object.entries(this.patterns)) {
      if (pattern.test(value)) {
        return this.entityTypes[pattern.toUpperCase()] || type;
      }
    }
    return 'unknown';
  }
}

module.exports = { EntityExtractor };
