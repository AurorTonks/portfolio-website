# Aishwarya Swamy - Professional Portfolio Website

A modern, responsive portfolio website showcasing expertise in project management, data analytics, and generative AI. Features an intelligent AI chatbot, collapsible sidebar, professional card-grid skills design matching certifications layout, and seamless Azure deployment via GitHub Actions.

## Features

- **Premium Dashboard Skills Design**: Three sections with 22 skill cards featuring enhanced animations and proportional layout
- **Enhanced Hover Effects**: Smooth cubic-bezier animations with cards lifting 12px and rotating icons
- **Featured AI/ML Cards**: Purple gradient backgrounds with white text highlighting AI & Machine Learning expertise
- **Font Awesome Icons**: Large 3.5rem icons with scale and rotation effects (no external dependencies)
- **Uniform Certifications**: All 8 certification cards with consistent formatting, no logos, perfect text visibility
- **Collapsible Sidebar**: Profile information and contact details with persistent state
- **Intelligent AI Chatbot with Analytical Capabilities**: Advanced Hybrid RAG assistant with **Analytical Intelligence** that can count, calculate durations, compare metrics, and aggregate data. Features JSON-based knowledge source, optional LLM integration (OpenAI/Claude), vector embeddings, conversation memory, and smart question routing (handles complex queries like "How many certifications?", "How long has she worked?", "Compare technical vs AI skills")
- **Modern Design**: Premium card-based layout with gradient overlays and sophisticated animations
- **Responsive**: Fully responsive grid design optimized for all devices (mobile, tablet, desktop)
- **Interactive**: Premium hover effects with gradient overlays, icon transformations, and shadow elevation
- **SEO Friendly**: Semantic HTML and optimized structure
- **Fast Loading**: Font Awesome icons only - instant page load
- **Accessible**: WCAG compliant with keyboard navigation support and proper z-indexing

## Sections

1. **About** (Landing Page): Professional summary with technical skills showcase
2. **Experience**: Timeline of professional roles at JPMorgan Chase and Wipro
3. **Projects**: Featured projects including GenAI, automation, and analytics work
4. **Education**: Academic background and professional certifications

## Technologies Used

- **HTML5**: Semantic markup with clean card-based structure
- **CSS3**: Modern styling with Calibri font, CSS Grid, Flexbox, gradient backgrounds, and smooth animations
- **JavaScript**: Interactive features including sidebar toggle and AI chatbot
- **Font Awesome 6.4.0**: Professional icons (3rem) for all skill cards
- **Card-Grid Design**: Professional layout matching certifications page (no external logo dependencies)

## Local Development

### Prerequisites

- Git (for cloning the repository)
- Python 3.x or Node.js (for local server)
- Modern web browser

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/portfolio-website.git
   cd portfolio-website
   ```

2. **Run local server**
   ```bash
   # Using Python (Recommended Port: 8080)
   python -m http.server 8080

   # OR using Node.js
   npx serve -p 8080
   ```

3. **View the site**
   - Open http://localhost:8080 in your browser

## File Structure

```
portfolio-website/
├── index.html                      # About page (landing page)
├── experience.html                 # Experience timeline
├── projects.html                   # Projects showcase
├── education.html                  # Education & certifications
├── styles.css                      # Main stylesheet
├── script.js                       # Interactive features
├── resume.json                     # Professional data source (JSON)
├── chatbot.css                     # Chatbot styling
├── chatbot-config.js               # Chatbot configuration and settings
├── chatbot-memory.js               # Conversation memory system
├── chatbot-llm.js                  # LLM integration (OpenAI/Claude)
├── chatbot.js                      # AI chatbot core (Hybrid RAG)
├── profile.jpg                     # Profile photo
├── .gitignore                      # Git ignore rules
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml  # CI/CD pipeline
├── web.config                      # Azure App Service config
├── staticwebapp.config.json        # Azure Static Web Apps config
├── deploy.cmd                      # Deployment script
├── DEPLOYMENT.md                   # Deployment guide
├── PROGRESS.md                     # Development progress tracker
├── CHATBOT-RAG-GUIDE.md            # RAG chatbot technical documentation
├── CHATBOT-ENHANCEMENT-SUMMARY.md  # Chatbot enhancement history
├── CHANGES-SUMMARY.md              # Comprehensive changes log
└── README.md                       # This file
```

## GitHub Repository Setup

### Initial Push to GitHub

1. **Create a new repository on GitHub**
   - Go to https://github.com/new
   - Name it `portfolio-website`
   - Do NOT initialize with README (we already have one)

2. **Initialize and push from local directory**
   ```bash
   cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"

   # Initialize git (if not already done)
   git init

   # Add all files
   git add .

   # Create initial commit
   git commit -m "Initial commit: Portfolio website with AI chatbot and Azure CI/CD"

   # Add remote (replace YOUR_USERNAME with your GitHub username)
   git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

