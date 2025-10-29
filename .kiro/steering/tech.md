# Technology Stack

## Runtime & Platform
- **Node.js**: Version 18 (specified in buildspec.yml)
- **AWS Elastic Beanstalk**: Node.js platform for deployment
- **AWS CodeBuild**: CI/CD pipeline support

## Core Dependencies
- **Built-in Node.js modules**: `http`, `fs` (no external dependencies)
- **Minimal approach**: Pure Node.js without frameworks

## Build System
- **Package Manager**: npm
- **Build Tool**: AWS CodeBuild with buildspec.yml
- **Runtime**: Node.js 18

## Common Commands
```bash
# Start the application locally
npm start

# Install dependencies (none currently, but standard practice)
npm install

# Deploy to Elastic Beanstalk
# Use EB CLI or AWS Console deployment
```

## AWS Integration
- **Elastic Beanstalk**: Application hosting and management
- **SQS Daemon**: Scheduled task processing via cron.yaml
- **CloudWatch**: Logging integration via .ebextensions

## Code Style Notes
- Uses ES5/CommonJS syntax (require/module.exports)
- Minimal error handling - consider adding for production use
- Custom logging to `/tmp/sample-app.log` for Elastic Beanstalk log aggregation