// AI Chatbot for Portfolio Website
// Answers questions about content on the page

class PortfolioChatbot {
    constructor() {
        this.isOpen = false;
        this.pageContext = null;
        this.isLoading = true;

        // Initialize enhanced features
        this.config = window.chatbotConfig || new ChatbotConfig();
        this.memory = new ConversationMemory(this.config.get('maxMemoryMessages'));
        this.llm = new LLMIntegration(this.config);

        // Vector embeddings cache
        this.embeddingsCache = new Map();

        // Knowledge base (built after data loads)
        this.knowledgeBase = [];

        // Initialize with async data loading
        this.init();
    }

    async init() {
        // Create UI first
        this.createChatbotUI();
        this.attachEventListeners();

        // Load data from JSON
        await this.loadResumeData();

        // Build knowledge base after data loads
        this.knowledgeBase = this.buildKnowledgeBase();

        this.isLoading = false;
    }

    async loadResumeData() {
        try {
            const response = await fetch('resume.json');

            if (!response.ok) {
                throw new Error(`Failed to load resume.json: ${response.status} ${response.statusText}`);
            }

            const resumeData = await response.json();

            // Extract and structure the data
            this.pageContext = {
                name: resumeData.name,
                title: resumeData.title,
                email: resumeData.contact.email,
                phone: resumeData.contact.phone,
                linkedin: resumeData.contact.linkedin,
                about: resumeData.about,
                skills: resumeData.skills,
                experience: resumeData.experience,
                projects: resumeData.projects,
                education: resumeData.education,
                certifications: resumeData.certifications
            };

            console.log('✅ Resume data loaded successfully from JSON');
        } catch (error) {
            console.error('❌ Error loading resume data:', error);

            // Fallback to minimal data structure
            this.pageContext = this.getFallbackData();

            // Show error message in chatbot
            this.showLoadingError();
        }
    }

    getFallbackData() {
        // Minimal fallback data if JSON loading fails
        return {
            name: "Aishwarya Swamy",
            title: "PMP Certified Project Manager",
            email: "aishwaryaswamy14@gmail.com",
            phone: "+91 81979 15001",
            linkedin: "https://www.linkedin.com/in/aishwarya-swamy-pmp%C2%AE-22308411b/",
            about: "PMP certified professional with expertise in project management, data analytics, and AI technologies.",
            skills: { technical: [], ai: [], pm: [] },
            experience: [],
            projects: [],
            education: [],
            certifications: []
        };
    }

    showLoadingError() {
        setTimeout(() => {
            const messagesContainer = document.getElementById('chatbotMessages');
            if (messagesContainer) {
                const errorHTML = `
                    <div class="chatbot-message bot-message" style="background: #fff3cd; border-left: 4px solid #ffc107;">
                        <div class="message-avatar">
                            <i class="fas fa-exclamation-triangle" style="color: #ffc107;"></i>
                        </div>
                        <div class="message-content">
                            <p><strong>⚠️ Data Loading Issue</strong></p>
                            <p>Unable to load complete resume data. Using fallback mode. Some information may be limited.</p>
                        </div>
                    </div>
                `;
                messagesContainer.insertAdjacentHTML('beforeend', errorHTML);
            }
        }, 1000);
    }


