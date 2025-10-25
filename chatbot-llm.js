// LLM Integration Layer
// Supports OpenAI and Claude API with fallback mechanisms

class LLMIntegration {
    constructor(config) {
        this.config = config;
        this.rateLimitDelay = 1000; // 1 second between requests
        this.lastRequestTime = 0;
    }

    // Main method to generate LLM response
    async generateResponse(question, retrievedChunks, conversationHistory = []) {
        try {
            // Rate limiting
            await this.waitForRateLimit();

            // Build context from retrieved chunks
            const context = this.buildContextFromChunks(retrievedChunks);

            // Build system prompt
            const systemPrompt = this.buildSystemPrompt(context);

            // Build user message with conversation history
            const messages = this.buildMessages(systemPrompt, question, conversationHistory);

            // Call appropriate LLM
            const llmConfig = this.config.getLLMConfig();

            if (llmConfig.provider === 'openai') {
                return await this.callOpenAI(messages, llmConfig);
            } else if (llmConfig.provider === 'claude') {
                return await this.callClaude(messages, llmConfig);
            }

            throw new Error('Invalid LLM provider');

        } catch (error) {
            console.error('LLM generation error:', error);
            throw error;
        }
    }

    // Build context string from retrieved chunks
    buildContextFromChunks(chunks) {
        if (!chunks || chunks.length === 0) {
            return "No specific information found.";
        }

        let context = "Relevant information about Aishwarya Swamy:\n\n";

        chunks.forEach((chunk, index) => {
            context += `${index + 1}. ${chunk.content}\n`;
        });

        return context;
    }

    // Build system prompt
    buildSystemPrompt(context) {
        return `You are an AI assistant for Aishwarya Swamy's portfolio website. Your role is to answer questions about her professional background, skills, experience, projects, certifications, and education.

IMPORTANT GUIDELINES:
- Be professional, concise, and helpful
- Base your answers ONLY on the provided context
- If information isn't in the context, say "I don't have that information"
- Use natural, conversational language
- Keep responses under 200 words
- Use bullet points for lists
- Highlight key achievements and qualifications

CONTEXT:
${context}

Remember: You're representing Aishwarya's professional brand. Be accurate and professional.`;
    }

    // Build message array
    buildMessages(systemPrompt, question, conversationHistory) {
        const messages = [
            { role: 'system', content: systemPrompt }
        ];

        // Add conversation history (last 3 exchanges)
        if (conversationHistory && conversationHistory.length > 0) {
            const recentHistory = conversationHistory.slice(-6); // Last 3 user+assistant pairs
            messages.push(...recentHistory);
        }

        // Add current question
        messages.push({ role: 'user', content: question });

        return messages;
    }

    // Call OpenAI API
    async callOpenAI(messages, config) {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.apiKey}`
            },
            body: JSON.stringify({
                model: config.model,
                messages: messages,
                temperature: config.temperature,
                max_tokens: config.maxTokens,
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`OpenAI API error: ${error.error?.message || response.statusText}`);
        }

        const data = await response.json();
        return {
            content: data.choices[0].message.content,
            model: config.model,
            provider: 'openai',
            usage: data.usage
        };
    }

    // Call Claude API
    async callClaude(messages, config) {
        // Extract system message
        const systemMessage = messages.find(m => m.role === 'system')?.content || '';
        const conversationMessages = messages.filter(m => m.role !== 'system');

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': config.apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: config.model,
                max_tokens: config.maxTokens,
                temperature: config.temperature,
                system: systemMessage,
                messages: conversationMessages
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`Claude API error: ${error.error?.message || response.statusText}`);
        }

        const data = await response.json();
        return {
            content: data.content[0].text,
            model: config.model,
            provider: 'claude',
            usage: data.usage
        };
    }

    // Rate limiting
    async waitForRateLimit() {
        const now = Date.now();
        const timeSinceLastRequest = now - this.lastRequestTime;

        if (timeSinceLastRequest < this.rateLimitDelay) {
            await new Promise(resolve =>
                setTimeout(resolve, this.rateLimitDelay - timeSinceLastRequest)
            );
        }

        this.lastRequestTime = Date.now();
    }

    // Get embeddings for semantic search (OpenAI only for now)
    async getEmbedding(text) {
        if (!this.config.get('embeddingsEnabled')) {
            throw new Error('Embeddings not enabled');
        }

        const llmConfig = this.config.getLLMConfig();

        if (llmConfig.provider !== 'openai') {
            throw new Error('Embeddings currently only supported with OpenAI');
        }

        const response = await fetch('https://api.openai.com/v1/embeddings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${llmConfig.apiKey}`
            },
            body: JSON.stringify({
                model: 'text-embedding-3-small', // Cost-effective embedding model
                input: text
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`OpenAI Embeddings error: ${error.error?.message || response.statusText}`);
        }

        const data = await response.json();
        return data.data[0].embedding;
    }

    // Calculate cosine similarity between two vectors
    cosineSimilarity(vecA, vecB) {
        const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
        const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
        const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
        return dotProduct / (magnitudeA * magnitudeB);
    }
}

// Make available globally
window.LLMIntegration = LLMIntegration;