## Azure Deployment with GitHub Actions (CI/CD)

### Automated Deployment Setup

1. **Create Azure Static Web App**
   - Go to [Azure Portal](https://portal.azure.com)
   - Click "Create a resource" → "Static Web App"
   - Fill in details:
     - **Subscription**: Your Azure subscription
     - **Resource Group**: Create new or use existing
     - **Name**: `aishwarya-portfolio` (or your preferred name)
     - **Region**: Choose closest to your users
     - **Source**: GitHub
     - **Repository**: Select your portfolio-website repo
     - **Branch**: main
     - **Build Presets**: Custom
     - **App location**: `/`
     - **Api location**: (leave empty)
     - **Output location**: (leave empty)

2. **Azure will automatically**:
   - Create the Static Web App
   - Generate an API token
   - Add the token as `AZURE_STATIC_WEB_APPS_API_TOKEN` secret to your GitHub repo
   - Trigger the first deployment via GitHub Actions

3. **View your deployed site**
   - After deployment completes (2-3 minutes)
   - Access your site at: `https://YOUR_APP_NAME.azurestaticapps.net`

### Manual Secret Setup (if needed)

If Azure doesn't auto-configure:

1. **Get deployment token from Azure**
   - In Azure Portal, go to your Static Web App
   - Click "Manage deployment token"
   - Copy the token

2. **Add secret to GitHub**
   - Go to your GitHub repo
   - Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `AZURE_STATIC_WEB_APPS_API_TOKEN`
   - Value: Paste the token from Azure
   - Click "Add secret"

3. **Trigger deployment**
   ```bash
   # Make any small change and push
   git commit --allow-empty -m "Trigger deployment"
   git push
   ```

## CI/CD Workflow

The GitHub Actions workflow (`.github/workflows/azure-static-web-apps.yml`) automatically:

- **On every push to main**:
  - Builds and deploys to production
  - Updates your live site within 2-3 minutes

- **On pull requests**:
  - Creates a staging environment
  - Provides preview URL in PR comments
  - Closes staging environment when PR is merged/closed

## Customization

### Updating Content

1. **Personal Information**: Edit HTML files (contact details in sidebar)
2. **Skills**: Update `index.html` skill cards in the three grid sections
   - Each skill card has a Font Awesome icon and skill name
   - AI & Machine Learning cards have `class="skill-card featured"` for gradient backgrounds
3. **Experience**: Modify `experience.html` timeline
4. **Projects**: Update `projects.html` project cards
5. **Certifications**: Edit `education.html` cert grid

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2c3e50;      /* Dark slate */
    --secondary-color: #3498db;    /* Professional blue */
    --accent-color: #e74c3c;       /* Red highlights */
    /* ... more variables */
}
```

### Chatbot Configuration

The **Hybrid RAG AI Chatbot** (`chatbot.js`) combines JSON-based data loading with advanced retrieval and optional LLM integration:

**Hybrid RAG Architecture with Analytical Intelligence:**
- **JSON Data Source**: Professional data loaded dynamically from `resume.json` (skills, experience, projects, education, certifications)
- **Analytical Intelligence**: Advanced data processing for counting, duration calculations, comparisons, and aggregations
- **Smart Intent Detection**: Detects 9 question types (counting, duration, comparison, aggregation, informational, explanation, yes/no, specific, reasoning)
- **Duration Calculator**: Parses date ranges and calculates total experience in years/months with career timeline breakdowns
- **Data Analytics**: Intelligent counting across categories (certifications, skills, projects, positions, companies)
- **Works Everywhere**: Full knowledge of the entire website accessible from any page
- **Hybrid Mode**: Smart routing between analytical/template-based (free) and LLM-powered (OpenAI/Claude) responses
- **Conversation Memory**: Context-aware multi-turn conversations with adjustable history depth
- **Vector Embeddings**: Optional semantic search using OpenAI embeddings for improved accuracy
- **Granular Chunking**: Content broken into 200+ fine-grained chunks with comprehensive keywords
- **Relevance Scoring**: TF-IDF-like algorithm with category-specific boosting

**Key Features:**
- **JSON-Based**: Easy data maintenance - update `resume.json` to reflect latest information
- **LLM Integration**: Optional OpenAI (GPT-4o-mini) or Claude (Haiku) integration for natural responses
- **Settings Panel**: User-configurable API keys, hybrid mode, temperature, max tokens, and memory settings
- **Complexity Assessment**: Automatically routes simple queries to templates, complex ones to LLM
- **Fallback Handling**: Graceful degradation if JSON fails to load or LLM unavailable
- **Fast Performance**: Template responses <30ms, LLM responses ~1-3 seconds

**How it Works:**
1. **Data Loading**: Fetches `resume.json` on initialization (async)
2. **Knowledge Base Building**: Creates 200+ semantic chunks with enhanced keywords
3. **Question Processing**: Tokenizes user query and retrieves top 5 relevant chunks
4. **Complexity Assessment**: Scores query complexity based on length, multi-part indicators, and retrieval confidence
5. **Hybrid Routing**: Simple queries → template response; Complex queries → LLM (if enabled)
6. **Response Generation**: Category-specific templates or LLM-generated natural language
7. **Conversation Memory**: Stores recent exchanges for context-aware follow-ups

**Example Questions:**

*Analytical Questions (Intelligent Processing):*
- "How many certifications does she have?" → Analytical count with full list
- "How long has she worked?" → Duration calculation with career timeline
- "How many years at JPMorgan?" → Company-specific duration calculation
- "Technical skills vs AI skills?" → Comparative analysis
- "List all her projects" → Complete aggregation with details

*Informational Questions (Template/RAG):*
- "Tell me about her background" → Template response (instant)
- "What GenAI projects has she built?" → Template response (instant)
- "Does she know TensorFlow and PyTorch?" → Template response (instant)
- "What is her current role?" → Template response (instant)

*Complex Questions (LLM-powered, if enabled):*
- "Compare her AI skills to her project management experience" → LLM response
- "Why did she transition from engineering to business?" → LLM response
- "How do her certifications complement her work experience?" → LLM response

**Data Maintenance:**
To update chatbot knowledge:
1. Edit `resume.json` with latest information
2. Test locally to verify data loads correctly
3. Commit and push - Azure CI/CD automatically deploys

**Advanced Configuration:**
- **LLM Settings**: Configure API keys, provider, model, temperature, max tokens in Settings panel
- **Hybrid Mode**: Adjust complexity threshold (1-10) to control when LLM is used
- **Memory Settings**: Set max conversation history (2-10 messages)
- **Vector Embeddings**: Enable for semantic search (requires OpenAI API key)

**Detailed Documentation**: See `CHATBOT-RAG-GUIDE.md` for complete technical specifications, architecture diagrams, and troubleshooting.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Optimized images via CDN
- Efficient CSS and JavaScript

## Accessibility

- WCAG 2.1 Level AA compliant
- Keyboard navigation supported
- Screen reader friendly
- Proper heading hierarchy
- Alt text for all images
- Sufficient color contrast ratios

## SEO Features

- Semantic HTML5 structure
- Meta descriptions on all pages
- Open Graph tags for social sharing
- Proper title tags
- Structured data ready

## Security

- No sensitive data in code
- Environment variables for secrets
- HTTPS enforced on Azure
- Content Security Policy headers (configurable in `staticwebapp.config.json`)

## Maintenance

### Adding New Content

1. **Edit the relevant HTML file**
2. **Test locally**: `python -m http.server 8000`
3. **Commit and push**:
   ```bash
   git add .
   git commit -m "Update: Add new project/certification/experience"
   git push
   ```
4. **GitHub Actions automatically deploys** (2-3 minutes)

### Updating Skills

**About Page Skills (index.html):**
The skills are organized into three card-grid sections with premium dashboard design:

1. **Technical Skills**: Edit `<div class="skills-grid">` cards under "Technical Skills"
2. **AI & Machine Learning**: Edit `<div class="skills-grid">` cards under "AI & Machine Learning" (featured cards)
3. **Project Management & Tools**: Edit `<div class="skills-grid">` cards under "Project Management & Tools"

**To add/edit skill cards:**
```html
<div class="skill-card">  <!-- Add "featured" class for purple gradient background -->
    <div class="skill-icon"><i class="fab fa-python"></i></div>
    <h3>Python</h3>