    createChatbotUI() {
        const chatbotHTML = `
            <div class="chatbot-container" id="chatbotContainer">
                <button class="chatbot-toggle" id="chatbotToggle">
                    <i class="fas fa-comments"></i>
                </button>

                <div class="chatbot-window" id="chatbotWindow">
                    <div class="chatbot-header">
                        <div class="chatbot-header-info">
                            <i class="fas fa-robot"></i>
                            <span>Ask me anything!</span>
                        </div>
                        <div class="chatbot-header-actions">
                            <button class="chatbot-settings-btn" id="chatbotSettings" title="Settings">
                                <i class="fas fa-cog"></i>
                            </button>
                            <button class="chatbot-close" id="chatbotClose">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </div>

                    <div class="chatbot-messages" id="chatbotMessages">
                        <div class="chatbot-message bot-message">
                            <div class="message-avatar">
                                <i class="fas fa-robot"></i>
                            </div>
                            <div class="message-content">
                                <p>Hi! I'm Aishwarya's AI assistant powered by <strong>Hybrid RAG</strong> technology with <strong>Analytical Intelligence</strong>. I can answer questions, count items, calculate durations, and analyze data. Ask me anything!</p>
                                <div class="quick-questions">
                                    <button class="quick-question">How many certifications does she have?</button>
                                    <button class="quick-question">How long has she worked?</button>
                                    <button class="quick-question">What GenAI projects has she done?</button>
                                    <button class="quick-question">What is her current role?</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="chatbot-input-area">
                        <input
                            type="text"
                            class="chatbot-input"
                            id="chatbotInput"
                            placeholder="Ask about skills, experience, projects..."
                            autocomplete="off"
                        >
                        <button class="chatbot-send" id="chatbotSend">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>

                <!-- Settings Panel -->
                <div class="chatbot-settings-panel" id="chatbotSettingsPanel">
                    <div class="settings-header">
                        <h3><i class="fas fa-cog"></i> Chatbot Settings</h3>
                        <button class="settings-close" id="settingsClose">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="settings-content">
                        <!-- LLM Configuration -->
                        <div class="settings-section">
                            <h4><i class="fas fa-brain"></i> LLM Integration</h4>
                            <label class="settings-toggle">
                                <input type="checkbox" id="llmEnabled">
                                <span>Enable LLM (OpenAI/Claude)</span>
                            </label>

                            <div class="settings-field">
                                <label>Provider:</label>
                                <select id="llmProvider">
                                    <option value="openai">OpenAI (GPT)</option>
                                    <option value="claude">Anthropic (Claude)</option>
                                </select>
                            </div>

                            <div class="settings-field" id="openaiFields">
                                <label>OpenAI API Key:</label>
                                <input type="password" id="openaiApiKey" placeholder="sk-...">
                                <small>Your key is stored locally and never sent anywhere except OpenAI</small>
                            </div>

                            <div class="settings-field" id="claudeFields" style="display:none">
                                <label>Claude API Key:</label>
                                <input type="password" id="claudeApiKey" placeholder="sk-ant-...">
                                <small>Your key is stored locally and never sent anywhere except Anthropic</small>
                            </div>
                        </div>

                        <!-- Hybrid Mode -->
                        <div class="settings-section">
                            <h4><i class="fas fa-route"></i> Hybrid Mode</h4>
                            <label class="settings-toggle">
                                <input type="checkbox" id="hybridMode" checked>
                                <span>Smart routing (Templates for simple, LLM for complex)</span>
                            </label>
                            <div class="settings-field">
                                <label>Complexity Threshold: <span id="thresholdValue">5</span></label>
                                <input type="range" id="complexityThreshold" min="1" max="10" value="5">
                                <small>Lower = use LLM more often</small>
                            </div>
                        </div>

                        <!-- Conversation Memory -->
                        <div class="settings-section">
                            <h4><i class="fas fa-history"></i> Conversation Memory</h4>
                            <label class="settings-toggle">
                                <input type="checkbox" id="memoryEnabled" checked>
                                <span>Remember conversation context</span>
                            </label>
                            <div class="settings-field">
                                <label>Max Messages: <span id="maxMessagesValue">5</span></label>
                                <input type="range" id="maxMemoryMessages" min="2" max="10" value="5">
                            </div>
                            <button class="settings-btn" id="clearMemoryBtn">
                                <i class="fas fa-eraser"></i> Clear Conversation History
                            </button>
                        </div>

                        <!-- Vector Embeddings -->
                        <div class="settings-section">
                            <h4><i class="fas fa-project-diagram"></i> Semantic Search</h4>
                            <label class="settings-toggle">
                                <input type="checkbox" id="embeddingsEnabled">
                                <span>Use vector embeddings (requires OpenAI API)</span>
                            </label>
                            <small>⚠️ Embedding generation costs ~$0.0001 per message</small>
                        </div>

                        <!-- Advanced Settings -->
                        <div class="settings-section">
                            <h4><i class="fas fa-sliders-h"></i> Advanced</h4>
                            <div class="settings-field">
                                <label>Temperature: <span id="temperatureValue">0.7</span></label>
                                <input type="range" id="temperature" min="0" max="1" step="0.1" value="0.7">
                                <small>Higher = more creative, Lower = more focused</small>
                            </div>
                            <div class="settings-field">
                                <label>Max Tokens: <span id="maxTokensValue">300</span></label>
                                <input type="range" id="maxTokens" min="100" max="500" step="50" value="300">
                            </div>
                        </div>

                        <div class="settings-actions">
                            <button class="settings-btn settings-btn-primary" id="saveSettingsBtn">
                                <i class="fas fa-save"></i> Save Settings
                            </button>
                            <button class="settings-btn" id="resetSettingsBtn">
                                <i class="fas fa-undo"></i> Reset to Defaults
                            </button>
                        </div>

                        <div class="settings-info">
                            <p><strong>💡 Tips:</strong></p>
                            <ul>
                                <li>Start without LLM to use free template-based responses</li>
                                <li>Add OpenAI/Claude API key for advanced natural language</li>
                                <li>Hybrid mode optimizes cost by using LLM only when needed</li>
                                <li>Get API keys: <a href="https://platform.openai.com/api-keys" target="_blank">OpenAI</a> | <a href="https://console.anthropic.com/" target="_blank">Claude</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
        this.initializeSettings();
    }

    initializeSettings() {
        // Load current settings into UI
        const config = this.config.config;

        document.getElementById('llmEnabled').checked = config.llmEnabled;
        document.getElementById('llmProvider').value = config.llmProvider;
        document.getElementById('openaiApiKey').value = config.openaiApiKey;
        document.getElementById('claudeApiKey').value = config.claudeApiKey;
        document.getElementById('hybridMode').checked = config.hybridMode;
        document.getElementById('complexityThreshold').value = config.complexityThreshold;
        document.getElementById('thresholdValue').textContent = config.complexityThreshold;
        document.getElementById('memoryEnabled').checked = config.memoryEnabled;
        document.getElementById('maxMemoryMessages').value = config.maxMemoryMessages;
        document.getElementById('maxMessagesValue').textContent = config.maxMemoryMessages;
        document.getElementById('embeddingsEnabled').checked = config.embeddingsEnabled;
        document.getElementById('temperature').value = config.temperature;
        document.getElementById('temperatureValue').textContent = config.temperature;
        document.getElementById('maxTokens').value = config.maxTokens;
        document.getElementById('maxTokensValue').textContent = config.maxTokens;

        // Update provider fields visibility
        this.updateProviderFields(config.llmProvider);
    }

    attachEventListeners() {
        const toggle = document.getElementById('chatbotToggle');
        const close = document.getElementById('chatbotClose');
        const send = document.getElementById('chatbotSend');
        const input = document.getElementById('chatbotInput');

        toggle.addEventListener('click', () => this.toggleChatbot());
        close.addEventListener('click', () => this.closeChatbot());
        send.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Quick question buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-question')) {
                this.sendMessage(e.target.textContent);
            }
        });

        // Settings panel
        document.getElementById('chatbotSettings').addEventListener('click', () => this.openSettings());
        document.getElementById('settingsClose').addEventListener('click', () => this.closeSettings());
        document.getElementById('saveSettingsBtn').addEventListener('click', () => this.saveSettings());
        document.getElementById('resetSettingsBtn').addEventListener('click', () => this.resetSettings());
        document.getElementById('clearMemoryBtn').addEventListener('click', () => this.clearMemory());

        // Provider switcher
        document.getElementById('llmProvider').addEventListener('change', (e) => {
            this.updateProviderFields(e.target.value);
        });

        // Range sliders
        document.getElementById('complexityThreshold').addEventListener('input', (e) => {
            document.getElementById('thresholdValue').textContent = e.target.value;
        });
        document.getElementById('maxMemoryMessages').addEventListener('input', (e) => {
            document.getElementById('maxMessagesValue').textContent = e.target.value;
        });
        document.getElementById('temperature').addEventListener('input', (e) => {
            document.getElementById('temperatureValue').textContent = e.target.value;
        });
        document.getElementById('maxTokens').addEventListener('input', (e) => {
            document.getElementById('maxTokensValue').textContent = e.target.value;
        });
    }

    openSettings() {
        document.getElementById('chatbotSettingsPanel').classList.add('open');
    }

    closeSettings() {
        document.getElementById('chatbotSettingsPanel').classList.remove('open');
    }

    updateProviderFields(provider) {
        const openaiFields = document.getElementById('openaiFields');
        const claudeFields = document.getElementById('claudeFields');

        if (provider === 'openai') {
            openaiFields.style.display = 'block';
            claudeFields.style.display = 'none';
        } else {
            openaiFields.style.display = 'none';
            claudeFields.style.display = 'block';
        }
    }

    saveSettings() {
        // Save all settings
        this.config.set('llmEnabled', document.getElementById('llmEnabled').checked);
        this.config.set('llmProvider', document.getElementById('llmProvider').value);
        this.config.set('openaiApiKey', document.getElementById('openaiApiKey').value);
        this.config.set('claudeApiKey', document.getElementById('claudeApiKey').value);
        this.config.set('hybridMode', document.getElementById('hybridMode').checked);
        this.config.set('complexityThreshold', parseInt(document.getElementById('complexityThreshold').value));
        this.config.set('memoryEnabled', document.getElementById('memoryEnabled').checked);
        this.config.set('maxMemoryMessages', parseInt(document.getElementById('maxMemoryMessages').value));
        this.config.set('embeddingsEnabled', document.getElementById('embeddingsEnabled').checked);
        this.config.set('temperature', parseFloat(document.getElementById('temperature').value));
        this.config.set('maxTokens', parseInt(document.getElementById('maxTokens').value));

        // Update memory max messages
        this.memory.maxMessages = this.config.get('maxMemoryMessages');

        // Show success message
        this.showSettingsSaved();
    }

    resetSettings() {
        if (confirm('Reset all settings to defaults? This will clear your API keys.')) {
            this.config.reset();
            this.initializeSettings();
            this.showSettingsSaved('Settings reset to defaults!');
        }
    }

    clearMemory() {
        if (confirm('Clear conversation history?')) {
            this.memory.clear();
            this.showSettingsSaved('Conversation history cleared!');
        }
    }

    showSettingsSaved(message = 'Settings saved successfully!') {
        const saveBtn = document.getElementById('saveSettingsBtn');
        const originalText = saveBtn.innerHTML;
        saveBtn.innerHTML = `<i class="fas fa-check"></i> ${message}`;
        saveBtn.style.background = '#27ae60';

        setTimeout(() => {
            saveBtn.innerHTML = originalText;
            saveBtn.style.background = '';
        }, 2000);
    }

    toggleChatbot() {
        this.isOpen = !this.isOpen;
        const window = document.getElementById('chatbotWindow');
        const toggle = document.getElementById('chatbotToggle');

        if (this.isOpen) {
            window.classList.add('open');
            toggle.classList.add('hidden');
        } else {
            window.classList.remove('open');
            toggle.classList.remove('hidden');
        }
    }

    closeChatbot() {
        this.isOpen = false;
        document.getElementById('chatbotWindow').classList.remove('open');
        document.getElementById('chatbotToggle').classList.remove('hidden');
    }

    async sendMessage(messageText = null) {
        const input = document.getElementById('chatbotInput');
        const message = messageText || input.value.trim();

        if (!message) return;

        // Check if still loading
        if (this.isLoading) {
            this.addMessage(message, 'user');
            this.showTypingIndicator();
            setTimeout(() => {
                this.hideTypingIndicator();
                this.addMessage('Please wait, I\'m still loading resume data...', 'bot');
            }, 500);
            input.value = '';
            return;
        }

        this.addMessage(message, 'user');

        // Add to conversation memory
        if (this.config.get('memoryEnabled')) {
            this.memory.addMessage('user', message);
        }

        input.value = '';

        // Show thinking indicator
        this.showTypingIndicator();

        try {
            const response = await this.generateResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');

            // Add to conversation memory
            if (this.config.get('memoryEnabled')) {
                this.memory.addMessage('assistant', response);
            }
        } catch (error) {
            console.error('Error generating response:', error);
            this.hideTypingIndicator();
            this.addMessage('Sorry, I encountered an error. Please try again.', 'bot');
        }
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageHTML = `
            <div class="chatbot-message ${sender}-message">
                ${sender === 'bot' ? '<div class="message-avatar"><i class="fas fa-robot"></i></div>' : ''}
                <div class="message-content">
                    <p>${text}</p>
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbotMessages');
        const typingHTML = `
            <div class="chatbot-message bot-message typing-indicator" id="typingIndicator">
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <div class="typing-dots">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', typingHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }

    // Enhanced RAG-based response generation with LLM support
    async generateResponse(question) {
        // Store current question for analytical handlers
        this.currentQuestion = question;

        const q = question.toLowerCase().trim();

        // Step 1: Retrieve relevant chunks based on question
        const relevantContext = await this.retrieveRelevantContextEnhanced(q);

        // Step 2: No relevant context found
        if (relevantContext.length === 0) {
            return this.getDefaultResponse();
        }

        // Step 3: Assess query complexity
        const complexity = this.assessQueryComplexity(question, relevantContext);

        // Step 4: Hybrid routing - decide template vs LLM
        const shouldUseLLM = this.shouldUseLLM(complexity);

        // Step 5: Generate response
        if (shouldUseLLM) {
            try {
                const llmResponse = await this.generateLLMResponse(question, relevantContext);
                return llmResponse;
            } catch (error) {
                console.error('LLM generation failed, falling back to template:', error);
                // Fallback to template if LLM fails
                if (this.config.get('fallbackToTemplate')) {
                    return this.synthesizeAnswer(q, relevantContext);
                }
                throw error;
            }
        } else {
            // Use template-based generation for simple queries
            return this.synthesizeAnswer(q, relevantContext);
        }
    }

    // Enhanced retrieval with optional vector embeddings
    async retrieveRelevantContextEnhanced(question) {
        // If embeddings are enabled, use semantic search
        if (this.config.get('embeddingsEnabled') && this.config.isLLMConfigured()) {
            try {
                return await this.retrieveWithEmbeddings(question);
            } catch (error) {
                console.error('Embeddings retrieval failed, falling back to keyword:', error);
                // Fallback to keyword-based retrieval
            }
        }

        // Standard keyword-based retrieval
        return this.retrieveRelevantContext(question, this.knowledgeBase);
    }

    // Retrieve using vector embeddings
    async retrieveWithEmbeddings(question) {
        // Get question embedding
        const questionEmbedding = await this.llm.getEmbedding(question);

        // Ensure all chunks have embeddings
        await this.ensureChunkEmbeddings();

        // Calculate similarities
        const scoredChunks = this.knowledgeBase.map(chunk => {
            const similarity = this.llm.cosineSimilarity(questionEmbedding, chunk.embedding);
            return { ...chunk, score: similarity * 100 }; // Scale for consistency
        });

        // Return top 5
        return scoredChunks
            .filter(chunk => chunk.score > 0.3) // Similarity threshold
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
    }

    // Ensure all knowledge chunks have embeddings
    async ensureChunkEmbeddings() {
        for (const chunk of this.knowledgeBase) {
            if (!chunk.embedding) {
                // Check cache first
                const cacheKey = chunk.content;
                if (this.embeddingsCache.has(cacheKey)) {
                    chunk.embedding = this.embeddingsCache.get(cacheKey);
                } else {
                    // Generate embedding
                    chunk.embedding = await this.llm.getEmbedding(chunk.content);
                    this.embeddingsCache.set(cacheKey, chunk.embedding);
                }
            }
        }
    }

    // Assess query complexity
    assessQueryComplexity(question, relevantContext) {
        let complexityScore = 0;

        // Length-based complexity
        const wordCount = question.split(/\s+/).length;
        if (wordCount > 10) complexityScore += 2;
        if (wordCount > 15) complexityScore += 2;

        // Multi-part question indicators
        const multiPartIndicators = ['and', 'also', 'how', 'why', 'explain', 'compare'];
        multiPartIndicators.forEach(indicator => {
            if (question.toLowerCase().includes(indicator)) complexityScore += 1;
        });

        // Follow-up question in conversation
        if (this.memory.hasRelevantContext(question)) {
            complexityScore += 2;
        }

        // Low retrieval confidence (ambiguous question)
        if (relevantContext.length > 0 && relevantContext[0].score < 5) {
            complexityScore += 3;
        }

        // Multiple categories involved
        const categories = new Set(relevantContext.map(c => c.category));
        if (categories.size > 2) complexityScore += 2;

        return complexityScore;
    }

    // Decide whether to use LLM
    shouldUseLLM(complexityScore) {
        // LLM must be enabled and configured
        if (!this.config.get('llmEnabled') || !this.config.isLLMConfigured()) {
            return false;
        }

        // If not in hybrid mode, always use LLM
        if (!this.config.get('hybridMode')) {
            return true;
        }

        // In hybrid mode, use LLM for complex queries
        const threshold = this.config.get('complexityThreshold');
        return complexityScore >= threshold;
    }

    // Generate response using LLM
    async generateLLMResponse(question, relevantContext) {
        // Get conversation history if memory is enabled
        const conversationHistory = this.config.get('memoryEnabled')
            ? this.memory.getContextForLLM()
            : [];

        // Call LLM
        const result = await this.llm.generateResponse(question, relevantContext, conversationHistory);

        return result.content;
    }

    buildKnowledgeBase() {
        const chunks = [];

        // About/Background chunk
        chunks.push({
            content: this.pageContext.about,
            category: 'about',
            keywords: ['about', 'background', 'who', 'summary', 'overview', 'profile', 'introduction', 'bio', 'biography'],
            data: { about: this.pageContext.about }
        });

        // Current role chunk
        chunks.push({
            content: `Currently working at JPMorgan Chase & Co. as a Project Manager in Credit Risk for Asset and Wealth Management. PMP certified professional with expertise in data analytics, automation, and Generative AI.`,
            category: 'current_role',
            keywords: ['current', 'now', 'currently', 'present', 'working', 'job', 'role', 'jpmorgan', 'chase', 'credit risk', 'project manager', 'pmp'],
            data: { title: this.pageContext.title }
        });

        // Skills chunks - with enhanced keywords
        this.pageContext.skills.technical.forEach(skill => {
            const skillLower = skill.toLowerCase();
            chunks.push({
                content: `Aishwarya has expertise in ${skill} as part of her technical skillset.`,
                category: 'skills',
                keywords: ['skill', 'technical', 'technology', 'tools', 'know', 'proficient', 'expert', 'experienced', skillLower, skill.replace(/\s+/g, '')],
                data: { skill, type: 'technical' }
            });
        });

        this.pageContext.skills.ai.forEach(skill => {
            const skillLower = skill.toLowerCase();
            chunks.push({
                content: `Aishwarya is proficient in ${skill} for AI and Machine Learning projects.`,
                category: 'ai_skills',
                keywords: ['ai', 'machine learning', 'ml', 'artificial intelligence', 'genai', 'generative', 'llm', 'deep learning', skillLower, skill.replace(/\s+/g, '')],
                data: { skill, type: 'ai' }
            });
        });

        this.pageContext.skills.pm.forEach(skill => {
            const skillLower = skill.toLowerCase();
            chunks.push({
                content: `Aishwarya uses ${skill} for project management and coordination.`,
                category: 'pm_skills',
                keywords: ['project management', 'pm', 'management', 'tools', 'software', skillLower, skill.replace(/\s+/g, '')],
                data: { skill, type: 'pm' }
            });
        });

        // Experience chunks - with more detailed keywords
        this.pageContext.experience.forEach((exp, index) => {
            const companyName = exp.company ? exp.company.toLowerCase() : '';
            const titleLower = exp.title.toLowerCase();

            // Main experience chunk
            chunks.push({
                content: `${exp.title} at ${exp.company} (${exp.date}). ${exp.achievements.slice(0, 2).join('. ')}.`,
                category: 'experience',
                keywords: ['experience', 'work', 'job', 'role', 'position', 'worked', 'jpmorgan', 'chase', 'wipro', companyName, titleLower],
                data: exp
            });

            // Achievement chunks for better granularity
            exp.achievements.forEach((achievement, achIndex) => {
                chunks.push({
                    content: `At ${exp.company}, ${achievement}`,
                    category: 'experience',
                    keywords: ['achievement', 'accomplishment', 'success', 'delivered', 'automated', 'created', 'developed', companyName],
                    data: { ...exp, achievement }
                });
            });
        });

        // Projects chunks - enhanced with tags and highlights
        this.pageContext.projects.forEach(proj => {
            const projectKeywords = [
                ...proj.tags.map(t => t.toLowerCase()),
                'project', 'built', 'created', 'developed', 'work',
                proj.title.toLowerCase(),
                ...proj.title.toLowerCase().split(' ')
            ];

            chunks.push({
                content: `${proj.title}: ${proj.description}`,
                category: 'projects',
                keywords: projectKeywords,
                data: proj
            });

            // Add separate chunks for project highlights
            proj.highlights.forEach(highlight => {
                chunks.push({
                    content: `In the ${proj.title} project: ${highlight}`,
                    category: 'projects',
                    keywords: [...proj.tags.map(t => t.toLowerCase()), 'project', 'feature', 'capability'],
                    data: { ...proj, highlight }
                });
            });
        });

        // Certifications chunks - with descriptions
        this.pageContext.certifications.forEach(cert => {
            const certKeywords = [
                'certification', 'certified', 'credential', 'certificate', 'qualified',
                cert.name.toLowerCase(),
                cert.org.toLowerCase(),
                ...cert.name.toLowerCase().split(' ')
            ];

            chunks.push({
                content: `${cert.name} from ${cert.org} (${cert.year}). ${cert.description}`,
                category: 'certifications',
                keywords: certKeywords,
                data: cert
            });
        });

        // Education chunks - with highlights
        this.pageContext.education.forEach(edu => {
            const institutionShort = this.extractShortName(edu.institution);
            const degreeType = edu.degree.toLowerCase();

            chunks.push({
                content: `${edu.degree} from ${edu.institution}`,
                category: 'education',
                keywords: [
                    'education', 'degree', 'study', 'college', 'university', 'school', 'studied', 'graduate',
                    degreeType, institutionShort.toLowerCase(), edu.institution.toLowerCase(), 'mba', 'engineering'
                ],
                data: edu
            });
        });

        // Contact chunk
        chunks.push({
            content: `You can reach Aishwarya at ${this.pageContext.email}, phone: ${this.pageContext.phone}, or connect on LinkedIn: ${this.pageContext.linkedin}`,
            category: 'contact',
            keywords: ['contact', 'email', 'phone', 'reach', 'linkedin', 'connect', 'get in touch', 'reach out', 'message'],
            data: { email: this.pageContext.email, phone: this.pageContext.phone, linkedin: this.pageContext.linkedin }
        });

        return chunks;
    }

    extractShortName(institution) {
        // Extract short names like SIBM from "Symbiosis Institute of Business Management (SIBM)"
        const match = institution.match(/\(([^)]+)\)/);
        if (match) return match[1];

        // Extract first word for other cases
        return institution.split(' ')[0];
    }

    retrieveRelevantContext(question, chunks) {
        // Calculate relevance score for each chunk
        const scoredChunks = chunks.map(chunk => {
            const score = this.calculateRelevanceScore(question, chunk);
            return { ...chunk, score };
        });

        // Sort by score and return top 5 most relevant chunks
        return scoredChunks
            .filter(chunk => chunk.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
    }

    calculateRelevanceScore(question, chunk) {
        let score = 0;
        const questionWords = this.tokenize(question);

        // Check keyword matches
        chunk.keywords.forEach(keyword => {
            if (question.includes(keyword)) {
                score += 3; // Exact phrase match
            } else {
                // Check for word overlap
                const keywordWords = this.tokenize(keyword);
                const overlap = questionWords.filter(word => keywordWords.includes(word)).length;
                score += overlap * 1.5;
            }
        });

        // Boost score if question words appear in content
        questionWords.forEach(word => {
            if (chunk.content.toLowerCase().includes(word)) {
                score += 1;
            }
        });

        // Category-specific scoring
        const categoryBoosts = {
            'skills': ['skill', 'know', 'proficient', 'technology'],
            'experience': ['experience', 'work', 'job', 'worked', 'role'],
            'projects': ['project', 'built', 'created', 'developed'],
            'certifications': ['certification', 'certified', 'credential'],
            'education': ['education', 'degree', 'study', 'graduate'],
            'contact': ['contact', 'email', 'reach', 'phone']
        };

        if (categoryBoosts[chunk.category]) {
            categoryBoosts[chunk.category].forEach(boostWord => {
                if (question.includes(boostWord)) {
                    score += 2;
                }
            });
        }

        return score;
    }

    tokenize(text) {
        return text.toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 2); // Filter out short words
    }

    synthesizeAnswer(question, relevantChunks) {
        // Group chunks by category
        const categorizedChunks = {};
        relevantChunks.forEach(chunk => {
            if (!categorizedChunks[chunk.category]) {
                categorizedChunks[chunk.category] = [];
            }
            categorizedChunks[chunk.category].push(chunk);
        });

        // Detect question intent
        const intent = this.detectIntent(question);

        // Generate contextual response based on intent and retrieved data
        return this.generateContextualResponse(intent, categorizedChunks, relevantChunks);
    }

    detectIntent(question) {
        const q = question.toLowerCase();

        // Analytical question detection (high priority)
        if (q.match(/how many|count|number of|total|how much/)) return 'counting';
        if (q.match(/how long|duration|years of|months of|time period|total experience/)) return 'duration';
        if (q.match(/compare|vs|versus|difference between|more than|less than|most|least|best/)) return 'comparison';
        if (q.match(/all|every|entire|complete list|everything/)) return 'aggregation';

        // Question type detection
        if (q.match(/^(what|which|list)/)) return 'informational';
        if (q.match(/^(how|explain|describe)/)) return 'explanation';
        if (q.match(/^(when|where)/)) return 'specific';
        if (q.match(/^(can|does|is|do|has|have)/)) return 'yes_no';
        if (q.match(/^(why)/)) return 'reasoning';

        return 'general';
    }

    // Analytical handlers
    handleCountingQuestion(allChunks, categorizedChunks) {
        const question = this.currentQuestion.toLowerCase();

        // Count certifications
        if (question.includes('certification') || question.includes('certified')) {
            const count = this.pageContext.certifications.length;
            const names = this.pageContext.certifications.map(c => c.name);

            let response = `She has **${count} certifications**:\n\n`;
            this.pageContext.certifications.forEach((cert, idx) => {
                response += `${idx + 1}. **${cert.name}** (${cert.org}, ${cert.year})\n`;
            });
            return response.trim();
        }

        // Count skills
        if (question.includes('skill')) {
            const techCount = this.pageContext.skills.technical.length;
            const aiCount = this.pageContext.skills.ai.length;
            const pmCount = this.pageContext.skills.pm.length;
            const totalCount = techCount + aiCount + pmCount;

            let response = `She has **${totalCount} total skills** across three categories:\n\n`;
            response += `• **Technical Skills:** ${techCount} (${this.pageContext.skills.technical.slice(0, 5).join(', ')}${techCount > 5 ? ', ...' : ''})\n`;
            response += `• **AI/ML Skills:** ${aiCount} (${this.pageContext.skills.ai.slice(0, 5).join(', ')}${aiCount > 5 ? ', ...' : ''})\n`;
            response += `• **PM Tools:** ${pmCount} (${this.pageContext.skills.pm.slice(0, 5).join(', ')}${pmCount > 5 ? ', ...' : ''})`;
            return response;
        }

        // Count projects
        if (question.includes('project')) {
            const count = this.pageContext.projects.length;
            let response = `She has completed **${count} major projects**:\n\n`;
            this.pageContext.projects.forEach((proj, idx) => {
                response += `${idx + 1}. **${proj.title}** (${proj.tags.join(', ')})\n`;
            });
            return response.trim();
        }

        // Count experience positions
        if (question.includes('job') || question.includes('position') || question.includes('role')) {
            const count = this.pageContext.experience.length;
            let response = `She has held **${count} professional positions**:\n\n`;
            this.pageContext.experience.forEach((exp, idx) => {
                response += `${idx + 1}. ${exp.title} at ${exp.company} (${exp.date})\n`;
            });
            return response.trim();
        }

        // Count companies
        if (question.includes('compan')) {
            const companies = [...new Set(this.pageContext.experience.map(e => e.company))];
            return `She has worked at **${companies.length} companies**: ${companies.join(' and ')}.`;
        }

        // Default count response
        return "I can count certifications, skills, projects, positions, or companies. Please specify what you'd like me to count!";
    }

    handleDurationQuestion(allChunks, categorizedChunks) {
        const question = this.currentQuestion.toLowerCase();

        // Calculate total work experience
        if (question.includes('experience') || question.includes('worked') || question.includes('working')) {
            const totalMonths = this.calculateTotalExperience();
            const years = Math.floor(totalMonths / 12);
            const months = totalMonths % 12;

            let response = `She has **${years} years`;
            if (months > 0) response += ` and ${months} months`;
            response += ` of total professional experience** across ${this.pageContext.experience.length} positions.\n\n`;

            response += `**Career Timeline:**\n`;
            this.pageContext.experience.forEach(exp => {
                const duration = this.calculatePositionDuration(exp.date);
                response += `• ${exp.title} at ${exp.company}: ${duration}\n`;
            });

            return response.trim();
        }

        // Duration at specific company
        const experience = this.pageContext.experience;
        for (const exp of experience) {
            if (question.includes(exp.company.toLowerCase()) || question.includes(exp.title.toLowerCase())) {
                const duration = this.calculatePositionDuration(exp.date);
                return `She worked as ${exp.title} at ${exp.company} for **${duration}** (${exp.date}).`;
            }
        }

        // JPMorgan specific (multiple roles)
        if (question.includes('jpmorgan') || question.includes('chase')) {
            const jpmRoles = experience.filter(e => e.company.includes('JPMorgan'));
            const totalDuration = this.calculateTotalDurationForCompany('JPMorgan Chase');

            let response = `She has been at **JPMorgan Chase for ${totalDuration}** across ${jpmRoles.length} roles:\n\n`;
            jpmRoles.forEach(role => {
                const duration = this.calculatePositionDuration(role.date);
                response += `• ${role.title}: ${duration} (${role.date})\n`;
            });
            return response.trim();
        }

        return "I can calculate work duration. Try asking about 'total experience' or duration at a specific company!";
    }

    handleComparisonQuestion(allChunks, categorizedChunks) {
        const question = this.currentQuestion.toLowerCase();

        // Most certifications comparison
        if (question.includes('most') && question.includes('certifications')) {
            const orgs = {};
            this.pageContext.certifications.forEach(cert => {
                orgs[cert.org] = (orgs[cert.org] || 0) + 1;
            });

            const maxOrg = Object.entries(orgs).reduce((a, b) => a[1] > b[1] ? a : b);
            return `The organization with the most certifications is **${maxOrg[0]}** with ${maxOrg[1]} certification${maxOrg[1] > 1 ? 's' : ''}.`;
        }

        // Technical vs AI skills
        if ((question.includes('technical') || question.includes('ai')) && (question.includes('vs') || question.includes('more'))) {
            const techCount = this.pageContext.skills.technical.length;
            const aiCount = this.pageContext.skills.ai.length;

            return `She has **${techCount} technical skills** and **${aiCount} AI/ML skills**. ${techCount > aiCount ? 'Technical skills are more numerous' : 'AI/ML skills are more numerous'}.`;
        }

        return "I can compare skills, certifications, or experience durations. What would you like to compare?";
    }

    handleAggregationQuestion(allChunks, categorizedChunks) {
        const question = this.currentQuestion.toLowerCase();

        // All skills
        if (question.includes('skill')) {
            const allSkills = [
                ...this.pageContext.skills.technical,
                ...this.pageContext.skills.ai,
                ...this.pageContext.skills.pm
            ];

            let response = `**All ${allSkills.length} Skills:**\n\n`;
            response += `**Technical (${this.pageContext.skills.technical.length}):** ${this.pageContext.skills.technical.join(', ')}\n\n`;
            response += `**AI/ML (${this.pageContext.skills.ai.length}):** ${this.pageContext.skills.ai.join(', ')}\n\n`;
            response += `**PM Tools (${this.pageContext.skills.pm.length}):** ${this.pageContext.skills.pm.join(', ')}`;
            return response;
        }

        // All certifications
        if (question.includes('certification')) {
            let response = `**All ${this.pageContext.certifications.length} Certifications:**\n\n`;
            this.pageContext.certifications.forEach((cert, idx) => {
                response += `${idx + 1}. **${cert.name}** (${cert.org}, ${cert.year})\n`;
            });
            return response.trim();
        }

        // All projects
        if (question.includes('project')) {
            let response = `**All ${this.pageContext.projects.length} Projects:**\n\n`;
            this.pageContext.projects.forEach((proj, idx) => {
                response += `${idx + 1}. **${proj.title}**\n   ${proj.description.substring(0, 100)}...\n   Technologies: ${proj.tags.join(', ')}\n\n`;
            });
            return response.trim();
        }

        // Complete work history
        if (question.includes('experience') || question.includes('work')) {
            let response = `**Complete Work History (${this.pageContext.experience.length} positions):**\n\n`;
            this.pageContext.experience.forEach((exp, idx) => {
                const duration = this.calculatePositionDuration(exp.date);
                response += `${idx + 1}. **${exp.title}**\n   ${exp.company} | ${exp.date} (${duration})\n\n`;
            });
            return response.trim();
        }

        return "I can show you all skills, certifications, projects, or work experience. What would you like to see?";
    }

    // Helper functions for duration calculations
    calculateTotalExperience() {
        let totalMonths = 0;

        this.pageContext.experience.forEach(exp => {
            totalMonths += this.parseDateRangeToMonths(exp.date);
        });

        return totalMonths;
    }

    calculatePositionDuration(dateRange) {
        const months = this.parseDateRangeToMonths(dateRange);
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;

        if (years === 0) {
            return `${months} month${months !== 1 ? 's' : ''}`;
        } else if (remainingMonths === 0) {
            return `${years} year${years !== 1 ? 's' : ''}`;
        } else {
            return `${years} year${years !== 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
        }
    }

