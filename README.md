# Client Review API

A NestJS application for managing client file reviews with secure uploads, password protection, and automated cleanup.

## Features

- Secure file uploads to AWS S3 with signed URLs
- Password-protected review links
- Elasticsearch for metadata storage
- Automated cleanup of expired files
- Email notifications for expiring reviews
- File versioning support

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Docker and Docker Compose
- AWS account with S3 access
- SMTP email service (optional, for notifications)

## Quick Start

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set up Environment Variables

Copy the example environment file and configure your settings:

```bash
cp env.example .env
```

Edit `.env` with your actual values:

- **AWS S3**: Configure your S3 bucket and credentials
- **Elasticsearch**: Will run locally via Docker (default: http://localhost:9200)
- **SMTP**: Configure for email notifications (optional)
- **Review Base URL**: Set to your application URL

### 3. Start Elasticsearch

```bash
docker-compose up -d
```

This will start Elasticsearch on `http://localhost:9200`.

### 4. Run the Application

```bash
# Development mode with hot reload
npm run start:dev

# Or build and run in production mode
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`.

## API Endpoints

### Upload
- `POST /upload` - Create a new file upload link

### Review
- `GET /review/:id` - Get review information
- `POST /review/:id/access` - Validate password and get access
- `GET /review/:id/version/:versionId` - Get signed download URL for a version

### Admin
- `POST /admin/:id/extend` - Extend review expiration
- `GET /admin/:id` - Get admin information for a review

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `API_PORT` | API server port | No | 3000 |
| `UI_URL` | Frontend URL for CORS | No | http://localhost:3001 |
| `S3_BUCKET` | AWS S3 bucket name | Yes | - |
| `AWS_ACCESS_KEY_ID` | AWS access key | Yes | - |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key | Yes | - |
| `AWS_REGION` | AWS region | No | us-east-1 |
| `ELASTICSEARCH_URL` | Elasticsearch endpoint | No | http://localhost:9200 |
| `SMTP_HOST` | SMTP server host | No | - |
| `SMTP_PORT` | SMTP server port | No | 587 |
| `SMTP_USER` | SMTP username | No | - |
| `SMTP_PASS` | SMTP password | No | - |
| `SMTP_FROM` | From email address | No | - |
| `REVIEW_BASE_URL` | Base URL for review links | No | http://localhost:3000 |
| `NOTIFY_EMAIL` | Admin email for notifications | No | - |

## Development

### Available Scripts

- `npm run start:dev` - Start in development mode with hot reload
- `npm run build` - Build the application
- `npm run start:prod` - Start in production mode
- `npm run test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Project Structure

```
src/
├── admin/           # Admin operations
├── elasticsearch/   # Elasticsearch service
├── mailer/          # Email service
├── review/          # Review operations
├── s3/              # AWS S3 service
├── tasks/           # Scheduled tasks (cleanup, notifications)
├── upload/          # File upload operations
├── app.module.ts    # Main application module
├── auth.guard.ts    # Authentication guard
└── main.ts          # Application entry point
```

## Automated Tasks

The application includes scheduled tasks that run daily at 2 AM:

1. **Expire Links**: Mark expired review links as expired
2. **Cleanup**: Delete files and metadata for links expired >30 days ago
3. **Reminders**: Send email notifications for links expiring in 15 days

## Security Features

- Password hashing with bcrypt
- Signed S3 URLs for secure file access
- Automatic file expiration and cleanup
- Input validation with class-validator

## Troubleshooting

### Elasticsearch Connection Issues
- Ensure Docker is running and Elasticsearch container is up: `docker-compose ps`
- Check Elasticsearch logs: `docker-compose logs elasticsearch`

### AWS S3 Issues
- Verify your AWS credentials and S3 bucket permissions
- Ensure the S3 bucket exists and is accessible

### Email Issues
- For Gmail, use an App Password instead of your regular password
- Verify SMTP settings and firewall restrictions

## License

This project is private and proprietary.
