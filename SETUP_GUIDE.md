# Setup & Deployment Guide

Complete guide for running and deploying the AI-Powered Analytics Dashboard.

## Table of Contents

1. [Local Development](#local-development)
2. [Frontend Deployment](#frontend-deployment)
3. [Backend Deployment](#backend-deployment)
4. [Environment Configuration](#environment-configuration)
5. [Troubleshooting](#troubleshooting)

## Local Development

### Quick Start (Frontend Only)

The dashboard works out-of-the-box with built-in mock data and API routes.

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

### Full Stack Development (Frontend + Python Backend)

#### Step 1: Frontend Setup

```bash
# Install Node dependencies
pnpm install

# Start Next.js dev server (keep running)
pnpm dev
```

#### Step 2: Backend Setup

In a new terminal:

```bash
# Navigate to API directory
cd api

# Create Python virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Start Flask server
python app.py
```

#### Step 3: Test Integration

```bash
# Frontend should be at http://localhost:3000
# Backend API at http://localhost:5000

# Test backend API:
curl http://localhost:5000/api/health

# Test full integration:
curl http://localhost:3000/api/analytics/metrics
```

## Frontend Deployment

### Option 1: Vercel (Recommended)

Vercel automatically detects Next.js and optimizes deployment.

#### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: AI Analytics Dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/analytics-dashboard.git
git push -u origin main
```

#### Step 2: Deploy to Vercel

1. Visit https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Vercel auto-detects Next.js configuration
5. Click "Deploy"

#### Step 3: Configure Environment Variables (if using Python backend)

In Vercel dashboard:
1. Project Settings → Environment Variables
2. Add:
   ```
   NEXT_PUBLIC_ANALYTICS_API=https://your-api-endpoint.com
   ```

### Option 2: Other Platforms

#### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build Next.js
pnpm build

# Deploy
netlify deploy --prod --dir=.next
```

#### Docker

```dockerfile
# Create Dockerfile in project root
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t analytics-dashboard .
docker run -p 3000:3000 analytics-dashboard
```

## Backend Deployment

### Option 1: Render (Easy Python Hosting)

1. Push code to GitHub
2. Visit https://render.com
3. Create new "Web Service"
4. Connect GitHub repo
5. Configure:
   - Environment: Python 3.11
   - Build Command: `pip install -r api/requirements.txt`
   - Start Command: `cd api && gunicorn app:app`
6. Deploy

### Option 2: Railway

1. Visit https://railway.app
2. Create new project
3. Deploy from GitHub
4. Configure environment variables
5. Railway auto-detects Python and deploys

### Option 3: DigitalOcean App Platform

1. Create DigitalOcean account
2. Create new App
3. Connect GitHub repository
4. Select Python runtime
5. Configure:
   - Build: `pip install -r api/requirements.txt`
   - Run: `cd api && python app.py`
6. Deploy

### Option 4: Heroku (Legacy)

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name

# Create Procfile
echo "web: cd api && gunicorn app:app" > Procfile

# Deploy
git push heroku main
```

### Option 5: AWS Lambda (Serverless)

Use AWS Serverless Application Model (SAM):

1. Install AWS SAM CLI
2. Create `template.yaml`:
```yaml
Transform: AWS::Serverless-2016-10-31
Resources:
  AnalyticsFunction:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: python3.11
      Handler: api/app.lambda_handler
      Timeout: 30
      MemorySize: 512
```
3. Deploy: `sam deploy --guided`

## Environment Configuration

### Frontend Environment Variables

Create `.env.local`:

```env
# Analytics API endpoint (if using external Python backend)
NEXT_PUBLIC_ANALYTICS_API=https://api.example.com

# Optional: API keys for integrations
NEXT_PUBLIC_ANALYTICS_TOKEN=your_token_here
```

### Backend Environment Variables

Create `api/.env`:

```env
# Flask Configuration
FLASK_ENV=production
FLASK_DEBUG=False

# CORS Settings
CORS_ORIGINS=https://yourfrontend.com,https://yourfrontend-staging.com

# Database (optional)
DATABASE_URL=postgresql://user:password@localhost/analytics

# API Keys (optional)
EXTERNAL_API_KEY=your_key_here

# TensorFlow/ML
TF_CPP_MIN_LOG_LEVEL=2
```

## Performance Optimization

### Frontend

1. **Enable Caching**:
   - Vercel handles this automatically
   - Set cache control headers in `next.config.mjs`

2. **Image Optimization**:
   - Use Next.js Image component
   - Automatic format conversion and sizing

3. **Code Splitting**:
   - Next.js automatically code-splits routes
   - Components are lazy-loaded by default

### Backend

1. **Database Connections**:
   - Use connection pooling
   - Implement caching for repeated queries

2. **Model Caching**:
   - Cache trained models to avoid retraining
   - Use Redis for inference result caching

3. **API Rate Limiting**:
   ```python
   from flask_limiter import Limiter
   limiter = Limiter(app, key_func=lambda: request.remote_addr)
   
   @app.route('/api/analytics/forecast')
   @limiter.limit("10/minute")
   def forecast():
       ...
   ```

## Monitoring & Logging

### Frontend Monitoring

```typescript
// Add to app/layout.tsx for error tracking
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### Backend Logging

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

logger.info(f"[v0] Analytics request received")
```

## Scaling Considerations

### For High Traffic

1. **Caching Layer**:
   - Add Redis for frequently accessed metrics
   - Cache API responses for 5-15 minutes

2. **Database**:
   - Use PostgreSQL with proper indexing
   - Implement read replicas for scaling reads

3. **Backend Scaling**:
   - Use load balancer (nginx, HAProxy)
   - Deploy multiple API instances
   - Use message queue (Redis, RabbitMQ) for heavy tasks

4. **Frontend**:
   - Use CDN (Cloudflare, CloudFront)
   - Enable aggressive caching
   - Implement pagination for large datasets

### Database Schema (if integrating database)

```sql
CREATE TABLE metrics (
    id SERIAL PRIMARY KEY,
    date TIMESTAMP NOT NULL,
    metric_name VARCHAR(255),
    value DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date_metric (date, metric_name)
);

CREATE TABLE predictions (
    id SERIAL PRIMARY KEY,
    metric_id INTEGER REFERENCES metrics(id),
    predicted_value DECIMAL(10, 2),
    confidence DECIMAL(3, 2),
    forecast_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE anomalies (
    id SERIAL PRIMARY KEY,
    metric_id INTEGER REFERENCES metrics(id),
    severity VARCHAR(50),
    detected_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Run tests
        run: pnpm test
      
      - name: Build
        run: pnpm build
      
      - name: Deploy to Vercel
        run: vercel deploy --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## Troubleshooting

### Issue: API Endpoint Not Found

**Solution**:
```bash
# Check if Flask server is running
curl http://localhost:5000/api/health

# Check CORS configuration in Flask
# Ensure CORS(app) is called in app.py
```

### Issue: TensorFlow Not Installed

**Solution**:
```bash
# Install with CPU support
pip install tensorflow==2.15.0

# Or with GPU support
pip install tensorflow[and-cuda]==2.15.0
```

### Issue: Memory Issues on Startup

**Solution**:
```python
# In api/app.py
import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
os.environ['TF_FORCE_GPU_ALLOW_GROWTH'] = 'true'
```

### Issue: CORS Errors

**Solution** (api/app.py):
```python
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:3000", "https://yourdomain.com"],
        "methods": ["GET", "POST"],
        "allow_headers": ["Content-Type"]
    }
})
```

### Issue: Cold Start Delays

**Solution**:
- Pre-warm functions with periodic pings
- Use always-on instances for production
- Implement caching strategy

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Flask Documentation](https://flask.palletsprojects.com)
- [TensorFlow Guide](https://www.tensorflow.org/guide)
- [Docker Getting Started](https://docs.docker.com/get-started/)

## Support

For deployment issues:
1. Check service logs: `vercel logs` or platform-specific logging
2. Enable debug mode in code
3. Check environment variables are set correctly
4. Review CORS and security settings

---

Last updated: May 2026