    calculateTotalDurationForCompany(companyName) {
        let totalMonths = 0;

        this.pageContext.experience
            .filter(exp => exp.company.includes(companyName))
            .forEach(exp => {
                totalMonths += this.parseDateRangeToMonths(exp.date);
            });

        const years = Math.floor(totalMonths / 12);
        const months = totalMonths % 12;

        if (years === 0) {
            return `${months} month${months !== 1 ? 's' : ''}`;
        } else if (months === 0) {
            return `${years} year${years !== 1 ? 's' : ''}`;
        } else {
            return `${years} year${years !== 1 ? 's' : ''} ${months} month${months !== 1 ? 's' : ''}`;
        }
    }

    parseDateRangeToMonths(dateRange) {
        // Parse date ranges like "July 2024 - Present" or "July 2022 - March 2023"
        const months = {
            'january': 0, 'jan': 0, 'february': 1, 'feb': 1, 'march': 2, 'mar': 2,
            'april': 3, 'apr': 3, 'may': 4, 'june': 5, 'jun': 5,
            'july': 6, 'jul': 6, 'august': 7, 'aug': 7, 'september': 8, 'sep': 8,
            'october': 9, 'oct': 9, 'november': 10, 'nov': 10, 'december': 11, 'dec': 11
        };

        const parts = dateRange.toLowerCase().split('-').map(p => p.trim());

        if (parts.length !== 2) return 0;

        // Parse start date
        const startParts = parts[0].split(' ');
        const startMonth = months[startParts[0]] || 0;
        const startYear = parseInt(startParts[1]) || new Date().getFullYear();

        // Parse end date
        let endMonth, endYear;
        if (parts[1].includes('present') || parts[1].includes('current')) {
            const now = new Date();
            endMonth = now.getMonth();
            endYear = now.getFullYear();
        } else {
            const endParts = parts[1].split(' ');
            endMonth = months[endParts[0]] || 0;
            endYear = parseInt(endParts[1]) || new Date().getFullYear();
        }

        // Calculate difference in months
        const monthsDiff = (endYear - startYear) * 12 + (endMonth - startMonth) + 1;

        return monthsDiff > 0 ? monthsDiff : 0;
    }