</div>
```

**Design Notes:**
- **Enhanced dashboard layout** with responsive design: `repeat(auto-fit, minmax(200px, 1fr))`
- **Font Awesome icons** (3.5rem size) with rotation and scale effects
- **Featured cards** (AI/ML section): Add `class="skill-card featured"` for purple gradient background
- **Standard cards**: White background with border, hover gradient overlay
- **Premium hover effects**:
  - Cards lift 12px with scale (1.02x)
  - Icons rotate 5° and scale to 1.15x
  - Gradient overlay fades in
  - Enhanced shadows with blue glow
- **Smooth animations**: cubic-bezier(0.175, 0.885, 0.32, 1.275) for premium feel
- **Better proportions**: Max width 250px, centered with 2.5rem gap
- **Fully responsive**: Grid adapts to mobile (140px min), tablet (160px), desktop (200px)
- Find Font Awesome icons at: https://fontawesome.com/icons

**Certifications (education.html):**
- **Uniform design**: All cards have same light gray background (#f8f9fa)
- **No logos**: Font Awesome icons only for consistency
- **Perfect visibility**: Dark text on light background with blue org names
- **Premium hover**: 10px lift, gradient overlay, icon scale to 1.1x

## Troubleshooting

### Deployment fails
- Check GitHub Actions logs in repo → Actions tab
- Verify `AZURE_STATIC_WEB_APPS_API_TOKEN` secret exists
- Ensure file structure matches workflow expectations

### Chatbot not working
- Check browser console for errors
- Verify `chatbot.js` is loaded
- Ensure Font Awesome icons are loading

### Images not loading
- Check file paths are correct
- Verify images are committed to repo
- Use absolute URLs for external images

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Blog section with markdown support
- [ ] Contact form with Azure Functions backend
- [ ] Analytics integration (Application Insights)
- [ ] Multi-language support
- [ ] Custom domain setup
- [ ] Performance monitoring dashboard
- [ ] Testimonials section

## Contributing

This is a personal portfolio project. However, suggestions and feedback are welcome:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request with description

## License

© 2025 Aishwarya Swamy. All rights reserved.

This is a personal portfolio project. Feel free to use as inspiration, but please don't copy directly.

## Contact

- **Email**: aishwaryaswamy14@gmail.com
- **Phone**: +91 81979 15001
- **LinkedIn**: [Connect on LinkedIn](https://www.linkedin.com/in/aishwarya-swamy-pmp%C2%AE-22308411b/)

---

**Built with care to showcase professional excellence and technical expertise.**

**Powered by**: HTML5 • CSS3 • JavaScript • Azure Static Web Apps • GitHub Actions
