# Project Structure

## Root Level Files
- **app.js**: Main application entry point - HTTP server with logging
- **index.html**: Static HTML page served by the application
- **package.json**: Node.js project configuration and dependencies
- **buildspec.yml**: AWS CodeBuild configuration for CI/CD
- **cron.yaml**: Scheduled task configuration for Elastic Beanstalk

## Configuration Directories
- **.ebextensions/**: Elastic Beanstalk configuration files
  - `logging.config`: Custom log file configuration for bundling and tailing
- **.git/**: Git version control (standard)
- **.kiro/**: Kiro AI assistant configuration and steering rules

## Architecture Patterns
- **Single-file server**: All server logic contained in app.js
- **Static file serving**: HTML served directly from filesystem
- **Request-based logging**: POST requests trigger log entries
- **Environment-aware**: Uses PORT environment variable with fallback

## File Organization Rules
- Keep the minimal structure - this is a sample/demo application
- Main application logic stays in app.js
- Static assets (HTML, CSS) at root level
- AWS-specific configurations in .ebextensions/
- Logging configurations separate from application code

## Key Endpoints
- **GET /**: Serves index.html (congratulations page)
- **POST /**: Logs incoming messages
- **POST /scheduled**: Handles scheduled tasks from SQS daemon