    generateContextualResponse(intent, categorizedChunks, allChunks) {
        const topChunk = allChunks[0];

        // Handle analytical intents FIRST (before regular responses)
        if (intent === 'counting') {
            return this.handleCountingQuestion(allChunks, categorizedChunks);
        }

        if (intent === 'duration') {
            return this.handleDurationQuestion(allChunks, categorizedChunks);
        }

        if (intent === 'comparison') {
            return this.handleComparisonQuestion(allChunks, categorizedChunks);
        }

        if (intent === 'aggregation') {
            return this.handleAggregationQuestion(allChunks, categorizedChunks);
        }

        // For very specific questions, use direct answer from top chunks
        if (allChunks.length === 1 || (allChunks[0].score > allChunks[1]?.score * 2)) {
            // Single dominant answer - return it directly
            return this.formatDirectAnswer(allChunks[0], intent);
        }

        // Handle by category for multi-chunk responses (priority order)
        if (categorizedChunks.about || categorizedChunks.current_role) {
            return this.generateAboutResponse(categorizedChunks, intent);
        }

        if (categorizedChunks.education) {
            return this.generateEducationResponse(categorizedChunks.education, intent);
        }

        if (categorizedChunks.skills || categorizedChunks.ai_skills || categorizedChunks.pm_skills) {
            return this.generateSkillsResponse(categorizedChunks, intent);
        }

        if (categorizedChunks.experience) {
            return this.generateExperienceResponse(categorizedChunks.experience, intent);
        }

        if (categorizedChunks.projects) {
            return this.generateProjectsResponse(categorizedChunks.projects, intent);
        }

        if (categorizedChunks.certifications) {
            return this.generateCertificationsResponse(categorizedChunks.certifications, intent);
        }

        if (categorizedChunks.contact) {
            return this.generateContactResponse();
        }

        // Fallback: combine top 3 chunks into coherent answer
        return this.synthesizeFromChunks(allChunks.slice(0, 3));
    }

