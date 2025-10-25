// Conversation Memory System
// Tracks conversation history for context-aware responses

class ConversationMemory {
    constructor(maxMessages = 5) {
        this.maxMessages = maxMessages;
        this.messages = [];
        this.sessionId = this.generateSessionId();
    }

    generateSessionId() {
        return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // Add a message to conversation history
    addMessage(role, content, metadata = {}) {
        const message = {
            role, // 'user' or 'assistant'
            content,
            timestamp: Date.now(),
            metadata // Additional info like chunks used, model, etc.
        };

        this.messages.push(message);

        // Keep only last N messages
        if (this.messages.length > this.maxMessages * 2) { // *2 because user+assistant pairs
            this.messages = this.messages.slice(-this.maxMessages * 2);
        }

        return message;
    }

    // Get recent messages for context
    getRecentMessages(count = null) {
        const n = count || this.maxMessages * 2;
        return this.messages.slice(-n);
    }

    // Get conversation context as string
    getContextString() {
        return this.messages
            .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
            .join('\n');
    }

    // Get conversation context for LLM (OpenAI format)
    getContextForLLM() {
        return this.messages.map(msg => ({
            role: msg.role === 'assistant' ? 'assistant' : 'user',
            content: msg.content
        }));
    }

    // Check if there's relevant context for current query
    hasRelevantContext(query) {
        if (this.messages.length === 0) return false;

        const queryLower = query.toLowerCase();
        const recentMessages = this.getRecentMessages(4); // Last 2 exchanges

        // Check for follow-up indicators
        const followUpIndicators = [
            'more', 'tell me more', 'what else', 'and', 'also',
            'that', 'those', 'them', 'it', 'this', 'these',
            'another', 'other', 'any other', 'similar'
        ];

        return followUpIndicators.some(indicator => queryLower.includes(indicator));
    }

    // Get topic of recent conversation
    getConversationTopic() {
        if (this.messages.length === 0) return null;

        const recentMessages = this.getRecentMessages(4);
        const topics = {
            skills: ['skill', 'technology', 'tool', 'know', 'python', 'ai', 'tableau'],
            experience: ['work', 'job', 'experience', 'role', 'position', 'jpmorgan', 'wipro'],
            projects: ['project', 'built', 'created', 'dashboard', 'automation'],
            certifications: ['certification', 'certified', 'pmp', 'credential'],
            education: ['education', 'degree', 'mba', 'studied', 'university']
        };

        const topicScores = {};
        Object.keys(topics).forEach(topic => {
            topicScores[topic] = 0;
        });

        recentMessages.forEach(msg => {
            const contentLower = msg.content.toLowerCase();
            Object.entries(topics).forEach(([topic, keywords]) => {
                keywords.forEach(keyword => {
                    if (contentLower.includes(keyword)) {
                        topicScores[topic] += 1;
                    }
                });
            });
        });

        // Return topic with highest score
        const maxScore = Math.max(...Object.values(topicScores));
        if (maxScore > 0) {
            return Object.keys(topicScores).find(topic => topicScores[topic] === maxScore);
        }

        return null;
    }

    // Clear conversation history
    clear() {
        this.messages = [];
        this.sessionId = this.generateSessionId();
    }

    // Get statistics
    getStats() {
        return {
            sessionId: this.sessionId,
            totalMessages: this.messages.length,
            userMessages: this.messages.filter(m => m.role === 'user').length,
            assistantMessages: this.messages.filter(m => m.role === 'assistant').length,
            conversationTopic: this.getConversationTopic()
        };
    }

    // Export conversation for analysis
    export() {
        return {
            sessionId: this.sessionId,
            messages: this.messages,
            stats: this.getStats(),
            exportedAt: new Date().toISOString()
        };
    }
}

// Make available globally
window.ConversationMemory = ConversationMemory;
