// Chatbot Configuration
// Store API keys and settings for enhanced RAG features

class ChatbotConfig {
    constructor() {
        // Load configuration from localStorage
        this.config = this.loadConfig();
    }

    loadConfig() {
        const saved = localStorage.getItem('chatbot_config');
        if (saved) {
            return JSON.parse(saved);
        }

        // Default configuration
        return {
            // LLM Settings
            llmEnabled: false,
            llmProvider: 'openai', // 'openai' or 'claude'
            openaiApiKey: '',
            claudeApiKey: '',

            // Model Selection
            openaiModel: 'gpt-4o-mini', // Cost-effective option
            claudeModel: 'claude-3-haiku-20240307', // Fast and affordable

            // Hybrid Mode Settings
            hybridMode: true, // Use templates for simple, LLM for complex
            complexityThreshold: 5, // Score threshold for using LLM

            // Conversation Memory
            memoryEnabled: true,
            maxMemoryMessages: 5, // Keep last 5 messages for context

            // Vector Embeddings
            embeddingsEnabled: false, // Requires API calls
            embeddingProvider: 'openai', // 'openai' or 'local'

            // Fallback Settings
            fallbackToTemplate: true, // If LLM fails, use template response
            maxRetries: 2,
            timeout: 10000, // 10 seconds

            // Advanced Settings
            temperature: 0.7, // LLM creativity (0.0 - 1.0)
            maxTokens: 300, // Max response length
            streaming: false, // Stream responses (future feature)
        };
    }

    saveConfig() {
        localStorage.setItem('chatbot_config', JSON.stringify(this.config));
    }

    get(key) {
        return this.config[key];
    }

    set(key, value) {
        this.config[key] = value;
        this.saveConfig();
    }

    // Validate API keys are set
    isLLMConfigured() {
        if (this.config.llmProvider === 'openai') {
            return !!this.config.openaiApiKey;
        } else if (this.config.llmProvider === 'claude') {
            return !!this.config.claudeApiKey;
        }
        return false;
    }

    // Get current LLM configuration
    getLLMConfig() {
        if (this.config.llmProvider === 'openai') {
            return {
                provider: 'openai',
                apiKey: this.config.openaiApiKey,
                model: this.config.openaiModel,
                temperature: this.config.temperature,
                maxTokens: this.config.maxTokens
            };
        } else {
            return {
                provider: 'claude',
                apiKey: this.config.claudeApiKey,
                model: this.config.claudeModel,
                temperature: this.config.temperature,
                maxTokens: this.config.maxTokens
            };
        }
    }

    // Reset to defaults
    reset() {
        localStorage.removeItem('chatbot_config');
        this.config = this.loadConfig();
    }
}

// Global config instance
window.chatbotConfig = new ChatbotConfig();