    generateAboutResponse(categorizedChunks, intent) {
        if (categorizedChunks.about && categorizedChunks.about.length > 0) {
            return categorizedChunks.about[0].content;
        }

        if (categorizedChunks.current_role && categorizedChunks.current_role.length > 0) {
            return categorizedChunks.current_role[0].content;
        }

        return this.pageContext.about;
    }

    formatDirectAnswer(chunk, intent) {
        // For yes/no questions
        if (intent === 'yes_no') {
            return `Yes! ${chunk.content}`;
        }

        // Otherwise return the content directly
        return chunk.content;
    }

    synthesizeFromChunks(chunks) {
        // Combine multiple chunks into coherent response
        if (chunks.length === 1) return chunks[0].content;

        const facts = chunks.map(c => c.content).join(' ');
        return facts;
    }

    generateSkillsResponse(categorizedChunks, intent) {
        const skills = {
            technical: [],
            ai: [],
            pm: []
        };

        if (categorizedChunks.skills) {
            skills.technical = categorizedChunks.skills.map(c => c.data.skill);
        }
        if (categorizedChunks.ai_skills) {
            skills.ai = categorizedChunks.ai_skills.map(c => c.data.skill);
        }
        if (categorizedChunks.pm_skills) {
            skills.pm = categorizedChunks.pm_skills.map(c => c.data.skill);
        }

        // Count total skills
        const totalSkills = skills.technical.length + skills.ai.length + skills.pm.length;

        // If only a few skills, list them directly
        if (totalSkills <= 5) {
            const allSkills = [...skills.technical, ...skills.ai, ...skills.pm];
            return `Yes, she knows ${allSkills.join(', ')}.`;
        }

        // Otherwise categorize
        let response = "";
        if (skills.technical.length > 0 && skills.ai.length === 0 && skills.pm.length === 0) {
            response = `Her technical skills include ${skills.technical.join(', ')}.`;
        } else if (skills.ai.length > 0 && skills.technical.length === 0 && skills.pm.length === 0) {
            response = `Her AI & Machine Learning skills include ${skills.ai.join(', ')}.`;
        } else if (skills.pm.length > 0 && skills.technical.length === 0 && skills.ai.length === 0) {
            response = `She uses ${skills.pm.join(', ')} for project management.`;
        } else {
            // Multiple categories
            response = "Yes, she has skills in multiple areas:\n\n";
            if (skills.technical.length > 0) {
                response += `**Technical:** ${skills.technical.join(', ')}\n\n`;
            }
            if (skills.ai.length > 0) {
                response += `**AI/ML:** ${skills.ai.join(', ')}\n\n`;
            }
            if (skills.pm.length > 0) {
                response += `**PM Tools:** ${skills.pm.join(', ')}`;
            }
        }

        return response;
    }

    generateExperienceResponse(experienceChunks, intent) {
        if (experienceChunks.length === 0) return "No experience information found.";

        const latestExp = experienceChunks[0].data;

        // For where/which company questions
        if (intent === 'specific') {
            return `She currently works at ${latestExp.company} as ${latestExp.title}.`;
        }

        // For general experience questions
        let response = `She is currently ${latestExp.title} at ${latestExp.company} (${latestExp.date}).`;

        if (latestExp.achievements && latestExp.achievements.length > 0) {
            response += " Key achievements: ";
            response += latestExp.achievements.slice(0, 2).join('; ') + '.';
        }

        return response;
    }

    generateProjectsResponse(projectChunks, intent) {
        if (projectChunks.length === 0) return "No project information found.";

        // Get unique projects (filter out highlight-only chunks)
        const uniqueProjects = [];
        const seenTitles = new Set();

        projectChunks.forEach(chunk => {
            if (chunk.data.title && !seenTitles.has(chunk.data.title)) {
                seenTitles.add(chunk.data.title);
                uniqueProjects.push(chunk.data);
            }
        });

        if (uniqueProjects.length === 1) {
            const proj = uniqueProjects[0];
            let response = `**${proj.title}**\n\n${proj.description}\n\n`;
            if (proj.tags && proj.tags.length > 0) {
                response += `**Technologies:** ${proj.tags.join(', ')}\n\n`;
            }
            if (proj.highlights && proj.highlights.length > 0) {
                response += `**Key Features:**\n${proj.highlights.slice(0, 3).map(h => `• ${h}`).join('\n')}`;
            }
            return response;
        }

        let response = "She has worked on several projects:\n\n";
        uniqueProjects.slice(0, 3).forEach(proj => {
            response += `• **${proj.title}**: ${proj.description.split('.')[0]}.\n`;
        });

        return response.trim();
    }

    generateCertificationsResponse(certChunks, intent) {
        if (certChunks.length === 0) return "No certification information found.";

        if (certChunks.length === 1) {
            const cert = certChunks[0].data;
            let response = `Yes! She holds **${cert.name}** from ${cert.org} (${cert.year}).`;
            if (cert.description) {
                response += `\n\n${cert.description}`;
            }
            return response;
        }

        if (certChunks.length <= 3) {
            const certs = certChunks.map(c => c.data.name).join(', ');
            return `Yes, she holds the following certifications: ${certs}.`;
        }

        let response = "She holds multiple certifications including:\n\n";
        certChunks.slice(0, 5).forEach(chunk => {
            const cert = chunk.data;
            response += `• **${cert.name}** (${cert.org}, ${cert.year})\n`;
        });

        return response.trim();
    }

    generateEducationResponse(eduChunks, intent) {
        if (eduChunks.length === 0) return "No education information found.";

        // Direct, specific answer
        const degrees = eduChunks.map(chunk => {
            const edu = chunk.data;
            return `${edu.degree} from ${edu.institution}`;
        });

        if (degrees.length === 1) {
            return degrees[0] + '.';
        } else if (degrees.length === 2) {
            return `${degrees[0]} and ${degrees[1]}.`;
        } else {
            return degrees.join(', ') + '.';
        }
    }

    generateContactResponse() {
        return `You can reach Aishwarya through:\n\n📧 **Email:** ${this.pageContext.email}\n📱 **Phone:** ${this.pageContext.phone}\n💼 **LinkedIn:** Check the sidebar for the LinkedIn profile link\n\nFeel free to connect for opportunities or collaborations!`;
    }

    getDefaultResponse() {
        return `I have comprehensive knowledge about Aishwarya's professional background with **Analytical Intelligence**. You can ask me:

**Informational Questions:**
• **About** - "Tell me about her background"
• **Skills** - "What AI technologies does she know?"
• **Experience** - "What is her current role?"
• **Projects** - "What GenAI projects has she built?"
• **Certifications** - "Is she PMP certified?"
• **Education** - "Where did she study?"
• **Contact** - "How can I reach her?"

**Analytical Questions:**
• **Counting** - "How many certifications does she have?"
• **Duration** - "How long has she worked?" or "Total years of experience?"
• **Comparison** - "Technical skills vs AI skills?"
• **Aggregation** - "List all her projects"

I use Hybrid RAG with data analytics to give you precise, intelligent answers!`;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioChatbot = new PortfolioChatbot();
});
